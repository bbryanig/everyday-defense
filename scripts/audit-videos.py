"""Local content audit. Network metadata is evidence, not footage certification.

Run: python scripts/audit-videos.py [--online]
"""
import argparse
import concurrent.futures
import datetime
import json
import re
from collections import Counter
from pathlib import Path
import urllib.request
import urllib.error

ROOT = Path(__file__).resolve().parents[1]

def load(path):
    return json.loads((ROOT / path).read_text())

def duplicates(rows, key):
    return [value for value, count in Counter(row.get(key) for row in rows).items() if value and count > 1]

def metadata(video_id):
    url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={video_id}&format=json"
    try:
        with urllib.request.urlopen(url, timeout=15) as response:
            result = json.load(response)
        return video_id, {"status": "available", "title": result.get("title"), "channel": result.get("author_name"), "sourceUrl": url}
    except urllib.error.HTTPError as error:
        return video_id, {"status": "unavailable" if error.code in (404, 410) else "unverified", "httpStatus": error.code}
    except Exception as error:
        return video_id, {"status": "unverified", "errorType": type(error).__name__}

def player_details(video_id):
    try:
        with urllib.request.urlopen(f"https://www.youtube.com/watch?v={video_id}", timeout=20) as response:
            html = response.read().decode("utf-8")
        match = re.search(r"(?:var\s+)?ytInitialPlayerResponse\s*=\s*", html)
        if not match:
            return video_id, {"playerMetadata": "unverified"}
        player, _ = json.JSONDecoder().raw_decode(html[match.end():])
        details = player.get("videoDetails", {})
        tracks = player.get("captions", {}).get("playerCaptionsTracklistRenderer", {}).get("captionTracks", [])
        return video_id, {
            "durationSeconds": int(details["lengthSeconds"]) if details.get("lengthSeconds") else None,
            "description": details.get("shortDescription", ""),
            "captionLanguages": [track.get("languageCode") for track in tracks],
            "playabilityStatus": player.get("playabilityStatus", {}).get("status", "unverified"),
            "spokenEnglish": "unverified",
            "childSafety": "unverified",
        }
    except Exception as error:
        return video_id, {"playerMetadata": "unverified", "errorType": type(error).__name__}

def audit(online=False, output_path="docs/member-video-audit.json"):
    activities = load("src/data/activities.json")
    folders = load("src/data/videos.json")
    drills = load("src/data/drill-videos.json")
    by_id = {item["id"]: item for item in activities}
    sources = {}
    if online:
        ids = set(row["youtubeId"] for row in folders) | set(row["videoId"] for row in drills)
        with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
            sources = dict(pool.map(metadata, sorted(ids)))
            for video_id, details in pool.map(player_details, sorted(ids)):
                sources[video_id].update(details)
    links = []
    for row in drills:
        activity = by_id.get(row.get("relatedActivityId"))
        issues = []
        if not activity:
            issues.append("unknown_or_missing_activity")
        else:
            if activity["category"] != row.get("category"):
                issues.append("category_mismatch")
            if activity["tier"] != row.get("tier"):
                issues.append("tier_mismatch")
        if not re.fullmatch(r"[A-Za-z0-9_-]{11}", row.get("videoId", "")):
            issues.append("invalid_youtube_id")
        if row.get("sourceUrl") != f"https://www.youtube.com/watch?v={row.get('videoId')}":
            issues.append("source_url_mismatch")
        links.append({"activityId": row.get("relatedActivityId"), "activityTitle": activity.get("name") if activity else None, "videoTitle": row.get("title"), "videoId": row.get("videoId"), "issues": issues, "matchKind": row.get("matchKind"), "matchedTechniques": row.get("matchedTechniques", []), "matchScore": row.get("matchScore"), "exactDrillMatch": "not_claimed_technique_reference"})
    mapped = {row.get("relatedActivityId") for row in drills if row.get("relatedActivityId") in by_id}
    folder_results = []
    prohibited = re.compile(r"muay\s*thai|\bmma\b|taekwondo|karate|\bknees?\b|\belbows?\b|clinch|sparring|knockout", re.I)
    for row in folders:
        evidence = sources.get(row["youtubeId"], {})
        title = evidence.get("title", "") or ""
        issues = []
        if prohibited.search(title):
            issues.append("other_discipline_or_unsafe_topic")
        if title and title != row["title"]:
            issues.append("display_title_differs_from_source")
        if evidence.get("status") == "unavailable":
            issues.append("unavailable")
        if title and row["category"] == "Front Kicks" and not re.search(r"front|push|teep", title, re.I):
            issues.append("folder_topic_requires_review")
        folder_results.append({"id": row["id"], "folder": row["category"], "youtubeId": row["youtubeId"], "displayTitle": row["title"], "metadata": evidence, "issues": issues, "durationSeconds": evidence.get("durationSeconds"), "spokenEnglish": "unverified", "childSafety": "unverified"})
    report = {
        "generatedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "summary": {"totalActivities": len(activities), "folderVideos": len(folders), "folderTarget": 100, "folders": dict(Counter(row["category"] for row in folders)), "mappedActivities": len(mapped), "missingActivities": len(activities) - len(mapped), "duplicateFolderVideoIds": duplicates(folders, "youtubeId"), "intentionallySharedReferenceVideoIds": duplicates(drills, "videoId"), "uniqueReferenceSources": len(set(row["videoId"] for row in drills)), "duplicateActivityLinks": duplicates(drills, "relatedActivityId")},
        "missingActivityLinks": [{"activityId": row["id"], "title": row.get("name", row.get("title")), "category": row["category"], "tier": row["tier"]} for row in activities if row["id"] not in mapped],
        "activityLinks": links,
        "folderVideos": folder_results,
        "limitations": ["Public metadata does not certify spoken language, full playback or child safety.", "Folder category links are navigation, not claims of an exact activity demonstration.", "Explicit mappings reuse sources by weighted technique similarity, not exact complete drill correspondence. Low-overlap games/warmups have foundational references; no category-first fallback or invented source is added."],
    }
    output = ROOT / output_path
    output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n")
    print(json.dumps(report["summary"], indent=2))
    return report

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--online", action="store_true")
    parser.add_argument("--output", default="docs/member-video-audit.json")
    args = parser.parse_args()
    audit(args.online, args.output)
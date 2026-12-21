
export type ChecklistResource={id:string;type:"checklist";tier:"basic"|"premium";name:string;description:string;items:string[]};
export type PlannerResource={id:string;type:"planner";tier:"basic"|"premium";name:string;description:string;fields:{key:string;label:string;placeholder:string}[]};
export type Resource=ChecklistResource|PlannerResource;
export const resources: Resource[]=[
 {id:"class-plans",type:"checklist",tier:"premium",name:"Bonus: Ready-to-Use Class Plans",description:"45, 60 and 90-minute self-defense class templates for adults, women, teens and kids.",items:["Warm-up and stance","Technique block with pads","Escape or scenario block","Anti-bullying block for kids and teens","Finisher and cool-down"]},
 {id:"watch-apply",type:"checklist",tier:"premium",name:"Bonus: Watch & Apply Technique Guides",description:"Step-by-step technique guides to watch, then apply in class.",items:["Watch the guide","Walk through slowly","Partner reps with control","Scenario finish","Verbal boundary and exit"]},
 {id:"technique-cards",type:"planner",tier:"premium",name:"Bonus: Technique Cards & Class Planners",description:"Printable technique cards and weekly class planners.",fields:[{key:"class",label:"Class",placeholder:"e.g. Kids anti-bullying, Tuesday 6pm"},{key:"focus",label:"Focus",placeholder:"e.g. Grab escapes"},{key:"drills",label:"Drills",placeholder:"List the drills for this class"},{key:"notes",label:"Notes",placeholder:"Safety notes and progress"}]},
 {id:"safety-checklist",type:"checklist",tier:"basic",name:"Class Safety Checklist",description:"Before every self-defense class.",items:["Mats and spacing clear","Pads and gloves ready","Stop signal agreed","Water and first aid nearby","Age-appropriate contact only"]},
 {id:"weekly-planner",type:"planner",tier:"basic",name:"Weekly Class Planner",description:"Plan the week for every audience you teach.",fields:[{key:"adults",label:"Adults",placeholder:"Focus this week"},{key:"women",label:"Women",placeholder:"Focus this week"},{key:"teens",label:"Teens",placeholder:"Anti-bullying focus"},{key:"kids",label:"Kids",placeholder:"Anti-bullying focus"}]},
];
export function getResource(id:string){ return resources.find(r=>r.id===id); }

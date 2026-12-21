
export type Badge={id:string;name:string;icon:string;description:string;howToEarn:string};
export type RewardSystem={id:string;name:string;bestFor:string;description:string;rules:string[]};
export type RewardIdea={title:string;text:string};
export const badges: Badge[]=[
 ["first-steps","First Steps","star","Complete your first self-defense drill.","Finish 1 drill in class."],
 ["boundary-voice","Boundary Voice","eye","Use a strong verbal boundary.","Say stop, create distance and exit safely."],
 ["pad-power","Pad Power","zap","Clean strikes on the pads.","Land palm heels, elbows and knees with control."],
 ["escape-artist","Escape Artist","shield","Break free from grabs.","Escape wrist, clothing and bear hug grabs."],
 ["anti-bullying-hero","Anti-Bullying Hero","heart","Stand tall and speak up.","Kids and teens complete an anti-bullying drill."],
 ["scenario-ready","Scenario Ready","target","Handle a real-life scenario.","Choose the safest response in a scenario drill."],
 ["ground-safe","Ground Safe","flame","Fall safely and get up.","Safe fall, guard and stand-up with control."],
 ["team-player","Team Player","users","Help a partner learn.","Guide a partner through a full drill."],
 ["consistent","Consistent","calendar","Show up every week.","Attend four classes in a row."],
 ["respect","Respect","handshake","Respect partners and instructor.","Follow safety rules all class."],
 ["pad-round","Pad Round Finisher","sparkles","Finish strong on the pads.","Complete a partner pad round with control."],
 ["champion","Champion","swords","Complete the full program.","Finish every lesson in your program."],
].map(([id,name,icon,description,howToEarn])=>({id:id!,name:name!,icon:icon!,description:description!,howToEarn:howToEarn!}));
export const rewardSystems: RewardSystem[]=[
 {id:"badges",name:"Badge Board",bestFor:"Kids and teens",description:"Award badges in the closing circle each class.",rules:["Name the skill out loud","Award effort and safety, not just speed","Track badges in Student Progress"]},
 {id:"points",name:"Class Points",bestFor:"All audiences",description:"Points for attendance, effort and helping partners.",rules:["1 point attendance","1 point helping a partner","5 points unlock a class game"]},
 {id:"streak",name:"Attendance Streak",bestFor:"Adults and women",description:"Celebrate consistency week after week.",rules:["Mark every class","Celebrate 4, 8 and 12 week streaks"]},
 {id:"shoutout",name:"Shout-Out Circle",bestFor:"Every class",description:"End class naming one win per student.",rules:["Specific praise","Everyone gets named over the month"]},
] ;
export const rewardIdeas: RewardIdea[]=[
 {title:"Anti-bullying hero of the week",text:"Kids and teens who use their voice and help a classmate get named in the closing circle."},
 {title:"Scenario star",text:"Praise the safest choice, not the hardest hit."},
 {title:"Partner guide",text:"Let advanced students teach one drill under supervision."},
 {title:"Boundary voice award",text:"Reward the clearest verbal boundary in kids and teens classes."},
 {title:"Attendance streak shout-out",text:"Name every student on a four-class streak."},
 {title:"Safe partner award",text:"Praise controlled contact and looking after partners."},
];

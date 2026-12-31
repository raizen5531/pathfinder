// Independent career-interest questionnaire and scoring.
export const questions = [
 {text:"Which activity sounds most enjoyable?",options:[["Creating an app or solving a logic puzzle","technology"],["Designing a poster or making a video","creative"],["Planning an event or running a small project","business"],["Doing an experiment or exploring nature","science"],["Helping someone understand a difficult topic","people"]]},
 {text:"What kind of challenge would you choose?",options:[["Finding and fixing why a system is not working","technology"],["Making something clearer and more attractive","creative"],["Organising people, time, and resources","business"],["Finding evidence to answer a question","science"],["Understanding what someone needs and supporting them","people"]]},
 {text:"Which school activity interests you most?",options:[["Computer science or mathematics","technology"],["Art, media, or design","creative"],["Business studies or a group project","business"],["Biology, chemistry, or physics","science"],["Languages, social studies, or peer support","people"]]},
 {text:"How would you prefer to contribute to a team?",options:[["Build or improve the technical solution","technology"],["Shape the look, feel, or presentation","creative"],["Coordinate the plan and track progress","business"],["Research facts and evaluate evidence","science"],["Listen, explain, and help everyone participate","people"]]},
 {text:"Which result would make you proudest?",options:[["A useful tool that works reliably","technology"],["A design that people enjoy using","creative"],["A project that reaches its goal","business"],["A discovery supported by evidence","science"],["Seeing someone learn or feel supported","people"]]},
 {text:"What would you like to learn next?",options:[["Coding, data, or digital systems","technology"],["Visual storytelling or product design","creative"],["Marketing, leadership, or entrepreneurship","business"],["Research methods or scientific ideas","science"],["Teaching, communication, or community work","people"]]}
];
export function calculateResults(answers){
 const scores={technology:0,creative:0,business:0,science:0,people:0};
 answers.forEach((answer,i)=>{if(answer) scores[questions[i].options[Number(answer)][1]]++});
 return Object.entries(scores).sort((a,b)=>b[1]-a[1]);
}

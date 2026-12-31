import {careers} from "./careers.js";
import {questions,calculateResults} from "./assessment.js";
import {careerCard,showSection} from "./ui.js";

const saved=new Set(JSON.parse(localStorage.getItem("pathfinder-saved")||"[]"));
let answers=Array(questions.length).fill(null),currentQuestion=0;
const $=id=>document.getElementById(id);

function saveCareer(id){
 saved.has(id)?saved.delete(id):saved.add(id);
 localStorage.setItem("pathfinder-saved",JSON.stringify([...saved]));
 renderCareers();
}
function renderInto(containerId,list){
 const container=$(containerId);container.innerHTML="";
 list.forEach(c=>container.append(careerCard(c,saved.has(c.id),saveCareer)));
}
function renderCareers(){
 renderInto("featuredCareers",careers.slice(0,3));
 const query=$("careerSearch").value.trim().toLowerCase(),category=$("categoryFilter").value;
 const filtered=careers.filter(c=>(category==="all"||c.category===category)&&`${c.title} ${c.category} ${c.skills.join(" ")}`.toLowerCase().includes(query));
 renderInto("allCareers",filtered);$("noCareers").classList.toggle("hidden",filtered.length>0);
 const savedList=careers.filter(c=>saved.has(c.id));renderInto("savedCareers",savedList);
 $("savedEmpty").classList.toggle("hidden",savedList.length>0);
}
function renderQuestion(){
 const q=questions[currentQuestion];
 $("questionCount").textContent=`Question ${currentQuestion+1} of ${questions.length}`;
 const percent=Math.round((currentQuestion+1)/questions.length*100);
 $("progressPercent").textContent=`${percent}%`;$("progressFill").style.width=`${percent}%`;
 $("questionArea").innerHTML=`<h3 class="question-title">${q.text}</h3><div class="answer-list">${q.options.map((o,i)=>`<label class="answer-option"><input type="radio" name="answer" value="${i}" ${Number(answers[currentQuestion])===i?"checked":""}>${o[0]}</label>`).join("")}</div>`;
 $("backQuestion").disabled=currentQuestion===0;
 $("nextQuestion").textContent=currentQuestion===questions.length-1?"See my results →":"Next question →";
}
function showResults(){
 const results=calculateResults(answers),labels={technology:"Technology",creative:"Creative & Design",business:"Business",science:"Science",people:"People & Society"};
 const top=results.filter(r=>r[1]===results[0][1]).map(r=>labels[r[0]]);
 const matches=careers.filter(c=>results.slice(0,2).some(r=>({Technology:"technology","Creative & Design":"creative",Business:"business",Science:"science","People & Society":"people"}[labels[r[0]]])===({Technology:"technology",Creative:"creative",Business:"business",Science:"science","People & Society":"people"}[c.category])));
 $("assessmentResults").classList.remove("hidden");
 $("assessmentResults").innerHTML=`<span class="eyebrow">YOUR EXPLORATION STARTS HERE</span><h3>Your strongest interest area${top.length>1?"s":""}: ${top.join(" & ")}</h3><p class="muted">These are suggestions based on your answers, not a fixed label or a test of ability. Explore more than one path.</p><div class="result-list">${results.slice(0,3).map(r=>`<div class="result-item"><strong>${labels[r[0]]}</strong><p>${r[1]} of 6 choices</p></div>`).join("")}</div><h3>Career ideas to explore</h3><div class="career-grid" id="recommendedCareers"></div><button class="button button-outline" id="retakeAssessment">Retake assessment</button>`;
 renderInto("recommendedCareers",matches.length?matches:careers.slice(0,3));
 $("retakeAssessment").addEventListener("click",()=>{answers=Array(questions.length).fill(null);currentQuestion=0;$("assessmentResults").classList.add("hidden");renderQuestion();});
 $("assessmentResults").scrollIntoView({behavior:"smooth",block:"start"});
}
$("nextQuestion").addEventListener("click",()=>{
 const selected=document.querySelector('input[name="answer"]:checked');
 if(selected)answers[currentQuestion]=selected.value;
 if(answers[currentQuestion]===null){$("questionArea").querySelector(".question-title").textContent="Please choose an option to continue.";return;}
 if(currentQuestion<questions.length-1){currentQuestion++;renderQuestion();}else{showResults();}
});
$("backQuestion").addEventListener("click",()=>{if(currentQuestion>0){currentQuestion--;renderQuestion();}});
$("careerSearch").addEventListener("input",renderCareers);$("categoryFilter").addEventListener("change",renderCareers);

function renderRoadmap(){
 const selected=careers.find(c=>c.id===$("roadmapCareer").value)||careers[0];
 $("roadmapContent").innerHTML=`<div class="roadmap-card"><span class="career-category">${selected.category}</span><h3>${selected.icon} ${selected.title}</h3><p>${selected.description}</p><div class="roadmap-list">${selected.roadmap.map((step,i)=>`<div class="roadmap-step"><span>STEP 0${i+1} · ${step[2]}</span><b>${step[0]}</b><p>${step[1]}</p></div>`).join("")}</div></div>`;
}
careers.forEach(c=>{const option=document.createElement("option");option.value=c.id;option.textContent=c.title;$("roadmapCareer").append(option);});
$("roadmapCareer").addEventListener("change",renderRoadmap);
function navigate(){const id=location.hash.replace("#","")||"home";showSection(["home","assessment","explore","roadmap","saved"].includes(id)?id:"home");}
window.addEventListener("hashchange",navigate);
$("menuButton").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
renderCareers();renderQuestion();renderRoadmap();navigate();

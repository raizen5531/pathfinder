// Small reusable interface helpers.
export function careerCard(career,isSaved,onSave){
 const card=document.createElement("article");card.className="career-card";
 const tags=career.skills.slice(0,3).map(s=>`<span class="skill-tag">${s}</span>`).join("");
 card.innerHTML=`<div class="career-card-top"><div class="career-icon ${career.tone}">${career.icon}</div><button class="save-button ${isSaved?"saved":""}" aria-label="${isSaved?"Remove":"Save"} ${career.title}" title="${isSaved?"Remove from":"Save to"} saved careers">${isSaved?"♥":"♡"}</button></div><h3>${career.title}</h3><span class="career-category">${career.category}</span><p>${career.description}</p><div class="tag-list">${tags}</div><div class="card-bottom"><span>Career overview</span><button class="roadmap-link">View roadmap →</button></div>`;
 card.querySelector(".save-button").addEventListener("click",()=>onSave(career.id));
 card.querySelector(".roadmap-link").addEventListener("click",()=>location.hash="roadmap");
 return card;
}
export function showSection(id){
 document.querySelectorAll(".page-section").forEach(s=>s.classList.toggle("active",s.id===id));
 document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.section===id));
 const titles={home:"Overview",assessment:"Career assessment",explore:"Explore careers",roadmap:"Skill roadmap",saved:"Saved careers"};
 document.getElementById("pageTitle").textContent=titles[id]||"Overview";
 document.getElementById("sidebar").classList.remove("open");
}

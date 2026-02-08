let projects = JSON.parse(localStorage.getItem("projects")) || [];

function save(){
localStorage.setItem("projects", JSON.stringify(projects));
}

function render(){
const list = document.getElementById("projectList");
list.innerHTML="";

projects.forEach((p,i)=>{
let percent = (p.raised/p.goal)*100;

list.innerHTML += `
<div class="card">
<img src="${p.image || 'https://source.unsplash.com/400x300/?startup'}">
<div class="card-content">
<h3>${p.title}</h3>
<p>${p.description}</p>
<p><strong>${p.category}</strong></p>
<p>$${p.raised} raised of $${p.goal}</p>
<div class="progress">
<div class="progress-bar" style="width:${percent}%"></div>
</div>
<input type="number" id="donate-${i}" placeholder="Enter amount">
<button onclick="donate(${i})">Donate</button>
</div>
</div>
`;
});
}

function addProject(){
const title=document.getElementById("title").value;
const description=document.getElementById("description").value;
const goal=document.getElementById("goal").value;
const category=document.getElementById("category").value;
const image=document.getElementById("image").value;

projects.push({
title,
description,
goal:parseInt(goal),
raised:0,
category,
image
});

save();
render();
closeModal();
}

function donate(i){
let amount = document.getElementById(`donate-${i}`).value;
if(amount>0){
projects[i].raised += parseInt(amount);
save();
render();
}
}

function openModal(){
document.getElementById("modal").style.display="flex";
}

function closeModal(){
document.getElementById("modal").style.display="none";
}

document.getElementById("search").addEventListener("input",function(){
let value=this.value.toLowerCase();
let filtered=projects.filter(p=>p.title.toLowerCase().includes(value));
document.getElementById("projectList").innerHTML="";
filtered.forEach((p,i)=>{
let percent=(p.raised/p.goal)*100;
document.getElementById("projectList").innerHTML+=`
<div class="card">
<img src="${p.image || 'https://source.unsplash.com/400x300/?startup'}">
<div class="card-content">
<h3>${p.title}</h3>
<p>${p.description}</p>
<p>$${p.raised} raised of $${p.goal}</p>
<div class="progress">
<div class="progress-bar" style="width:${percent}%"></div>
</div>
</div>
</div>
`;
});
});

render();

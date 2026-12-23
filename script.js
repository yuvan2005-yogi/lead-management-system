let leads=[
{name:"Arun Kumar",phone:"9876543210",status:"New",follow:"2026-12-24"},
{name:"Priya Sharma",phone:"8765432109",status:"Contacted",follow:"2026-12-25"},
{name:"Rahul Verma",phone:"7654321098",status:"Qualified",follow:"2026-12-26"},
{name:"Divya Nair",phone:"6543210987",status:"Converted",follow:"2026-12-27"},
{name:"Karthik Raja",phone:"9876501234",status:"Lost",follow:"2026-12-28"},
{name:"Meena Kumari",phone:"8765401234",status:"New",follow:"2026-12-24"}
];
let statuses=["New","Contacted","Qualified","Converted","Lost"];
function render(){
let board=document.querySelector(".kanban")||document.querySelector("#kanban")||document.querySelector("#board");
if(board){
board.innerHTML="";
statuses.forEach(s=>{
let col=document.createElement("div");
col.className="column";
col.innerHTML="<h3>"+s+" ("+leads.filter(l=>l.status===s).length+")</h3>";
leads.filter(l=>l.status===s).forEach(l=>{
let c=document.createElement("div");
c.className="lead-card";
c.innerHTML="<h4>"+l.name+"</h4><p>"+l.phone+"</p><p>Follow-up: "+l.follow+"</p><span class='badge "+s.toLowerCase()+"'>"+s+"</span>";
col.appendChild(c);
});
board.appendChild(col);
});
}
let cards=document.querySelectorAll(".stat-card");
if(cards.length>=4){
cards[0].querySelector("h3,span,p")&&(cards[0].querySelector("h3,span,p").textContent=leads.length);
cards[1].querySelector("h3,span,p")&&(cards[1].querySelector("h3,span,p").textContent=leads.filter(l=>l.status==="New").length);
cards[2].querySelector("h3,span,p")&&(cards[2].querySelector("h3,span,p").textContent=leads.filter(l=>l.status==="Contacted").length);
cards[3].querySelector("h3,span,p")&&(cards[3].querySelector("h3,span,p").textContent=leads.filter(l=>l.status==="Converted").length);
}
let t=document.getElementById("totalCount");if(t)t.textContent=leads.length;
let n=document.getElementById("newCount");if(n)n.textContent=leads.filter(l=>l.status==="New").length;
let co=document.getElementById("contactedCount");if(co)co.textContent=leads.filter(l=>l.status==="Contacted").length;
let cv=document.getElementById("convertedCount");if(cv)cv.textContent=leads.filter(l=>l.status==="Converted").length;
}
document.addEventListener("DOMContentLoaded",()=>{
render();
let form=document.querySelector("form");
if(form){
form.addEventListener("submit",function(e){
e.preventDefault();
let inputs=form.querySelectorAll("input,select,textarea");
let name=inputs[0]?inputs[0].value:"";
let phone=inputs[1]?inputs[1].value:"";
let status=inputs[2]?inputs[2].value:"New";
let follow=inputs[3]?inputs[3].value:"2026-12-25";
if(name&&phone){leads.push({name:name,phone:phone,status:status,follow:follow});render();form.reset();}
});
}
});

let instructions=[],cycle=0,total=0;

function runSimulation(){
instructions=document.getElementById("instructions").value.split("\n").filter(x=>x);
cycle=0;
total=instructions.length+4;
document.getElementById("pipelineTable").innerHTML="";
}

function nextCycle(){
if(cycle>=total)return;
cycle++;
let row=document.createElement("tr");

instructions.forEach((inst,i)=>{
let cell=document.createElement("td");
let stages=["IF","ID","EX","MEM","WB"];
let pos=cycle-i-1;
cell.innerText=stages[pos]||"";
if(i>0 && inst.includes("x1") && instructions[i-1].includes("x1")){
cell.classList.add("data");
}
row.appendChild(cell);
});

document.getElementById("pipelineTable").appendChild(row);
}

function simulateIO(){
let mode=document.getElementById("ioMode").value;
let out=document.getElementById("output");

if(mode==="Programmed I/O"){
out.innerHTML="CPU Usage: 90% ❌ | Time: 10 units | Performance: Low";
drawGraph(90);
}
else if(mode==="Interrupt I/O"){
out.innerHTML="CPU Usage: 50% ⚠️ | Time: 6 units | Performance: Medium";
drawGraph(50);
}
else{
out.innerHTML="CPU Usage: 10% ✅ | Time: 2 units | Performance: High 🚀";
drawGraph(10);
}
}

function drawGraph(val){
let canvas=document.getElementById("chart");
let ctx=canvas.getContext("2d");
ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillText("CPU Usage Comparison (%)",10,20);
ctx.fillRect(50,80,val*2,40);
ctx.fillText(val + "%", 50 + val*2 + 10, 100);
}

function resetSim(){
cycle=0;
document.getElementById("pipelineTable").innerHTML="";
document.getElementById("output").innerHTML="";
}

function openRipes(){
window.open("https://ripes.me","_blank");
}

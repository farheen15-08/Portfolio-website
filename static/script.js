
async function loadMessages(){
  let res=await fetch("/messages");
  let data=await res.json();
  document.getElementById("messages").innerHTML=
    data.map(m=>`<div class="msg"><b>💗 ${m.name}</b><p>${m.message}</p></div>`).join("");
}
loadMessages();

document.getElementById("form").onsubmit=async function(e){
  e.preventDefault();
  let res=await fetch("/contact",{method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      name:document.getElementById("name").value,
      email:document.getElementById("email").value,
      message:document.getElementById("message").value})});
  let data=await res.json();
  document.getElementById("result").textContent=data.message;
  this.reset();
  loadMessages();
};

const words=["Student","Web Developer","JavaScript Learner"];
let w=0,i=0,del=false;
function type(){
  let word=words[w];
  document.getElementById("typing").textContent=word.slice(0,i);
  if(!del){i++;if(i>word.length){del=true;return setTimeout(type,1000);}}
  else{i--;if(i==0){del=false;w=(w+1)%words.length;}}
  setTimeout(type,del?50:100);
}
type();

document.getElementById("theme").onclick=function(){
  document.body.classList.toggle("dark");
  this.textContent=document.body.classList.contains("dark")?"☀️":"🌙";
};

let topBtn=document.getElementById("topBtn");
window.onscroll=function(){
  topBtn.style.display=window.scrollY>300?"block":"none";
};
topBtn.onclick=function(){
  window.scrollTo({top:0,behavior:"smooth"});
};

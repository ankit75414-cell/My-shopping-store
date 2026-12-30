// Replace the example entries below with products you are authorised to promote.
const products = [
 {name:"Everyday Backpack",category:"Fashion",emoji:"🎒",desc:"A practical pick for daily use.",amazon:"#",flipkart:"#"},
 {name:"Wireless Headphones",category:"Electronics",emoji:"🎧",desc:"For music, calls and study time.",amazon:"#",flipkart:"#"},
 {name:"Casual Sneakers",category:"Fashion",emoji:"👟",desc:"A versatile everyday footwear option.",amazon:"#",flipkart:"#"},
 {name:"Study Desk Lamp",category:"Home",emoji:"💡",desc:"A simple addition to a study space.",amazon:"#",flipkart:"#"},
 {name:"Smartphone Stand",category:"Accessories",emoji:"📱",desc:"A handy desk accessory.",amazon:"#",flipkart:"#"},
 {name:"Water Bottle",category:"Home",emoji:"🥤",desc:"Useful for school, work and travel.",amazon:"#",flipkart:"#"}
];
let selected="All";
const productsEl=document.querySelector("#products"), catsEl=document.querySelector("#categories"), searchEl=document.querySelector("#search");
const categories=["All",...new Set(products.map(p=>p.category))];
categories.forEach(c=>{const b=document.createElement("button");b.className="chip"+(c==="All"?" active":"");b.textContent=c;b.onclick=()=>{selected=c;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));render()};catsEl.append(b)});
function render(){const q=searchEl.value.toLowerCase();const shown=products.filter(p=>(selected==="All"||p.category===selected)&&p.name.toLowerCase().includes(q));document.querySelector("#count").textContent=shown.length+" items";productsEl.innerHTML=shown.length?"":"<div class='empty'>No products found. Try another search.</div>";shown.forEach(p=>{const card=document.createElement("article");card.className="product";card.innerHTML=`<div class="picture" aria-hidden="true">${p.emoji}</div><div class="info"><span class="tag">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="actions"><a class="amazon" href="${p.amazon}" target="_blank" rel="noopener">Amazon ↗</a><a class="flipkart" href="${p.flipkart}" target="_blank" rel="noopener">Flipkart ↗</a></div></div>`;productsEl.append(card)})}
searchEl.addEventListener("input",render);render();document.querySelector("#year").textContent=new Date().getFullYear();
let deferredPrompt;const installBtn=document.querySelector("#installBtn");window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false});installBtn.addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));

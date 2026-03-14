const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
if(nav.style.display === "flex"){
nav.style.display = "none";
}else{
nav.style.display = "flex";
nav.style.flexDirection = "column";
}
});

document.querySelectorAll("nav a").forEach(link=>{
link.addEventListener("click",e=>{
e.preventDefault();
document.querySelector(link.getAttribute("href"))
.scrollIntoView({behavior:"smooth"});
});
});

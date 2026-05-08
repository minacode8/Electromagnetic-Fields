// CURRENT PAGE

const current =
decodeURIComponent(
window.location.pathname.split("/").pop()
);

// NAVBAR

const nav =
document.createElement("nav");

nav.className = "navbar";

const pages = [

{
name:"Home",
file:"../home/home.html"
},

...Array.from({length:10},(_,i)=>({

name:`Ch ${i+1}`,
file:`chapter ${i+1}.html`

}))

];

const links =
pages.map(page=>{

const active =
page.file === current;

return `
<a
href="${page.file}"
class="${active ? "active-nav" : ""}"
>
${page.name}
</a>
`;

}).join("");

nav.innerHTML = `
<div class="nav-center">
${links}
</div>
`;

document.body.prepend(nav);

// SPACER

const spacer =
document.createElement("div");

spacer.style.height = "90px";

document.body.prepend(spacer);

// SCROLL REVEAL

const revealElements =
document.querySelectorAll(`
.box,
.footer,
.top
`);

const revealObserver =
new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.12
});

revealElements.forEach(el=>{

el.classList.add("hidden-card");

revealObserver.observe(el);

});

// FLOATING HOVER EFFECT

document.querySelectorAll(".box").forEach(box=>{

box.addEventListener("mousemove",(e)=>{

const rect =
box.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

const centerX =
rect.width / 2;

const centerY =
rect.height / 2;

const rotateX =
((y - centerY) / 60) * -1;

const rotateY =
(x - centerX) / 60;

box.style.transform =
`
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.02)
`;

});

box.addEventListener("mouseleave",()=>{

box.style.transform =
`
perspective(1000px)
rotateX(0deg)
rotateY(0deg)
scale(1)
`;

});

});

// PARTICLE EFFECT

document.addEventListener("click",(e)=>{

const particle =
document.createElement("div");

particle.style = `
position:fixed;
left:${e.clientX}px;
top:${e.clientY}px;
width:14px;
height:14px;
border-radius:50%;
background:rgba(255,255,255,0.7);
pointer-events:none;
z-index:99999;
transform:translate(-50%,-50%);
animation:particle 0.6s ease forwards;
box-shadow:0 0 20px #60A5FA;
`;

document.body.appendChild(particle);

setTimeout(()=>{

particle.remove();

},600);

});

// STYLE

const fxStyle =
document.createElement("style");

fxStyle.innerHTML = `

html{
scroll-behavior:smooth;
}

.hidden-card{

opacity:0;

transform:
translateY(80px)
scale(0.92);

transition:
all 0.9s cubic-bezier(.2,.8,.2,1);

filter:blur(10px);

}

.show{

opacity:1;

transform:
translateY(0)
scale(1);

filter:blur(0);

}

.box{

transition:
transform 0.18s ease,
box-shadow 0.25s ease;

transform-style:preserve-3d;

}

.box:hover{

box-shadow:
0 20px 40px rgba(37,99,235,0.18);

}

.navbar{

position:fixed;

top:14px;

left:50%;

transform:translateX(-50%);

width:calc(100% - 40px);

max-width:1200px;

display:flex;

justify-content:center;

align-items:center;

padding:14px 22px;

border-radius:22px;

background:
rgba(15,23,42,0.88);

backdrop-filter:blur(18px);

border:
1px solid rgba(255,255,255,0.08);

box-shadow:
0 10px 30px rgba(0,0,0,0.22);

z-index:9999;
}

.nav-center{

display:flex;

gap:10px;

flex-wrap:wrap;
}

.nav-center a{

text-decoration:none;

color:white;

padding:10px 18px;

border-radius:999px;

font-size:0.92rem;

font-weight:600;

background:
rgba(255,255,255,0.08);

border:
1px solid rgba(255,255,255,0.08);

transition:0.2s ease;
}

.nav-center a:hover{

transform:
translateY(-2px);

background:
rgba(255,255,255,0.18);

}

.active-nav{

background:#F59E0B !important;

border:
2px solid white !important;

box-shadow:
0 0 18px rgba(245,158,11,0.4);

}

@keyframes particle{

0%{

opacity:1;

transform:
translate(-50%,-50%)
scale(1);

}

100%{

opacity:0;

transform:
translate(-50%,-50%)
scale(5);

}

}

`;

document.head.appendChild(fxStyle);

// PAGE FADE

document.body.style.opacity = "0";

window.addEventListener("load",()=>{

document.body.style.transition =
"opacity 0.8s ease";

document.body.style.opacity = "1";

});
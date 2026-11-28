const still=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Mobile menu */
const menu=document.getElementById("menu"),links=document.getElementById("links");
menu.addEventListener("click",()=>{const o=links.classList.toggle("open");menu.setAttribute("aria-expanded",o)});
links.addEventListener("click",e=>{if(e.target.tagName==="A"){links.classList.remove("open");menu.setAttribute("aria-expanded","false")}});

/* Active nav link */
const secs=["home","about","features","how","faq","contact"].map(id=>document.getElementById(id));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-40% 0px -55% 0px"});
secs.forEach(s=>s&&io.observe(s));

/* Decorative QR placeholder (replace with your real Play Store QR code) */
(function(){
  const q=document.getElementById("qr"),N=21;let s=7,h="";
  const rnd=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff;
  const finder=(x,y)=>(x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    let on;
    if(finder(x,y)){const fx=x>12?x-14:x,fy=y>12?y-14:y;on=fx<7&&fy<7&&(fx===0||fx===6||fy===0||fy===6||(fx>1&&fx<5&&fy>1&&fy<5))}
    else on=rnd()>.5;
    if(on)h+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#0a2013"/>`;
  }
  q.innerHTML=h;
})();

/* Pause the hero video for people who prefer reduced motion */
const hv=document.querySelector(".hero-video video");
if(hv&&still){hv.removeAttribute("autoplay");hv.pause()}

/* Header shadow once the page is scrolled */
const header=document.querySelector("header");
const onScroll=()=>header.classList.toggle("scrolled",scrollY>8);
onScroll();addEventListener("scroll",onScroll,{passive:true});

/* Reveal sections as they scroll into view */
if("IntersectionObserver" in window&&!still){
  document.documentElement.classList.add("js");
  const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  document.querySelectorAll(".about .wrap>*,.features .wrap>*,.how .wrap>*,.prev .wrap>*,.band,.faq>*,.foot-top>*").forEach(el=>{
    el.classList.add("reveal");
    el.style.setProperty("--d",Math.min([...el.parentNode.children].indexOf(el),5)*90+"ms");
    ro.observe(el);
  });
}

/* Load the App Preview background only when the section is close to the screen */
const prevSection=document.getElementById("preview");
if(prevSection){
  const loadBg=()=>{
    const img=new Image();
    img.onload=()=>prevSection.classList.add("bg-ready");
    img.src="assets/app_prev_bg.jpg";
  };
  if("IntersectionObserver" in window){
    const bo=new IntersectionObserver(es=>{if(es[0].isIntersecting){loadBg();bo.disconnect()}},{rootMargin:"800px 0px"});
    bo.observe(prevSection);
  }else loadBg();
}
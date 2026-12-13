const still=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Mobile menu */
const menu=document.getElementById("menu"),links=document.getElementById("links");
menu.addEventListener("click",()=>{const o=links.classList.toggle("open");menu.setAttribute("aria-expanded",o)});
links.addEventListener("click",e=>{if(e.target.tagName==="A"){links.classList.remove("open");menu.setAttribute("aria-expanded","false")}});

/* Active nav link */
const secs=["home","about","features","how","faq","contact"].map(id=>document.getElementById(id));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-40% 0px -55% 0px"});
secs.forEach(s=>s&&io.observe(s));

/* Show the real APK file size */
const apkSize=document.getElementById("apkSize");
if(apkSize){
  fetch("https://github.com/ksstn/MaizeNex/releases/download/v1.0.0/NEW.MAIZENEX.apk",{method:"HEAD"})
    .then(r=>{
      const b=+r.headers.get("content-length");
      if(b)apkSize.textContent="APK · "+(b/1048576).toFixed(1)+" MB";
    })
    .catch(()=>{});
}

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

/* QR code: click to enlarge */
const qrModal=document.getElementById("qrModal"),qrOpen=document.getElementById("qrOpen");
if(qrModal&&qrOpen&&qrModal.showModal){
  const closeQr=()=>{
    if(!qrModal.open||qrModal.classList.contains("closing"))return;
    if(still){qrModal.close();return}
    const done=e=>{
      if(e.target!==qrModal)return;
      qrModal.removeEventListener("animationend",done);
      qrModal.classList.remove("closing");
      qrModal.close();
    };
    qrModal.addEventListener("animationend",done);
    qrModal.classList.add("closing");
  };
  qrOpen.addEventListener("click",()=>qrModal.showModal());
  qrModal.querySelector(".qr-close").addEventListener("click",closeQr);
  qrModal.addEventListener("click",e=>{if(e.target===qrModal)closeQr()});
  qrModal.addEventListener("cancel",e=>{e.preventDefault();closeQr()});
}
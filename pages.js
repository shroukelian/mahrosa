(()=>{
const CFG={ADS_ID:"AW-XXXXXXXXXX",LABELS:{call:"AW-XXXXXXXXXX/CALL_LABEL",whatsapp:"AW-XXXXXXXXXX/WA_LABEL",form:"AW-XXXXXXXXXX/FORM_LABEL"},PHONE:"966566785618"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function track(type){
 if(typeof gtag!=="function")return;
 gtag("event","contact_"+type,{event_category:"engagement",page_path:location.pathname});
 const l=CFG.LABELS[type];if(l&&l.indexOf("XXXX")<0)gtag("event","conversion",{send_to:l});
}
document.addEventListener("click",e=>{const a=e.target.closest("[data-track]");if(a)track(a.dataset.track);});
$("#year").textContent=new Date().getFullYear();
const burger=$("#burger"),links=$("#links");
burger&&(burger.onclick=()=>links.classList.toggle("open"));
$$("#links a").forEach(a=>a.addEventListener("click",()=>links.classList.remove("open")));
const prog=$("#progress");
addEventListener("scroll",()=>{const h=document.documentElement;prog.style.width=(scrollY/(h.scrollHeight-h.clientHeight)*100)+"%";},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));
$$(".fq").forEach(f=>f.querySelector("button").onclick=()=>{const o=f.classList.toggle("open"),d=f.querySelector("div");d.style.maxHeight=o?d.scrollHeight+"px":0;});
const f=$("#quick");
f&&f.addEventListener("submit",e=>{e.preventDefault();
 const n=$("#qn").value.trim(),p=$("#qp").value.replace(/[\s-]/g,""),s=$("#qs").value,er=$("#qe");
 if(!n||!/^(\+?966|0)?5[0-9]{8}$/.test(p)){er.hidden=false;return;}
 er.hidden=true;track("form");
 const m=encodeURIComponent("السلام عليكم، أريد خدمة: "+s+"\nالاسم: "+n+"\nالجوال: "+p);
 window.open("https://wa.me/"+CFG.PHONE+"?text="+m,"_blank");});
})();
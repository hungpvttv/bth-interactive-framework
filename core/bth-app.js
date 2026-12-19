(function(){
const data=window.BTH_DATA||[],q=document.getElementById("q"),kind=document.getElementById("kind"),level=document.getElementById("level"),box=document.getElementById("results"),count=document.getElementById("result-count");
const norm=s=>(s||"").toLocaleLowerCase("vi").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let active="all";
const classify=x=>/lãnh đạo|quản lý/i.test(x.group||"")?"lanhdao":"chuyenmon";
function render(){
 const term=norm(q.value.trim()),k=kind.value,l=level.value;
 const rows=data.filter(x=>(k==="all"||x.kind===k)&&(l==="all"||x.level.toLowerCase().includes(l.toLowerCase()))&&(!term||norm([x.name,x.code,x.level,x.group].join(" ")).includes(term))&&(active==="all"||(active==="lanhdao"||active==="chuyenmon"?classify(x)===active:x.kind===active)));
 count.textContent=rows.length+" kết quả trong dữ liệu đã trích xuất";
 const groups={};rows.forEach(x=>{const key=(x.kind==="congchuc"?"Công chức":"Viên chức")+" · "+(x.group||"Nhóm khác");(groups[key]??=[]).push(x)});
 box.innerHTML=rows.length?Object.entries(groups).map(([g,items],i)=>'<details class="bth-result-group" '+(i===0?'open':'')+'><summary><span class="bth-group-title">'+esc(g)+'</span><span class="bth-group-count">'+items.length+' mục <b>＋</b></span></summary><div class="bth-group-items">'+items.map(x=>'<article class="bth-result"><div class="bth-result-no">'+String(x.no).padStart(3,"0")+'</div><div><span class="bth-tag">'+(x.kind==="congchuc"?"CÔNG CHỨC":"VIÊN CHỨC")+'</span><div class="bth-result-name">'+esc(x.name)+'</div><div class="bth-result-code">Mã VTVL: '+esc(x.code)+' · '+esc(x.group)+'</div></div><div class="bth-result-level">'+esc(x.level)+'</div></article>').join("")+'</div></details>').join(""):'<div class="bth-empty"><strong>Chưa tìm thấy vị trí phù hợp</strong><span>Thử từ khóa khác hoặc bỏ bớt điều kiện lọc.</span></div>';
}
[q,kind,level].forEach(el=>el.addEventListener("input",render));
document.querySelectorAll(".bth-quick-cats button").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.jump;document.querySelectorAll(".bth-quick-cats button").forEach(x=>x.classList.toggle("is-active",x===b));render()}));
document.querySelectorAll(".bth-stat strong").forEach(el=>{const target=Number(el.textContent.replace(/\\./g,""));el.dataset.target=target;el.textContent="0";const obs=new IntersectionObserver(es=>{if(es[0].isIntersecting){let start=0;const step=()=>{start=Math.min(target,start+Math.ceil(target/35));el.textContent=start.toLocaleString("vi-VN");if(start<target)requestAnimationFrame(step)};step();obs.disconnect()}},{threshold:.5});obs.observe(el)});
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-visible");reveal.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".bth-stat,.bth-explain-grid,.bth-search-head,.bth-source-note").forEach(el=>{el.classList.add("bth-reveal");reveal.observe(el)});
render();
})();
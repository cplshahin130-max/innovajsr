(()=>{const U='https://qtqgcehhvdzppfiilrqi.supabase.co',K='sb_publishable_wMMIXXQiMvW37GAX6c0ORQ_Z8ynDJzg';
let list=[],todo=[],unseen=0;const bn=n=>n.toLocaleString('bn-BD');
async function get(path,tok,post){const h={apikey:K};if(tok)h.Authorization='Bearer '+tok;const r=await fetch(U+path,{method:post?'POST':'GET',headers:h});if(!r.ok)throw 0;return r.json()}
const isAdmin=()=>location.pathname.startsWith('/admin');
async function load(){try{list=await get('/rest/v1/notices?select=id,title,created_at&status=eq.approved&order=created_at.desc&limit=5')}catch{}
let seen='';try{seen=localStorage.getItem('noticeSeen')||''}catch{}unseen=list.filter(n=>Date.parse(n.created_at)>(Date.parse(seen)||0)).length;
const t=[];if(isAdmin()){let tok;try{tok=JSON.parse(localStorage.getItem('sb-qtqgcehhvdzppfiilrqi-auth-token')).access_token}catch{}
if(tok)try{const role=await get('/rest/v1/rpc/lms_staff_role',tok,true);if(role){
const a=(await get('/rest/v1/admissions?select=id&status=eq.pending',tok)).length;if(a)t.push(['Admission',a,'ভর্তি আবেদন অপেক্ষমাণ']);
const boss=role!=='data_entry';let q='/rest/v1/notices?select=id&status=eq.pending';
if(!boss)q+='&created_by=eq.'+JSON.parse(atob(tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub;
const c=(await get(q,tok)).length;if(c)t.push(['Notices',c,boss?'নোটিশ অনুমোদনের অপেক্ষায়':'আপনার নোটিশ অপেক্ষমাণ'])}}catch{}}
todo=t;document.querySelectorAll('.nw').forEach(n=>n.remove());draw()}
function el(tag,cls,text){const n=document.createElement(tag);n.className=cls;n.textContent=text;return n}
function draw(){const top=document.querySelector('.topbar .admin');
if(top&&!document.querySelector('.nw-drop')){const d=el('details','nw nw-drop',''),s=el('summary','','🔔');const total=todo.reduce((x,y)=>x+y[1],0);if(total)s.append(el('b','',bn(total)));d.append(s);const m=el('div','','');
for(const [tab,n,label] of todo){const b=el('button','',bn(n)+'টি '+label);b.type='button';b.onclick=()=>{d.open=false;[...document.querySelectorAll('.sidebar nav a')].find(a=>a.textContent.includes(tab))?.click()};m.append(b)}
if(!todo.length)m.append(el('p','','কোনো কাজ অপেক্ষমাণ নেই।'));d.append(m);top.before(d)}
const head=document.querySelector('header:not(.topbar)'),burger=head&&head.querySelector('.burger');
if(burger&&!head.querySelector('.nw-bell')){const a=el('a','nw nw-bell','🔔');a.href='/notice';a.setAttribute('aria-label','নোটিশ বোর্ড');if(unseen)a.append(el('b','',bn(unseen)));burger.before(a)}
document.querySelectorAll('.nw-box').forEach(b=>b.remove())}
function mark(){document.querySelectorAll('td').forEach(c=>c.classList.toggle('nw-wait',c.textContent.trim().toLowerCase()==='pending'))}
document.head.append(el('style','',`.nw-bell{margin-left:auto;position:relative;display:inline-grid;place-items:center;min-width:36px;height:42px;font-size:22px;text-decoration:none}
.nw b{position:absolute;top:0;right:-4px;background:#d92d20;color:#fff;border-radius:10px;font-size:12px;padding:1px 6px}
.nw-drop{position:relative;margin-left:auto;margin-right:8px}.nw-drop summary{list-style:none;cursor:pointer;font-size:22px;position:relative;padding:4px 8px}
.nw-drop div{position:fixed;right:8px;top:70px;z-index:99;width:min(280px,90vw);background:#fff;color:#14241c;border-radius:12px;box-shadow:0 6px 24px #0004;padding:8px}
.nw-drop button{display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid #0001;padding:10px;font:inherit;color:#14241c;cursor:pointer}
.nw-upload{margin-top:10px;padding:10px 14px;border:0;border-radius:8px;background:#fff;color:#046a47;font-weight:700}
.nw-wait{background:#ffe08a!important;color:#7a2e00!important;font-weight:700}.sort-bar{display:block;margin:8px 0}
.nw-box{margin:10px auto;max-width:900px;width:calc(100% - 24px);box-sizing:border-box;border:2px solid #e0a92e;border-radius:12px;background:#fffaf0;color:#14241c;padding:10px 14px}.nw-box h2{margin:0 0 4px;font-size:18px;color:#046a47}.nw-box a{display:block;padding:6px 0;color:#14241c}.nw-box small{margin-left:8px;opacity:.6}`));
let was=isAdmin();new MutationObserver(()=>{if(was!==isAdmin()||(document.querySelector('.topbar')&&!window.nwTop)){was=isAdmin();window.nwTop=!!document.querySelector('.topbar');load()}draw();mark()}).observe(document.getElementById('root'),{childList:true,subtree:true});
addEventListener('nw-refresh',load);load();setInterval(()=>{if(!document.querySelector('.nw-drop[open]'))load()},20000)})();

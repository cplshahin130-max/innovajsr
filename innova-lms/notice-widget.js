(()=>{const U='https://qtqgcehhvdzppfiilrqi.supabase.co',K='sb_publishable_wMMIXXQiMvW37GAX6c0ORQ_Z8ynDJzg';
let list=[],count=0,staff=false;
async function get(path,tok,post){const h={apikey:K};if(tok)h.Authorization='Bearer '+tok;const r=await fetch(U+path,{method:post?'POST':'GET',headers:h});if(!r.ok)throw 0;return r.json()}
async function load(){let tok;try{tok=JSON.parse(localStorage.getItem('sb-qtqgcehhvdzppfiilrqi-auth-token')).access_token}catch{}
let role=null;if(tok)try{role=await get('/rest/v1/rpc/lms_staff_role',tok,true)}catch{}
try{list=await get('/rest/v1/notices?select=id,title,created_at&status=eq.approved&order=created_at.desc&limit=5')}catch{return}
staff=role==='admin'||role==='principal';
let apps=0,own=[];if(role){try{apps=(await get('/rest/v1/admissions?select=id&status=eq.pending',tok)).length}catch{}}
if(role==='data_entry'){try{const uid=JSON.parse(atob(tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub;own=await get('/rest/v1/notices?select=id,status&created_by=eq.'+uid,tok)}catch{}}
if(staff){try{count=(await get('/rest/v1/notices?select=id&status=eq.pending',tok)).length}catch{count=0}}
else{let seen='';try{seen=localStorage.getItem('noticeSeen')||''}catch{}count=list.filter(n=>Date.parse(n.created_at)>(Date.parse(seen)||0)).length}
const msgs=[];if(apps)msgs.push(['/admin','📝 '+bn(apps)+'টি ভর্তি আবেদন অপেক্ষমাণ']);
if(staff&&count)msgs.push(['/notice/','📢 '+bn(count)+'টি নোটিশ অনুমোদনের অপেক্ষায়']);
const ok=own.filter(n=>n.status==='approved').length,wait=own.length-ok;
if(wait)msgs.push(['/notice/','⏳ আপনার '+bn(wait)+'টি নোটিশ অপেক্ষমাণ']);if(ok)msgs.push(['/notice/','✅ আপনার '+bn(ok)+'টি নোটিশ অনুমোদিত']);
if(role)count=apps+(staff?count:wait);panel(msgs);draw(true)}
const bn=n=>n.toLocaleString('bn-BD');let last='';
function panel(msgs){const key=JSON.stringify(msgs);if(key===last)return;last=key;document.querySelector('.nw-panel')?.remove();if(!msgs.length)return;
const d=el('details','nw-panel','');d.open=true;d.append(el('summary','','🔔 করণীয় ও আপডেট'));for(const [h,x] of msgs){const a=el('a','',x);a.href=h;d.append(a)}document.body.append(d)}
function mark(){document.querySelectorAll('td').forEach(c=>c.classList.toggle('nw-wait',c.textContent.trim().toLowerCase()==='pending'))}
function el(tag,cls,text){const n=document.createElement(tag);n.className=cls;n.textContent=text;return n}
function draw(fresh){const head=document.querySelector('header');if(!head)return;
if(fresh)document.querySelectorAll('.nw').forEach(n=>n.remove());
const btn=head.querySelector('.burger');
if(btn&&!head.querySelector('.nw-bell')){const a=el('a','nw nw-bell','🔔');a.href='/notice/';a.setAttribute('aria-label','নোটিশ বোর্ড '+count);if(count)a.append(el('b','',count.toLocaleString('bn-BD')));btn.before(a)}
const box=document.querySelector('.nw-box');
if(location.pathname!=='/'){box&&box.remove();return}
if(!box){const s=el('section','nw nw-box','');s.append(el('h2','','📢 নোটিশ বোর্ড'));
if(staff&&count){const p=el('a','nw-pend',count.toLocaleString('bn-BD')+'টি নোটিশ অনুমোদনের অপেক্ষায়');p.href='/notice/';s.append(p)}
for(const n of list.slice(0,3)){const a=el('a','',n.title);a.href='/notice/';a.append(el('small','',new Date(n.created_at).toLocaleDateString('bn-BD')));s.append(a)}
if(!list.length)s.append(el('p','','এখনো কোনো নোটিশ নেই।'));const all=el('a','nw-all','সব নোটিশ দেখুন →');all.href='/notice/';s.append(all);head.after(s)}}
const css=el('style','',`.nw-wait{background:#ffe08a!important;color:#7a2e00!important;font-weight:700}.sort-bar{display:block;margin:8px 0}.nw-panel{position:fixed;left:10px;bottom:10px;z-index:99;max-width:260px;background:#fff;color:#14241c;border:2px solid #d92d20;border-radius:12px;padding:8px 12px;font-size:14px}.nw-panel a{display:block;padding:5px 0;color:#14241c}.nw-bell{margin-left:auto;position:relative;display:inline-grid;place-items:center;min-width:36px;height:42px;font-size:22px;text-decoration:none}
.nw-bell b{position:absolute;top:0;right:-4px;background:#d92d20;color:#fff;border-radius:10px;font-size:12px;padding:1px 6px}
.nw-box{margin:10px auto;max-width:900px;width:calc(100% - 24px);box-sizing:border-box;border:2px solid #e0a92e;border-radius:12px;background:#fffaf0;color:#14241c;padding:10px 14px}
.nw-box h2{margin:0 0 4px;font-size:18px;color:#046a47}.nw-box a{display:block;padding:6px 0;color:#14241c;border-bottom:1px solid #0001}.nw-box small{margin-left:8px;opacity:.6}.nw-box .nw-pend{color:#b42318;font-weight:700}.nw-box .nw-all{color:#046a47;border:0;font-weight:700}`);
document.head.append(css);
new MutationObserver(()=>{draw();mark()}).observe(document.getElementById('root'),{childList:true,subtree:true});
load();setInterval(load,20000);addEventListener('pageshow',e=>{e.persisted&&load()})})();

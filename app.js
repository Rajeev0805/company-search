const END=/^(private|pvt|privte|privat|limited|ltd|limted|limitd|limied)$/;
const words=s=>s.toLowerCase().replace(/&/g,' and ').split(/[^a-z0-9]+/).filter(Boolean);
const prep=s=>{const all=words(s),w=all.filter((x,i)=>!END.test(x)&&!(x=='p'&&END.test(all[i+1])));return{w,t:w.join(' '),j:w.join(''),full:all.map(x=>x=='pvt'||x=='p'?'private':x=='ltd'||x=='limted'?'limited':x).join(' ')}};
// other word forms, kept deliberately short
const SAME={traders:'trading',infrastructure:'infra'};
// words too common to identify a company on their own
const COMMON=new Set('india chemicals steels textiles agro healthcare trading packaging electricals infra foods software logistics'.split(' '));
const data=ROWS.map(([no,name,old,state,date,status,cap])=>({no,name,old,state,date,status,cap,n:prep(name),o:old&&prep(old)}));
const twins={};data.forEach(c=>twins[c.n.t]=(twins[c.n.t]||0)+1);

// edit distance, counting swapped neighbours as one mistake
function dist(a,b){let p2,p=[...Array(b.length+1).keys()];
for(let i=1;i<=a.length;i++){const r=[i];for(let j=1;j<=b.length;j++){
r[j]=Math.min(p[j]+1,r[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));
if(i>1&&j>1&&a[i-1]==b[j-2]&&a[i-2]==b[j-1])r[j]=Math.min(r[j],p2[j-2]+1)}p2=p;p=r}return p[b.length]}

const slack=a=>a.length<4?0:a.length<8?1:2;
const word=(a,n)=>Math.min(...n.w.map(b=>b.startsWith(a)?0:slack(a)?Math.min(dist(a,b),a.length>4?dist(a,b.slice(0,a.length)):9):9));
// compares with spaces removed, so "blu peak" can reach "bluepeak"
function joined(q,n){const max=q.length<6?0:q.length<12?1:2;let d=9;
for(let l=q.length-max;max&&l<=q.length+max;l++)d=Math.min(d,dist(q,n.slice(0,l)));return d<=max?d:null}
// [tier, mistakes]; lower is better
function score(q,n){
if(q.j==n.j)return[1,0];
if(n.j.startsWith(q.j))return[2,0];
if(q.w.every(a=>n.w.some(b=>b.startsWith(a))))return[3,0];
const each=q.w.map(a=>{const d=word(a,n);return d>slack(a)?null:d});
const sum=each.includes(null)?null:each.reduce((x,y)=>x+y,0),j=joined(q.j,n.j);
return sum===null&&j===null?null:[4,Math.min(sum??9,j??9)]}

const SPELL='Close match: spelling or spacing differs',FORM='Close match: a different word form',SOME='Closest match: not every word matched';
// extra words the name doesn't have, when every other word matches
function extras(q,n){const x=q.w.filter(a=>!n.j.includes(a)&&word(a,n)>slack(a));
return q.w.every(a=>x.includes(a)||n.w.some(b=>b.startsWith(a)))?x:[]}
function byName(q,note){
const alt=q.w.map(a=>SAME[a]||a),swapped=alt.join(' ')!=q.t,use={...q,w:alt,t:alt.join(' '),j:alt.join('')};
const out=[];for(const c of data){let best;
for(const[n,isOld]of[[c.n,0],[c.o,1]]){if(!n)continue;const s=score(use,n);if(!s)continue;
// tier, current before old, fewer mistakes, fewer extra words, same legal ending
const k=s[0]*1000+isOld*500+s[1]*50+Math.max(0,n.w.length-use.w.length)*2-(q.full==n.full);
const x=s[0]==4?extras(use,n):[];
if(!best||k<best.k)best={c,k,old:isOld,note:note||(x.length?`Close match: “${x.join(' ')}” is not part of this name`:s[0]==4?SPELL:swapped?FORM:'')}}
if(best)out.push(best)}
return out.sort(order)}

// only used when nothing else matched
function closest(q){
const text=' '+q.t+' ',state=[...new Set(data.map(c=>c.state))].find(s=>text.includes(' '+s.toLowerCase()+' '));
if(state){const rest=prep(text.replace(' '+state.toLowerCase()+' ',' '));
if(rest.j){const r=byName(rest,SOME);if(r.length)return r.sort((a,b)=>(b.c.state==state)-(a.c.state==state)||order(a,b))}}
if(q.w.length<3)return[];
const out=[];for(const c of data){
const hit=q.w.filter(a=>word(a,c.n)<=slack(a));
if(hit.length==q.w.length-1&&hit.some(a=>!COMMON.has(a)))out.push({c,k:c.n.w.length,note:SOME})}
return out.sort(order)}

const ABBR={dl:'Delhi',gj:'Gujarat',ka:'Karnataka',kl:'Kerala',mh:'Maharashtra',rj:'Rajasthan',tn:'Tamil Nadu',tg:'Telangana',ts:'Telangana',up:'Uttar Pradesh',wb:'West Bengal'};
// "MH Manthan": search the other words, that state first
function byAbbr(q){const a=q.w.find(w=>ABBR[w]),rest=a&&prep(q.w.filter(w=>w!=a).join(' '));
if(!rest||!rest.j)return null;
const st=ABBR[a],read=`“${a.toUpperCase()}” read as ${st}`;
return byName(rest).map(r=>({...r,note:(r.c.state==st?read:read+', but this company is in '+r.c.state)+(r.note?'. '+r.note:'')})).sort((x,y)=>(y.c.state==st)-(x.c.state==st)||order(x,y))}
const numberLike=t=>/^([UL]\d|\d{6}$)/.test(t.toUpperCase().replace(/[^A-Z0-9]/g,''));
function search(raw){
const text=raw.trim().slice(0,100);
if(!text)return data.map(c=>({c,k:0})).sort(order);
if(numberLike(text)){const num=text.toUpperCase().replace(/[^A-Z0-9]/g,'');
const hit=data.filter(c=>c.no.startsWith(num)||(/^\d{6}$/.test(num)&&c.no.endsWith(num))).map(c=>({c,k:0}));
if(hit.length||num.length<20)return hit.sort(order);
return data.filter(c=>dist(num,c.no)==1).map(c=>({c,k:0,note:'Did you mean this? The number differs by one character'})).sort(order)}
const q=prep(text);if(!q.j)return[];
const ab=byAbbr(q);if(ab)return ab;
const out=byName(q);return out.length?out:closest(q)}
function order(a,b){return a.k-b.k||(b.c.status=='Active')-(a.c.status=='Active')||a.c.name.localeCompare(b.c.name)||a.c.no.localeCompare(b.c.no)}

if(typeof document!='undefined'){
const $=id=>document.getElementById(id),el=(t,x,cls)=>{const e=document.createElement(t);e.textContent=x||'';if(cls)e.className=cls;return e};
let limit=30;
for(const f of['state','status'])for(const v of[...new Set(data.map(c=>c[f]))].sort())$(f).add(new Option(v,v));
function draw(){
const raw=$('q').value,st=$('state').value,su=$('status').value,all=search(raw);
const hits=all.filter(({c})=>(!st||c.state==st)&&(!su||c.status==su));
let m=hits.length+(hits.length==1?' company':' companies');
if(raw.trim().length>100)m+='. Only the first 100 characters were searched';
if(!hits.length){
if(all.length)m=`No match with these filters. ${all.length} found without them.`;
else if(!prep(raw).j)m='Type part of a name (more than “Pvt” or “Ltd”) or a company number.';
else if(numberLike(raw))m='No company has this number. Check each character (21 in all), or search by name.';
else m='No company found. Try fewer words, check the spelling, or enter the company number. Names must be in English letters.'}
if(hits.length&&hits.every(h=>h.note&&!/read as [A-Za-z ]+$/.test(h.note)))m='No exact match. '+m+' to check below.';
$('msg').textContent=m;
if(!hits.length&&(st||su)){const b=el('button','Clear filters');b.onclick=()=>{$('state').value=$('status').value='';draw()};$('msg').append(' ',b)}
$('list').replaceChildren(...hits.slice(0,limit).map(({c,old,note})=>{
const li=el('li'),d=el('div','','d');if(note)li.append(el('p',note,'n'));li.append(el('h2',c.name));
const y=el('p','Incorporated '+c.date.slice(-4),'y');li.append(y);
if(c.old){const p=el('p');p.append(el(old?'mark':'strong','Formerly '+c.old));li.append(p)}
for(const x of[c.no,c.state,c.status,'Incorporated '+c.date.replaceAll('-','/'),'Paid-up capital ₹'+Number(c.cap).toLocaleString('en-IN')])d.append(el('span',x));
li.append(d);if(twins[c.n.t]>1)li.append(el('p',`${twins[c.n.t]} companies have a near-identical name. Check the number and state.`,'d'));
return li}));
$('more').hidden=hits.length<=limit;
const u=new URLSearchParams();for(const[k,v]of[['q',raw.slice(0,100)],['state',st],['status',su]])if(v)u.set(k,v);
history.replaceState(null,'',u.size?'?'+u:location.pathname)}
const load=()=>{const u=new URLSearchParams(location.search);for(const k of['q','state','status'])$(k).value=u.get(k)||'';draw()};
for(const k of['q','state','status'])$(k).oninput=()=>{limit=30;draw()};
$('more').onclick=()=>{limit+=30;draw()};load()}

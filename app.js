(function(){
'use strict';
var KEY='rihla-rajab-shaban-en-v1',FOOT='Mariam studio';
var S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}updateDash()}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var app=document.getElementById('app');
var navItems=[];
function sheet(id,title,opts){opts=opts||{};var s=el('section','sheet'+(opts.land?' land':''));s.id=id;
 s.appendChild(el('div','noprint',''));var i=el('div','inner');i.appendChild(el('h2',null,title));var b=el('div','body');i.appendChild(b);i.appendChild(el('div','foot',FOOT));s.appendChild(i);app.appendChild(s);
 if(opts.nav)navItems.push([id,opts.nav]);return b}
function tipbox(t){return el('div','tip',t)}
/* ---- tables ---- */
function tableEl(id,cols,n0,o){o=o||{};var checks=o.checks||[],num=o.num;
 var rows=S[id]||(S[id]=Array.from({length:n0},function(){return cols.map(function(){return ''})}));
 var wrap=el('div','tw'),t=el('table'),h='<tr>'+cols.map(function(c,j){return '<th style="width:'+o.w[j]+'%">'+c+'</th>'}).join('')+'</tr>';t.innerHTML=h;
 function addRow(r,k){var tr=el('tr');cols.forEach(function(c,j){var td=el('td');
   if(checks.indexOf(j)>-1){var b=el('span','ck'+(r[j]?' on':''));b.setAttribute('role','checkbox');td.appendChild(b);paintable(b,function(v){r[j]=v?1:'';save()},function(){return !!r[j]})}
   else if(o.sel&&o.sel.indexOf(j)>-1){var se=el('select','pct');var v=String(r[j]||'').replace(/[^\d.]/g,'');var vals=['']; for(var q=0;q<=100;q+=10)vals.push(String(q));if(v&&vals.indexOf(v)<0)vals.push(v);vals.forEach(function(x){var op=el('option',null,x===''?'—':x+'%');op.value=x;if(x===v)op.selected=true;se.appendChild(op)});se.onchange=function(){r[j]=se.value;save()};td.appendChild(se)}
   else if(o.dt&&o.dt.indexOf(j)>-1||o.nm&&o.nm.indexOf(j)>-1){var isd=o.dt&&o.dt.indexOf(j)>-1;var ip=el('input',isd?'dtp':'nmp');ip.type=isd?'date':'number';if(!isd){ip.min=0;ip.inputMode='numeric'}var vv=String(r[j]||'');if(isd&&/^\d{4}-\d{2}-\d{2}$/.test(vv)||!isd&&/^\d+(\.\d+)?$/.test(vv))ip.value=vv;ip.oninput=function(){r[j]=ip.value;save()};td.appendChild(ip)}
   else if(num&&j===0){td.textContent=k+1}
   else{td.contentEditable='true';td.textContent=r[j]||'';td.addEventListener('input',function(){r[j]=td.textContent;save()})}
   tr.appendChild(td)});t.appendChild(tr)}
 rows.forEach(addRow);wrap.appendChild(t);
 var acts=el('div','acts');var add=el('button','btn','Add row');add.type='button';add.onclick=function(){var r=cols.map(function(){return ''});rows.push(r);addRow(r,rows.length-1);save()};
 acts.appendChild(add);acts.appendChild(resetBtn(function(){delete S[id];save();location.reload()}));
 var f=el('div');f.appendChild(wrap);f.appendChild(acts);return f}
function resetBtn(fn,label){var b=el('button','btn danger',label||'Reset');b.type='button';var t;b.onclick=function(){if(b.classList.contains('arm')){fn();return}b.classList.add('arm');b.textContent='Press again to confirm';t=setTimeout(function(){b.classList.remove('arm');b.textContent=label||'Reset'},3500)};return b}
/* tap or pen-drag painting for circles */
var paint=null;
function paintable(node,set,get){node.addEventListener('pointerdown',function(e){var nv=!get();paint={v:nv,pt:e.pointerType};set(nv);node.classList.toggle('on',nv);node._set=set;if(e.pointerType!=='touch'){try{node.releasePointerCapture(e.pointerId)}catch(x){}}});node._set=set}
document.addEventListener('pointermove',function(e){if(!paint||paint.pt==='touch')return;var n=document.elementFromPoint(e.clientX,e.clientY);if(n&&n.classList&&n.classList.contains('ck')&&n._set&&n.classList.contains('on')!==paint.v){n._set(paint.v);n.classList.toggle('on',paint.v)}});
['pointerup','pointercancel'].forEach(function(ev){document.addEventListener(ev,function(){paint=null})});
/* ---- habit trackers ---- */
function habits(id,title,month,nav){var b=sheet(id,title,{land:true,nav:nav});var key='hab-'+id;
 var rows=S[key]||(S[key]=Array.from({length:9},function(){return {n:'',d:[]}}));
 var wrap=el('div','tw hab'),t=el('table');var h='<tr><th style="width:150px">Habit</th>';for(var d=1;d<=30;d++)h+='<th class="d">'+d+'</th>';h+='<th style="width:86px">Done</th></tr>';t.innerHTML=h;
 function addRow(r){var tr=el('tr');var nm=el('td','name');nm.contentEditable='true';nm.textContent=r.n;nm.oninput=function(){r.n=nm.textContent;save()};tr.appendChild(nm);
  var tot=el('td');tot.dir='ltr';function upd(){tot.textContent=r.d.filter(Boolean).length+' / 30'}
  for(var i=0;i<30;i++)(function(i){var td=el('td','day');var c=el('span','ck'+(r.d[i]?' on':''));td.appendChild(c);paintable(c,function(v){r.d[i]=v?1:0;upd();save()},function(){return !!r.d[i]});tr.appendChild(td)})(i);
  upd();tr.appendChild(tot);t.appendChild(tr)}
 rows.forEach(addRow);wrap.appendChild(t);b.appendChild(wrap);
 var a=el('div','acts');var add=el('button','btn','Add row');add.type='button';add.onclick=function(){var r={n:'',d:[]};rows.push(r);addRow(r);save()};a.appendChild(add);a.appendChild(resetBtn(function(){delete S[key];save();location.reload()}));b.appendChild(a)}
/* ---- pages ---- */
var cv=el('img','cover');cv.src=IMG.cover;cv.alt='';app.appendChild(cv);
var WEL=['Ramadan does not begin on its first night; it begins in a moment of sincerity, when we set our intention right, lift the weight of postponed tasks off ourselves, and teach our souls nearness and calm, step by step.','God made Rajab and Shaban a gentle bridge to cross: to make up what we missed, to tidy our homes and time, and to order our papers and thoughts, so we do not enter the blessed month exhausted or scattered, but with a lighter heart, a clearer mind, and steady steps.','This planner is not a race against time or a list of pressure; it is your calm companion to follow your progress with gentleness and flexibility: if you move faster, good; if you stumble one day, start again without blame. What matters is keeping going, and the beauty is reaching Ramadan ready for it, as a dear guest deserves.'];
var b=sheet('s1','Before Ramadan knocks... we ready the heart and the home',{nav:'Welcome'});
b.appendChild(tipbox(WEL.map(function(p){return '<p style="margin:0 0 8px">'+p+'</p>'}).join('')));
var b2=sheet('s1b','My intention and my message');
['My intention for the Rajab and Shaban journey','A note of encouragement to myself before Ramadan'].forEach(function(l,i){var bx=el('div','box','<b>'+l+'</b>');var ta=el('textarea');ta.value=S['ta'+i]||'';ta.oninput=function(){S['ta'+i]=ta.value;save()};bx.appendChild(ta);b2.appendChild(bx)});
/* dashboard */
var AX=['Habits','Worship and missed fasts','Organizing life and time','Home and food','Study, courses and work','Useful books'];
var bd=sheet('s2','Progress board',{nav:'Progress board'});
var tot=el('div','tip','<b class="k">Overall progress</b><div class="axis"><div class="row"><div class="bar"><b id="p-all"></b></div><span class="p" id="t-all">0%</span></div></div>');bd.appendChild(tot);
AX.forEach(function(a,i){var d=el('div','axis','<label>'+a+'</label><div class="row"><div class="bar"><b id="p'+i+'"></b></div><span class="p" id="t'+i+'">0%</span></div>');bd.appendChild(d)});
var rt=el('div','acts');rt.appendChild(resetBtn(function(){S={};localStorage.removeItem(KEY);location.reload()},'Reset the whole planner'));bd.appendChild(rt);
habits('s3a','Habit tracker: Rajab','Rajab','Rajab tracker');
habits('s3b','Habit tracker: Shaban','Shaban','Shaban tracker');
/* 4 tips + plan */
var b4=sheet('s4','Preparation guide and tips',{nav:'Tips and plan'});
[['Rajab: the month of getting ready and starting gently','We begin with small steps, without rushing.'],['Shaban: the month of settling in and readiness','We steady what we started and finish getting ready for Ramadan.'],['Weekly check-ins without self-blame','If you stumble one day, start again without blame.']].forEach(function(c){b4.appendChild(el('div','card','<b>'+c[0]+'</b><div style="font-size:18px;margin-top:6px">'+c[1]+'</div>'))});
var b4b=sheet('s4b','The weekly plan: 8 weeks');
b4b.appendChild(tableEl('plan',['Week','Main goal','Simple steps','Review and notes'],8,{w:[12,24,32,32],num:1}));
/* 5 */
var b5=sheet('s5','Worship and missed fasts',{nav:'Worship'});
b5.appendChild(tipbox('Spread your make-up fasts across the weeks instead of postponing them all, keep a daily portion of Quran and sunnahs you can manage, and set aside time to clear your heart.'));
b5.appendChild(tableEl('fast',['#','Day and date','Fast type: make-up / Mon and Thu / white days','Done ✓','Note'],6,{w:[6,28,26,12,28],num:1,checks:[3],dt:[1]}));
var b5b=sheet('s5b','Daily Quran and sunnahs');
b5b.appendChild(tableEl('wird',['Week / day','Quran portion','Duha prayer','Witr','Morning and evening adhkar','Istighfar'],8,{w:[17,17,16,14,20,16]}));
/* 6 */
var b6=sheet('s6','Organizing life and time',{nav:'Life and time'});
b6.appendChild(tipbox('Clear your postponed commitments one by one, build your sleep and work routine gradually, and lighten what weighs on you before Ramadan.'));
b6.appendChild(tableEl('tasks',['Task or commitment','Priority','Suggested date','Status ✓'],6,{w:[34,16,34,16],checks:[3],dt:[2]}));
var b6b=sheet('s6b','Designing my daily routine');
b6b.appendChild(tableEl('routine',['Time of day','My current routine','Suggested change for Ramadan'],8,{w:[24,38,38]}));
/* 7 */
var b7=sheet('s7','Home and food',{nav:'Home and food'});
b7.appendChild(tipbox('Clean your home corner by corner without exhausting yourself, take stock before buying, and prepare what suits Ramadan with balance.'));
b7.appendChild(tableEl('clean',['Room or corner','Needed tasks','Planned week','Done ✓'],6,{w:[24,38,20,18],checks:[3]}));
var b7b=sheet('s7b','Kitchen inventory and smart shopping');
b7b.appendChild(tableEl('kitchen',['Item','Currently available','Needed amount','Bought? ✓'],8,{w:[34,22,24,20],checks:[3]}));
var b7c=sheet('s7c','Recipe trials and make-ahead prep');
b7c.appendChild(tableEl('recipes',['Recipe / prep name','Notes and tweaks','Good for Ramadan?'],8,{w:[34,44,22]}));
/* 8 */
var b8=sheet('s8','Study, courses and work',{nav:'Study and work'});
b8.appendChild(tipbox('Finish your pending tracks, get your work ready before Ramadan, and choose one realistic goal.'));
b8.appendChild(tableEl('study',['Course / project name','What\'s left','Finish plan before Ramadan','Progress %'],6,{w:[28,20,32,20],sel:[3]}));
/* 9 */
var b9=sheet('s9','Useful books',{nav:'Useful books'});
b9.appendChild(tipbox('Choose books that nourish the soul, a book on reflecting on the Quran, and a light read to keep you company.'));
b9.appendChild(tableEl('books',['Book title','Category: spiritual / reflection / organizing','Pages','Progress','Top takeaway'],5,{w:[20,24,14,18,24],sel:[3],nm:[2]}));
/* 10 closing */
var CL=['Here we are, turning the last pages of Rajab and Shaban, having walked this journey step by step; mending what broke, finishing what we could of make-up fasts, daily portions, and quiet effort, and tidying our homes and time to welcome Ramadan with a nearer, lighter heart.','Today we do not look at what was left undone with blame or regret, but with gratitude for every step we took, every intention we set right, and every moment we returned to God in sincerity. This journey was never about perfection, but about honesty, trying, and keeping going.','And now... hearts ready themselves for a night when the doors of goodness and mercy open; O God, let us reach Ramadan in the best of states, help us in it with fasting, night prayer, and Quran recitation, and make it a beginning of goodness and peace for us and for those we love.'];
var b10=sheet('s10','Thoughts and gratitude at the end of Shaban... welcome, dear guest',{nav:'Closing'});
b10.appendChild(tipbox(CL.map(function(p){return '<p style="margin:0 0 8px">'+p+'</p>'}).join('')));
var b10b=sheet('s10b','Thoughts and gratitude at the end of Shaban');
[['What I am most grateful for in my Rajab and Shaban journey:',2],['The loveliest change or habit I noticed in myself or my day:',2],['Prayers and wishes I place in God\'s hands as Ramadan begins:',3]].forEach(function(g,gi){b10b.appendChild(el('div','lbl',g[0]));for(var i=0;i<g[1];i++)(function(k){var d=el('div','ruled');d.contentEditable='true';d.textContent=S[k]||'';d.oninput=function(){S[k]=d.textContent;save()};b10b.appendChild(d)})('cl'+gi+'-'+i)});
var bk=el('img','cover');bk.src=IMG.back;bk.alt='';app.appendChild(bk);
var tl=el('div','tools');var pr=el('button','btn','Print PDF / A4');pr.type='button';pr.onclick=function(){window.print()};tl.appendChild(pr);app.appendChild(tl);
/* nav */
var nav=el('nav','noprint');navItems.forEach(function(n){var a=el('a',null,n[1]);a.href='#'+n[0];nav.appendChild(a)});document.body.appendChild(nav);
/* dashboard maths */
function pct(a,b){return b?Math.min(100,Math.round(a/b*100)):0}
function numAvg(rows,j){var v=rows.map(function(r){return parseFloat(String(r[j]).replace(/[^\d.]/g,''))}).filter(function(x){return !isNaN(x)});return v.length?Math.min(100,v.reduce(function(a,b){return a+b},0)/v.length):0}
function cnt(rows,textCols,chk){var started=0,done=0;rows.forEach(function(r){if(textCols.some(function(j){return String(r[j]||'').trim()}) ){started++;if(r[chk])done++}});return [done,started]}
function updateDash(){var v=[];
 var hd=0,hn=0;['hab-s3a','hab-s3b'].forEach(function(k){(S[k]||[]).forEach(function(r){if((r.n||'').trim()){hn+=30;hd+=r.d.filter(Boolean).length}})});v.push(pct(hd,hn));
 var f=cnt(S.fast||[],[1,2,4],3);v.push(pct(f[0],f[1]));
 var t=cnt(S.tasks||[],[0],3);v.push(pct(t[0],t[1]));
 var c=cnt(S.clean||[],[0,1],3),k=cnt(S.kitchen||[],[0],3);v.push(pct(c[0]+k[0],c[1]+k[1]));
 v.push(Math.round(numAvg(S.study||[],3)));v.push(Math.round(numAvg(S.books||[],3)));
 v.forEach(function(x,i){var b=document.getElementById('p'+i);if(b){b.style.width=x+'%';document.getElementById('t'+i).textContent=x+'%'}});
 var all=Math.round(v.reduce(function(a,b){return a+b},0)/v.length);var b=document.getElementById('p-all');if(b){b.style.width=all+'%';document.getElementById('t-all').textContent=all+'%'}}
updateDash();
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js').catch(function(){});
})();

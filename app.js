/* יומן מסע: לוגיקה. קובץ אחד, בלי ספריות. */
(function(){
'use strict';
var SUPA='https://ktqmwpbzcnzkhjskqisy.supabase.co/rest/v1/interlaken_state';
var KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0cW13cGJ6Y256a2hqc2txaXN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAxODM4OTgsImV4cCI6MjEwNTc1OTg5OH0.uPKn4hrLk16jhDoajMjPl4OmV5j1b3bMIECVmOdhWGI';
var ROW='trip-2026-12', LS='interlaken-trip-v1';
var qs=new URLSearchParams(location.search);
var NOSYNC=qs.has('nosync');
var FAKE=qs.get('now'); // לבדיקות: ?now=2026-12-12T09:30:00+01:00
var P=window.PLACES, S, view=(location.hash||'#now').slice(1), dayIx=null, edit=false, phGrp='הכול', mapObj=null, dirty=false, lastPush=0;
var OFF={IL:2,CH:1};
var $=function(s,r){return (r||document).querySelector(s)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var clone=function(o){return JSON.parse(JSON.stringify(o))};
function now(){return FAKE?new Date(FAKE).getTime():Date.now()}

var ICON={
 now:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 days:'<rect x="3.5" y="5" width="17" height="15"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 map:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
 docs:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
 tasks:'<rect x="4" y="4" width="16" height="16"/><path d="M8 12l3 3 5-6"/>',
 pay:'<rect x="3" y="6" width="18" height="13"/><path d="M3 10h18M7 15h4"/>',
 talk:'<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
 tips:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
 nav:'<path d="M21 3L3 10.5l7 2.5 2.5 7z"/>',
 show:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 speak:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', trash:'<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',
 up:'<path d="M6 14l6-6 6 6"/>', down:'<path d="M6 10l6 6 6-6"/>', menu:'<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
 x:'<path d="M5 5l14 14M19 5L5 19"/>', check:'<path d="M5 12l5 5 9-10"/>', ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
 warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>', train:'<rect x="6" y="3" width="12" height="14"/><path d="M6 11h12M9 21l2-4M15 21l-2-4M9.5 14h.01M14.5 14h.01"/>',
 img:'<rect x="3" y="5" width="18" height="14"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.5"/>', share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.9l7.6-3.8M8.2 13.1l7.6 3.8"/>',
 undo:'<path d="M4 9h10a6 6 0 0 1 0 12H8"/><path d="M8 5L4 9l4 4"/>', dl:'<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>'
};
function ic(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+ICON[n]+'</svg>'}
var KN={fact:'עובדה',est:'הערכה',verify:'לאמת'};
var TABS=[['now','עכשיו'],['days','ימים'],['map','מפה'],['docs','מסמכים'],['tasks','משימות'],['pay','תשלומים'],['talk','מילון'],['tips','טיפים']];

/* ---------- מצב ושמירה ---------- */
function fresh(){var d=clone(window.TRIP_DEFAULT);d.dv=window.TRIP_VERSION;d.edited=false;return d}
function load(){
  try{var l=JSON.parse(localStorage.getItem(LS)||'null');if(l&&l.data&&(l.data.edited||l.data.dv===window.TRIP_VERSION)){S=l.data;lastPush=l.ts||0;return}}catch(e){}
  S=fresh();
}
function store(){try{localStorage.setItem(LS,JSON.stringify({ts:lastPush,data:S}))}catch(e){}}
var pushT=null;
function changed(){S.edited=true;dirty=true;store();setSync('busy');clearTimeout(pushT);pushT=setTimeout(push,1200)}
function setSync(c){var e=$('#sync');e.className='sync '+c;e.title={ok:'נשמר בענן',busy:'שומר',off:'שמור במכשיר, אין חיבור לענן'}[c]}
function hdr(x){var h={apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'};for(var k in x)h[k]=x[k];return h}
function push(){
  if(NOSYNC){dirty=false;setSync('off');return}
  var ts=new Date().toISOString();
  fetch(SUPA+'?on_conflict=id',{method:'POST',headers:hdr({Prefer:'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify({id:ROW,data:S,updated_at:ts})})
  .then(function(r){if(!r.ok)throw 0;dirty=false;lastPush=Date.parse(ts);store();setSync('ok')}).catch(function(){setSync('off')});
}
function pull(first){
  if(NOSYNC){setSync('off');return}
  if(dirty)return;
  fetch(SUPA+'?id=eq.'+ROW+'&select=data,updated_at',{headers:hdr()}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(a){
    if(!a.length){push();return}
    var c=a[0],ts=Date.parse(c.updated_at),d=c.data;
    if(!d.edited&&(d.dv||0)<window.TRIP_VERSION){if(!S.edited)S=fresh();push();render();return}
    if(ts>lastPush&&!dirty){
      var busy=document.activeElement&&document.activeElement.matches('[data-e],textarea,input');
      S=d;lastPush=ts;store();if(!busy)render();
    }
    setSync('ok');
  }).catch(function(){setSync('off')});
}
function getP(path){return path.split('.').reduce(function(o,k){return o==null?o:o[k]},S)}
function setP(path,v){var ks=path.split('.'),o=S;for(var i=0;i<ks.length-1;i++)o=o[ks[i]];o[ks[ks.length-1]]=v}
function E(path,cls,tag){tag=tag||'span';return '<'+tag+' data-e="'+path+'"'+(cls?' class="'+cls+'"':'')+(edit?' contenteditable="plaintext-only"':'')+'>'+esc(getP(path))+'</'+tag+'>'}

/* ---------- זמן ---------- */
function abs(day,it){var d=day.date.split('-'),t=(it.t||'00:00').split(':');return Date.UTC(+d[0],+d[1]-1,+d[2]+(it.plus||0),+t[0],+t[1]||0)-OFF[it.tz||'CH']*36e5}
function flat(){var a=[];S.days.forEach(function(d,di){d.items.forEach(function(it,ii){a.push({d:d,di:di,ii:ii,it:it,at:abs(d,it)})})});return a.sort(function(x,y){return x.at-y.at})}
function clock(tz){return new Intl.DateTimeFormat('he-IL',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:tz}).format(new Date(now()))}
function chDate(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Zurich'}).format(new Date(now()))}
function dur(ms){var m=Math.max(0,Math.round(ms/6e4)),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;
  if(d)return d+' ימים ו-'+h+' שעות'; if(h)return h+':'+String(mm).padStart(2,'0')+' שעות'; return mm+' דקות'}
function todayIx(){var t=chDate(),i=S.days.findIndex(function(d){return d.date===t});return i}
function fmtDate(s){var p=s.split('-');return +p[2]+'.'+p[1]}
function pname(k){return P[k]?P[k].he:''}
function navUrl(k){return 'https://www.google.com/maps/dir/?api=1&travelmode=transit&destination='+encodeURIComponent(P[k].q)}
function chosen(it){return it.alts&&it.alts.length?it.alts[Math.min(it.chosen||0,it.alts.length-1)]:null}

/* ---------- פרופיל גובה: המסע כקו אחד ---------- */
function profile(){
  var NARROW=innerWidth<700,W=NARROW?620:1000,H=NARROW?330:250,padT=NARROW?74:60,padB=34,a=flat(); if(!a.length)return '';
  var t0=a[0].at-36e5, t1=a[a.length-1].at+36e5, maxAlt=2500;
  a.forEach(function(x){var al=P[x.it.place]?P[x.it.place].alt:0;if(al>maxAlt)maxAlt=al+150});
  var X=function(t){return W-14-(t-t0)/(t1-t0)*(W-28)}, Y=function(al){return H-padB-(al/maxAlt)*(H-padT-padB)};
  var s='',pts=[],prev=null;
  S.days.forEach(function(d,i){
    var ds=Date.UTC.apply(null,d.date.split('-').map(function(v,j){return j==1?+v-1:+v}))-36e5, de=ds+864e5;
    var x1=X(Math.max(ds,t0)),x2=X(Math.min(de,t1));
    s+='<rect x="'+x2+'" y="0" width="'+(x1-x2)+'" height="'+(H-padB)+'" fill="'+(i%2?'#f6f6f4':'#efefec')+'"/>';
    s+='<text x="'+(x1-8)+'" y="18" font-size="'+(NARROW?19:15)+'" font-weight="900" text-anchor="start" direction="rtl">'+esc(d.name)+(NARROW?'':' '+fmtDate(d.date))+'</text>';
  });
  a.forEach(function(x){var al=P[x.it.place]?P[x.it.place].alt:(prev?prev.al:0);
    if(prev)pts.push([X(x.at-Math.min(25*6e4,(x.at-prev.at)*.35)),Y(prev.al)]);
    pts.push([X(x.at),Y(al)]);prev={al:al,at:x.at}});
  var line=pts.map(function(p,i){return (i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' ');
  s+='<path d="'+line+' L'+pts[pts.length-1][0]+' '+(H-padB)+' L'+pts[0][0]+' '+(H-padB)+' Z" fill="#fff"/>';
  s+='<path d="'+line+'" fill="none" stroke="#111" stroke-width="2.6" stroke-linejoin="round"/>';
  var GR={lodge:'גרינדלוולד',gw:'גרינדלוולד',term:'גרינדלוולד',hir:'אינטרלקן',ost:'אינטרלקן',hoh:'אינטרלקן',west:'אינטרלקן',zrh:'ציריך',tlv:'נתב"ג'},lastG='',lastX=1e9,fs=NARROW?19:13;
  a.forEach(function(x){var k=x.it.place,pl=P[k];if(!pl)return;var px=X(x.at),py=Y(pl.alt),key=k+x.di;
    var sleep=(k==='lodge'||k==='hir');
    s+='<circle cx="'+px+'" cy="'+py+'" r="3.4" fill="'+(sleep?'#D52B1E':'#111')+'"/>';
    var nm=GR[k]||pl.he.split(',')[0];
    if(nm===lastG)return; if(Math.abs(lastX-px)<(NARROW?70:46))return; lastG=nm; lastX=px;
    var tx=Math.max(34,Math.min(W-34,px));
    s+='<text x="'+tx+'" y="'+(py-10)+'" font-size="'+fs+'" font-weight="700" text-anchor="middle" direction="rtl">'+esc(nm)+'</text>';
    if(pl.alt>900)s+='<text x="'+tx+'" y="'+(py-12-fs)+'" font-size="'+(fs-2)+'" fill="#6b6b6b" text-anchor="middle" direction="ltr">'+pl.alt.toLocaleString('en')+' m</text>';
  });
  var n=now();
  if(n>=t0&&n<=t1){var cur=null,nx=null;a.forEach(function(x){if(x.at<=n)cur=x;else if(!nx)nx=x});
    var al=cur&&P[cur.it.place]?P[cur.it.place].alt:0,px=X(n),py=Y(al);
    s+='<line x1="'+px+'" y1="24" x2="'+px+'" y2="'+(H-padB)+'" stroke="#D52B1E" stroke-width="1.5" stroke-dasharray="3 4"/>';
    s+='<circle class="pulse" cx="'+px+'" cy="'+py+'" r="6" fill="#D52B1E"/><circle cx="'+px+'" cy="'+py+'" r="6" fill="#D52B1E" stroke="#fff" stroke-width="2"/>';
    s+='<text x="'+px+'" y="'+(H-12)+'" font-size="'+(NARROW?18:13)+'" font-weight="900" fill="#D52B1E" text-anchor="middle" direction="rtl">אנחנו כאן</text>';
  }
  return '<div class="profile"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="פרופיל הגובה של המסע לאורך ארבעת הימים">'+s+'</svg>'+
    '<div class="legend"><span><i class="dot" style="background:#111"></i>תחנה במסלול</span><span><i class="dot" style="background:#D52B1E"></i>לינה, ומיקום נוכחי</span><span>הקו: גובה מעל פני הים לאורך הזמן, מימין לשמאל</span></div></div>';
}

/* ---------- מסכים ---------- */
function vNow(){
  var a=flat(),n=now(),cur=null,nx=null;a.forEach(function(x){if(x.at<=n)cur=x;else if(!nx)nx=x});
  var first=a[0],last=a[a.length-1],h='';
  var title,lead;
  if(n<first.at){title='עוד <mark>'+dur(first.at-n)+'</mark> ויוצאים';lead='הכול מוכן: טיסה, שני מלונות וביטוח. נשארו כמה סגירות אחרונות.'}
  else if(n>last.at){title='המסע הושלם';lead='ארבעה ימים, שלושה אנשים, הר אחד. היומן נשאר כאן.'}
  else{var td=S.days[cur.di];title=esc(td.title);lead='יום '+esc(td.name)+', '+fmtDate(td.date)+'. '+(nx?'הצעד הבא בעוד '+dur(nx.at-n)+'.':'')}
  h+='<div class="hero"><div><div class="kick">יומן מסע, 11 עד 14.12.2026</div><h1>'+title+'</h1><p class="lead">'+lead+'</p></div><div class="only-d">'+profile()+'</div></div>';
  h+='<div class="grid2" style="margin-top:14px"><div>';
  var foc=(n<first.at)?first:(cur||first), label=(n<first.at)?'הצעד הראשון':'עכשיו';
  if(n<=last.at){var it=foc.it,pl=P[it.place],ch=chosen(it);
    h+='<div class="nowc"><div class="kick">'+label+' · '+esc(it.t)+' · '+esc(pname(it.place))+'</div><h3>'+esc(it.title)+'</h3>'+
      (ch?'<p><b style="color:#fff">נבחר: '+esc(ch.title)+'</b></p>':'')+'<p>'+esc(it.note)+'</p>'+
      (pl?'<p class="de ltr" style="margin-top:8px">'+esc(pl.de)+'</p>':'')+
      '<div class="acts">'+(pl?'<a class="btn red" target="_blank" rel="noopener" href="'+navUrl(it.place)+'">'+ic('nav')+'נווט לשם</a><button class="btn" data-show="'+it.place+'">'+ic('show')+'הצג למקומי</button>':'')+
      '<button class="btn" data-day="'+foc.di+'">'+ic('days')+'היום המלא</button></div></div>';
  }
  if(nx&&n>=first.at){h+='<div class="card nextc" style="margin-top:10px"><div class="kick">הבא</div><div class="count">'+dur(nx.at-n)+'<small>עד '+esc(nx.it.t)+'</small></div><h3>'+esc(nx.it.title)+'</h3><div class="pl" style="color:var(--mut);font-size:13.5px">'+esc(pname(nx.it.place))+(P[nx.it.place]?' · <span class="ltr">'+esc(P[nx.it.place].de.split(',')[0])+'</span>':'')+'</div></div>'}
  // שרשרת היום
  var di=(n<first.at)?0:(cur?cur.di:0), d=S.days[di];
  h+='<div class="only-m" style="margin-top:12px">'+profile()+'</div><h2>'+esc(d.name)+' '+fmtDate(d.date)+' במבט אחד</h2><div class="list">';
  d.items.forEach(function(it,ii){var at=abs(d,it),isCur=cur&&cur.di===di&&cur.ii===ii;
    h+='<button class="row'+(it.done?' isdone':'')+'" data-day="'+di+'" style="'+(isCur?'box-shadow:inset -3px 0 0 var(--red),var(--sh)':'')+'"><b class="ltr" style="min-width:46px;font-variant-numeric:tabular-nums">'+esc(it.t)+'</b><span class="tx" style="text-align:right"><b>'+esc(it.title)+'</b>'+(chosen(it)?'<small>'+esc(chosen(it).title)+'</small>':'')+'</span><span class="k '+it.k+'">'+KN[it.k]+'</span></button>'});
  h+='</div></div><div>';
  var urg=S.tasks.filter(function(t){return !t.done&&t.urg===1});
  if(urg.length){h+='<h2 style="margin-top:0">לסגור לפני שממשיכים</h2>';urg.forEach(function(t){h+='<button class="alert" data-go="tasks">'+ic('warn')+'<span><b>'+esc(t.title)+'</b><small>'+esc(t.note)+'</small></span></button>'})}
  h+='<h2'+(urg.length?'':' style="margin-top:0"')+'>תחזית, לפי הבדיקה ב-10.12</h2>'+wx()+
     '<h2>גישה מהירה</h2><div class="acts" style="margin-top:0">'+
     '<a class="btn" target="_blank" rel="noopener" href="https://jungfrau.ch/en-gb/live/slope-data/">'+ic('ext')+'רכבלים ומסלולים, חי</a>'+
     '<a class="btn" target="_blank" rel="noopener" href="https://www.sbb.ch/en">'+ic('train')+'רכבות SBB</a>'+
     '<button class="btn" data-go="docs">'+ic('docs')+'מסמכים</button><button class="btn" data-go="talk">'+ic('talk')+'מילון</button>'+
     '<a class="btn" href="tel:112">'+ic('warn')+'חירום 112</a></div>';
  h+='</div></div>';
  return h;
}
function wx(){var w=[['שישי','שלג כבד ורוח','3° / -3°'],['שבת','בהיר וקר, רוח','-2° / -7°'],['ראשון','שלג קל אחה"צ','4° / -4°'],['שני','מעונן, גשם בערב','5° / -3°']];
  return '<div class="wx">'+w.map(function(x){return '<div><b>'+x[0]+'</b><span class="tp">'+x[2]+'</span><small>'+x[1]+'</small></div>'}).join('')+'</div><p class="lead" style="font-size:12.5px;margin-top:6px">גרינדלוולד, מקור yr.no. <span class="k verify">לאמת</span> בבוקר כל יום ב-MeteoSwiss.</p>'}

function tools(list,i){return '<span class="ed-tools"><button data-op="up" data-list="'+list+'" data-i="'+i+'" title="למעלה">'+ic('up')+'</button><button data-op="down" data-list="'+list+'" data-i="'+i+'" title="למטה">'+ic('down')+'</button><button data-op="del" data-list="'+list+'" data-i="'+i+'" title="מחיקה">'+ic('trash')+'</button></span>'}
function addBtn(list,label){return '<button class="add" data-op="add" data-list="'+list+'">'+ic('plus')+label+'</button>'}

function vDays(){
  var ti=todayIx(); if(dayIx==null)dayIx=ti>=0?ti:0;
  var n=now(),a=flat(),cur=null;a.forEach(function(x){if(x.at<=n)cur=x});
  var d=S.days[dayIx],base='days.'+dayIx,h='<div class="days">';
  S.days.forEach(function(x,i){h+='<button class="dayb'+(i===ti?' today':'')+'" data-day="'+i+'" aria-current="'+(i===dayIx)+'"><b>'+esc(x.name)+' '+fmtDate(x.date)+'</b><small>'+esc(x.title)+'</small></button>'});
  h+='</div><div class="dayhead"><h1>'+E(base+'.title')+'</h1><span class="de ltr">'+E(base+'.de')+'</span></div><ol class="tl">';
  d.items.forEach(function(it,ii){var p=base+'.items.'+ii,pl=P[it.place],at=abs(d,it),isCur=cur&&cur.di===dayIx&&cur.ii===ii;
    h+='<li class="it'+(at<n&&!isCur?' past':'')+(isCur?' cur':'')+(it.done?' done':'')+'"><div class="tm">'+E(p+'.t')+(it.tz==='IL'?'<small>שעון ישראל</small>':'')+'</div><div class="nd"></div><div class="bd">'+
      '<div class="hd"><h3>'+E(p+'.title')+'</h3><button class="k '+it.k+'" data-k="'+p+'" title="רמת הידע. בלחיצה במצב עריכה: שינוי">'+KN[it.k]+'</button>'+tools(base+'.items',ii)+'</div>'+
      (edit?'<div class="pl"><select class="sel" data-sel="'+p+'.place">'+Object.keys(P).map(function(k){return '<option value="'+k+'"'+(k===it.place?' selected':'')+'>'+esc(P[k].he)+'</option>'}).join('')+'</select> <select class="sel" data-sel="'+p+'.tz"><option value="CH"'+(it.tz!=='IL'?' selected':'')+'>שעון שוויץ</option><option value="IL"'+(it.tz==='IL'?' selected':'')+'>שעון ישראל</option></select></div>'
        :(pl?'<div class="pl">'+esc(pl.he)+' · <span class="ltr">'+esc(pl.de.split(',')[0])+'</span></div>':''))+
      '<p class="nt">'+E(p+'.note')+'</p>';
    if(it.alts&&it.alts.length||edit){h+='<div class="alts">';(it.alts||[]).forEach(function(al,ai){
      h+='<div style="display:flex;gap:4px;align-items:stretch"><button class="alt" data-alt="'+p+'" data-ai="'+ai+'" aria-pressed="'+((it.chosen||0)===ai)+'"><span class="ab">'+'אבגדהוזח'[ai]+'</span><span><b>'+E(p+'.alts.'+ai+'.title')+'</b><small>'+E(p+'.alts.'+ai+'.note')+'</small></span></button>'+(edit?'<span class="ed-tools" style="display:flex"><button data-op="del" data-list="'+p+'.alts" data-i="'+ai+'">'+ic('trash')+'</button></span>':'')+'</div>'});
      h+=(edit?'<button class="mini" data-op="add" data-list="'+p+'.alts">'+ic('plus')+'חלופה</button>':'')+'</div>'}
    h+='<div class="rowb"><button class="mini'+(it.done?' on':'')+'" data-done="'+p+'">'+ic('check')+(it.done?'בוצע':'סימון כבוצע')+'</button>'+
      (pl?'<a class="mini" target="_blank" rel="noopener" href="'+navUrl(it.place)+'">'+ic('nav')+'נווט</a><button class="mini" data-show="'+it.place+'">'+ic('show')+'הצג למקומי</button>':'')+'</div></div></li>'});
  h+='</ol>'+addBtn(base+'.items','שלב חדש ביום הזה');
  h+='<h2>היומן של היום</h2><p class="lead">רגע אחד ששווה לזכור, מה עבד, ומה לשנות מחר.</p><textarea class="jr" data-jr="'+base+'.journal" placeholder="כותבים כאן. נשמר לבד.">'+esc(d.journal||'')+'</textarea>';
  return h;
}

function usedPlaces(di){var seen={},out=[];(di==null?S.days:[S.days[di]]).forEach(function(d){d.items.forEach(function(it){if(P[it.place]&&it.place!=='tlv'&&!seen[it.place]){seen[it.place]=1;out.push(it.place)}})});return out}
function vMap(){
  var h='<div class="kick">מפה</div><h1>ציר אחד: <mark>ציריך, אינטרלקן, גרינדלוולד</mark></h1><p class="lead">שני בסיסי לינה במרחק 35 דקות רכבת. המספרים לפי סדר המסלול.</p><div class="chips" style="margin-bottom:8px"><button class="chip" data-mapday="all" aria-pressed="'+(mapDay==null)+'">כל המסע</button>'+
    S.days.map(function(d,i){return '<button class="chip" data-mapday="'+i+'" aria-pressed="'+(mapDay===i)+'">'+esc(d.name)+' '+fmtDate(d.date)+'</button>'}).join('')+'</div><div id="map"></div><div class="places">';
  usedPlaces(mapDay).concat(mapDay==null?['ks','eig','joch','first','bern','thun','west']:[]).filter(function(k,i,a){return a.indexOf(k)===i}).forEach(function(k,i){var pl=P[k],sleep=(k==='lodge'||k==='hir');
    h+='<div class="place"><span class="n'+(sleep?' sleep':'')+'">'+(i+1)+'</span><span><b>'+esc(pl.he)+'</b><small class="ltr">'+esc(pl.de)+'</small>'+(pl.sw?'<small>במבטא המקומי: <span class="ltr">'+esc(pl.sw)+'</span></small>':'')+'</span><span class="pb"><a class="sq" target="_blank" rel="noopener" href="'+navUrl(k)+'" title="נווט">'+ic('nav')+'</a><button class="sq" data-show="'+k+'" title="הצג למקומי">'+ic('show')+'</button></span></div>'});
  return h+'</div><p class="lead" style="font-size:12.5px;margin-top:10px">הסימון על המפה מקורב. הניווט נפתח ב-Google Maps לפי שם המקום.</p>';
}
var mapDay=null;
function drawMap(){
  var el=$('#map'); if(!el)return;
  function go(){
    var L=window.L; if(mapObj){mapObj.remove();mapObj=null}
    mapObj=L.map(el,{scrollWheelZoom:false});
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:17,attribution:'© OpenStreetMap'}).addTo(mapObj);
    var ks=usedPlaces(mapDay),ll=[];
    var seq=[];(mapDay==null?S.days:[S.days[mapDay]]).forEach(function(d){d.items.forEach(function(it){if(P[it.place]&&it.place!=='tlv')seq.push([P[it.place].lat,P[it.place].lng])})});
    L.polyline(seq,{color:'#111',weight:3,opacity:.75,dashArray:'6 6'}).addTo(mapObj);
    var extra=mapDay==null?['ks','eig','joch','first','bern','thun','west']:[];
    ks.concat(extra).filter(function(k,i,a){return a.indexOf(k)===i}).forEach(function(k,i){var pl=P[k],sleep=(k==='lodge'||k==='hir');
      L.marker([pl.lat,pl.lng],{icon:L.divIcon({className:'',html:'<div class="pin'+(sleep?' sleep':'')+'">'+(i+1)+'</div>',iconSize:[24,24],iconAnchor:[12,12]})}).addTo(mapObj)
        .bindPopup('<div dir="rtl" style="font-family:Heebo,sans-serif"><b>'+esc(pl.he)+'</b><br><span dir="ltr">'+esc(pl.de)+'</span><br><a target="_blank" rel="noopener" href="'+navUrl(k)+'">נווט לשם</a></div>');
      ll.push([pl.lat,pl.lng])});
    mapObj.fitBounds(ll,{padding:[30,30]});
  }
  if(window.L)return go();
  var c=document.createElement('link');c.rel='stylesheet';c.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(c);
  var s=document.createElement('script');s.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';s.onload=go;s.onerror=function(){el.innerHTML='<p style="padding:20px">המפה לא נטענה, אין חיבור. רשימת המקומות למטה עובדת גם בלי רשת.</p>'};document.head.appendChild(s);
}

function grouped(arr,f){var g={},o=[];arr.forEach(function(x,i){var k=x.grp||'';if(!g[k]){g[k]=[];o.push(k)}g[k].push(f(x,i))});return o.map(function(k){return '<div class="grp">'+esc(k)+'</div><div class="list c2">'+g[k].join('')+'</div>'}).join('')}
function vDocs(){
  var h='<div class="kick">מסמכים</div><h1>כל מסמך <mark>בלחיצה אחת</mark></h1><p class="lead">כרטיסים, פוליסות והזמנות. במצב עריכה אפשר להוסיף קישור לכל מסמך חדש.</p>';
  h+=grouped(S.docs,function(d,i){var isImg=/\.(jpg|png)$/.test(d.href),p='docs.'+i;
    return '<div class="row doc"><a class="ic" target="_blank" rel="noopener" href="'+esc(d.href)+'">'+ic(isImg?'img':/^http/.test(d.href)?'ext':'docs')+'</a><span class="tx"><a target="_blank" rel="noopener" href="'+esc(d.href)+'" style="text-decoration:none"><b>'+(edit?'':esc(d.title))+'</b></a>'+(edit?'<b>'+E(p+'.title')+'</b>':'')+'<small>'+E(p+'.sub')+'</small>'+(edit?'<small class="ltr">'+E(p+'.href')+'</small>':'')+'</span>'+tools('docs',i)+'</div>'});
  h+=addBtn('docs','מסמך או קישור חדש');
  h+='<h2>אתרים חיים</h2>'+grouped(S.links,function(d,i){return '<div class="row"><a class="tx" target="_blank" rel="noopener" href="'+esc(d.href)+'" style="text-decoration:none;display:flex;gap:10px;align-items:center">'+ic('ext')+'<b>'+esc(d.title)+'</b></a>'+tools('links',i)+'</div>'})+addBtn('links','אתר חדש');
  return h;
}
function taskRow(t,i,list){var p=list+'.'+i;return '<div class="row'+(t.done?' isdone':'')+(t.urg?' u'+t.urg:'')+'"><button class="chk'+(t.done?' on':'')+'" data-done="'+p+'" aria-label="סימון">'+ic('check')+'</button><span class="tx"><b>'+E(p+'.title')+'</b>'+(t.note!=null?'<small>'+E(p+'.note')+'</small>':'')+'</span>'+tools(list,i)+'</div>'}
function vTasks(){
  var open=S.tasks.filter(function(t){return !t.done}).length,pd=S.pack.filter(function(t){return t.done}).length;
  var h='<div class="kick">מעקב</div><h1>'+(open?'נשארו <mark>'+open+' סגירות</mark>':'הכול סגור')+'</h1><p class="lead">אדום: לפני הטיסה או לפני הסקי. צהוב: עד שבת בבוקר. בלי צבע: במהלך הטיול.</p><div class="list">';
  S.tasks.map(function(t,i){return [t,i]}).sort(function(a,b){return (a[0].done-b[0].done)||(a[0].urg-b[0].urg)}).forEach(function(x){h+=taskRow(x[0],x[1],'tasks')});
  h+='</div>'+addBtn('tasks','משימה חדשה');
  h+='<h2>אריזה, כבודת יד בלבד</h2><p class="lead">8 ק"ג לנוסע, בלי מזוודה בבטן המטוס. '+pd+' מתוך '+S.pack.length+' ארוזים.</p><div class="bar"><i style="width:'+(S.pack.length?pd/S.pack.length*100:0)+'%"></i></div><div class="list c2" style="margin-top:10px">';
  S.pack.forEach(function(t,i){h+=taskRow(t,i,'pack')});
  return h+'</div>'+addBtn('pack','פריט חדש');
}
function ils(p){var r=p.cur==='ILS'?1:(+S.rates[p.cur]||0);return (+p.amt||0)*r}
function money(n){return '₪'+Math.round(n).toLocaleString('he-IL')}
function vPay(){
  var sum={paid:0,plan:0,est:0};S.pay.forEach(function(p){sum[p.st]+=ils(p)});var tot=sum.paid+sum.plan+sum.est||1;
  var SN={paid:'שולם',plan:'מתוכנן',est:'הערכה'},CS={ILS:'₪',CHF:'CHF',USD:'$'};
  var h='<div class="kick">תשלומים</div><h1>סך הכול <mark>'+money(sum.paid+sum.plan+sum.est)+'</mark></h1><p class="lead">כ-'+money((sum.paid+sum.plan+sum.est)/3)+' לאדם. סכום שחסר במסמכים מופיע כאפס, ומחכה להשלמה.</p>'+
    '<div class="tiles"><div class="tile t-paid"><small>שולם</small><b>'+money(sum.paid)+'</b></div><div class="tile t-plan"><small>מתוכנן</small><b>'+money(sum.plan)+'</b></div><div class="tile t-est"><small>הערכה</small><b>'+money(sum.est)+'</b></div></div>'+
    '<div class="stack"><i style="width:'+sum.paid/tot*100+'%;background:var(--green)"></i><i style="width:'+sum.plan/tot*100+'%;background:var(--blue)"></i><i style="width:'+sum.est/tot*100+'%;background:#bdbdbd"></i></div>'+
    '<h2>הוצאה חדשה</h2><form class="form" id="payForm"><input name="title" placeholder="על מה" required><input name="amt" type="number" step="0.01" inputmode="decimal" placeholder="סכום" required><select name="cur"><option>CHF</option><option>ILS</option><option>USD</option></select><button class="btn dark" type="submit">'+ic('plus')+'הוספה</button></form>'+
    '<div class="rates"><span>שער להמרה, משוער, לעדכן:</span><label>CHF <input data-rate="CHF" type="number" step="0.01" value="'+S.rates.CHF+'"></label><label>USD <input data-rate="USD" type="number" step="0.01" value="'+S.rates.USD+'"></label></div><h2>כל השורות</h2><div class="list">';
  S.pay.forEach(function(p,i){var b='pay.'+i;h+='<div class="pay"><span><b>'+E(b+'.title')+'</b> <button class="st '+p.st+'" data-st="'+i+'" title="לחיצה מחליפה סטטוס">'+SN[p.st]+'</button></span><span class="am">'+CS[p.cur]+' '+E(b+'.amt')+'</span><small>'+E(b+'.note')+'</small><span style="display:flex;justify-content:flex-end;align-items:center;gap:6px"><small>'+(p.cur!=='ILS'&&+p.amt?money(ils(p)):'')+'</small>'+tools('pay',i)+'</span></div>'});
  return h+'</div><p class="lead" style="font-size:12.5px;margin-top:10px">לחיצה על הסטטוס מחליפה בין הערכה, מתוכנן ושולם. במצב עריכה אפשר לתקן כל סכום ולמחוק שורות.</p>';
}
function vTalk(){
  var gs=['הכול'];S.phrases.forEach(function(p){if(gs.indexOf(p.grp)<0)gs.push(p.grp)});
  var h='<div class="kick">מילון</div><h1>מראים את המסך, <mark>והמקומי מבין</mark></h1><p class="lead">העין מגדילה את המשפט למסך מלא. הרמקול משמיע אותו בגרמנית. על השלטים כתוב בגרמנית תקנית, ולכן זו השפה כאן.</p><div class="chips">'+gs.map(function(g){return '<button class="chip" data-phg="'+g+'" aria-pressed="'+(g===phGrp)+'">'+g+'</button>'}).join('')+'</div><div class="list c2" style="margin-top:10px">';
  S.phrases.forEach(function(p,i){if(phGrp!=='הכול'&&p.grp!==phGrp)return;var b='phrases.'+i;
    h+='<div class="ph"><span class="de">'+E(b+'.de')+'</span><span class="pb"><button class="sq" data-speak="'+i+'" title="השמעה">'+ic('speak')+'</button><button class="sq" data-showp="'+i+'" title="הצג למקומי">'+ic('show')+'</button>'+tools('phrases',i)+'</span><span class="he">'+E(b+'.he')+'</span><span class="say">'+E(b+'.say')+'</span></div>'});
  h+='</div>'+addBtn('phrases','משפט חדש')+'<h2>מה כתוב על השלט</h2><div class="signs">'+S.signs.map(function(s){return '<div class="sign"><b>'+esc(s.de)+'</b><small>'+esc(s.he)+'</small></div>'}).join('')+'</div>'+
    '<h2>שמות המקומות, כמו שהם על השלטים</h2><div class="signs">'+Object.keys(P).filter(function(k){return k!=='tlv'}).map(function(k){return '<button class="sign" data-show="'+k+'" style="text-align:right"><b>'+esc(P[k].de.split(',')[0])+'</b><small>'+esc(P[k].he)+(P[k].sw?' · '+esc(P[k].sw):'')+'</small></button>'}).join('')+'</div>'+
    '<p class="lead" style="font-size:12.5px;margin-top:10px">התעתיק העברי וההגייה המקומית הם קירוב, ולא נבדקו מול דובר. כמעט כולם מבינים אנגלית.</p>';
  return h;
}
function vTips(){
  var h='<div class="kick">טיפים, הנחות ורעיונות</div><h1>ההר בשבת, <mark>העיר בשני</mark></h1><p class="lead">מזג האוויר והשעות הקצרות קובעים את הסדר. כל טיפ מסומן: עובדה, הערכה, או לאמת בשטח.</p>';
  h+=grouped(S.tips,function(t,i){var b='tips.'+i;return '<div class="tip"><div style="display:flex;gap:8px;align-items:flex-start"><h3 style="flex:1">'+E(b+'.title')+'</h3><span class="k '+t.k+'">'+KN[t.k]+'</span>'+tools('tips',i)+'</div><p>'+E(b+'.note')+'</p></div>'})+addBtn('tips','טיפ חדש');
  h+='<h2>השראה מהמדריכים</h2><p class="lead">שתי אינפוגרפיקות שנוצרו בבינה מלאכותית. <span class="k verify">לאמת</span> הן השראה, לא מקור: שוק חג המולד ופארק הקרח נפתחים רק ב-18.12, אחרי שנחזור.</p><div class="imgs"><figure><a href="img/infographic-he.jpg" target="_blank"><img loading="lazy" src="img/infographic-he.jpg" alt="אינפוגרפיקה בעברית על פעילויות חורף באינטרלקן"></a><figcaption>מדריך פעילויות חורף, בעברית</figcaption></figure><figure><a href="img/infographic-de.jpg" target="_blank"><img loading="lazy" src="img/infographic-de.jpg" alt="אינפוגרפיקה בגרמנית על חורף באינטרלקן"></a><figcaption>Wintermagie in Interlaken, בגרמנית</figcaption></figure></div>';
  return h;
}

/* ---------- ציור ---------- */
var VIEWS={now:vNow,days:vDays,map:vMap,docs:vDocs,tasks:vTasks,pay:vPay,talk:vTalk,tips:vTips};
function render(){
  if(!VIEWS[view])view='now';
  $('#tTitle').textContent=S.title;$('#tSub').textContent=S.sub;
  var open=S.tasks.filter(function(t){return !t.done&&t.urg===1}).length;
  $('#tabs').innerHTML=TABS.map(function(t){return '<button data-go="'+t[0]+'" aria-current="'+(t[0]===view)+'">'+ic(t[0])+'<span>'+t[1]+'</span>'+(t[0]==='tasks'&&open?'<i class="badge">'+open+'</i>':'')+'</button>'}).join('');
  $('#main').innerHTML='<div class="editbar">מצב עריכה: כל טקסט מסומן ניתן לשינוי. החיצים מזיזים, הפח מוחק. הכול נשמר לבד.</div>'+VIEWS[view]();
  document.body.classList.toggle('edit',edit);$('#editBtn').setAttribute('aria-pressed',edit);
  if(view==='map')drawMap();
  var cur=$('.tabs [aria-current=true]');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest',inline:'center'});
}
function tick(){$('#ckCH').textContent=clock('Europe/Zurich');$('#ckIL').textContent=clock('Asia/Jerusalem')}
function toast(t){var e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){e.hidden=true},2600)}
function showBig(big,sm){var e=$('#show');e.innerHTML='<button class="sq x" data-close>'+ic('x')+'</button><div class="big">'+esc(big)+'</div><div class="sm">'+esc(sm)+'</div><div class="acts"><button class="btn dark" data-say="'+esc(big)+'">'+ic('speak')+'השמעה</button></div><div class="hint">מראים את המסך לנהג, לקופאי או לעובר אורח</div>';e.hidden=false}
function speak(t){try{var u=new SpeechSynthesisUtterance(t),vs=speechSynthesis.getVoices(),v=vs.find(function(x){return x.lang==='de-CH'})||vs.find(function(x){return /^de/.test(x.lang)});if(v)u.voice=v;u.lang=v?v.lang:'de-DE';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast('ההשמעה לא נתמכת במכשיר הזה')}}
var TPL={items:function(){return {t:'12:00',tz:'CH',place:'gw',title:'שלב חדש',note:'',k:'est'}},alts:function(){return {title:'חלופה חדשה',note:''}},tasks:function(){return {title:'משימה חדשה',note:'',urg:2,done:false}},pack:function(){return {title:'פריט חדש',done:false}},
  docs:function(){return {title:'מסמך חדש',sub:'',href:'https://',grp:'נוספו בדרך'}},links:function(){return {title:'אתר חדש',href:'https://',grp:'נוספו בדרך'}},pay:function(){return {title:'הוצאה',amt:0,cur:'CHF',st:'paid',note:''}},
  phrases:function(){return {grp:'בסיס',de:'',he:'',say:''}},tips:function(){return {grp:'רעיונות',title:'טיפ חדש',note:'',k:'est'}}};

/* ---------- אירועים ---------- */
document.addEventListener('click',function(ev){
  var t=ev.target.closest('[data-go],[data-day],[data-show],[data-showp],[data-speak],[data-say],[data-close],[data-alt],[data-done],[data-op],[data-k],[data-st],[data-phg],[data-mapday],[data-act],#editBtn,#menuBtn');
  if(!t){if(!$('#menu').hidden)$('#menu').hidden=true;return}
  var d=t.dataset;
  if(t.id==='editBtn'){edit=!edit;render();toast(edit?'מצב עריכה פעיל':'העריכה נשמרה');return}
  if(t.id==='menuBtn'){var m=$('#menu');m.innerHTML='<button data-act="share">'+ic('share')+'שיתוף היומן עם נתן ועילאי</button><button data-act="export">'+ic('dl')+'גיבוי לקובץ</button><button data-act="print">'+ic('docs')+'הדפסה או PDF</button><button data-act="reset">'+ic('undo')+'חזרה לתוכנית המקורית</button>';m.hidden=!m.hidden;return}
  $('#menu').hidden=true;
  if(d.act==='share'){var u=location.origin+location.pathname;if(navigator.share)navigator.share({title:S.title,url:u}).catch(function(){});else{navigator.clipboard&&navigator.clipboard.writeText(u);toast('הקישור הועתק')}return}
  if(d.act==='export'){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download='interlaken-trip.json';a.click();return}
  if(d.act==='print'){window.print();return}
  if(d.act==='reset'){if(confirm('להחזיר את כל היומן לתוכנית המקורית? כל השינויים שלכם יימחקו, לכל מי שמשתמש ביומן.')){S=fresh();dirty=true;store();push();render();toast('היומן חזר לתוכנית המקורית')}return}
  if(d.go){view=d.go;history.replaceState(null,'','#'+view);render();window.scrollTo(0,0);return}
  if(d.day!=null&&!d.op){dayIx=+d.day;view='days';history.replaceState(null,'','#days');render();if(t.classList.contains('dayb'))return;window.scrollTo(0,0);var c=$('.it.cur');if(c)c.scrollIntoView({block:'center'});return}
  if(d.show){var pl=P[d.show];showBig(pl.de,pl.he);return}
  if(d.showp){var ph=S.phrases[+d.showp];showBig(ph.de,ph.he);return}
  if(d.speak){speak(S.phrases[+d.speak].de);return}
  if(d.say){speak(d.say);return}
  if('close' in d){$('#show').hidden=true;return}
  if(d.alt){if(ev.target.closest('[contenteditable]'))return;setP(d.alt+'.chosen',+d.ai);changed();render();toast('החלופה נבחרה');return}
  if(d.done){var o=getP(d.done);o.done=!o.done;changed();render();return}
  if(d.k){if(!edit)return toast({fact:'עובדה: מתוך המסמכים או מאתר רשמי',est:'הערכה: שעה או מחיר משוערים',verify:'לאמת: לבדוק באתר או בשטח לפני שסומכים'}[getP(d.k).k]);var it=getP(d.k),ks=['fact','est','verify'];it.k=ks[(ks.indexOf(it.k)+1)%3];changed();render();return}
  if(d.st){var p=S.pay[+d.st],ss=['est','plan','paid'];p.st=ss[(ss.indexOf(p.st)+1)%3];changed();render();return}
  if(d.phg){phGrp=d.phg;render();return}
  if(d.mapday){mapDay=d.mapday==='all'?null:+d.mapday;render();return}
  if(d.op){var path=d.list,arr=getP(path),i=+d.i;
    if(d.op==='add'){if(!arr){setP(path,[]);arr=getP(path)}var kind=path.split('.').pop();arr.push(TPL[kind]());}
    else if(d.op==='del'){if(!confirm('למחוק?'))return;arr.splice(i,1)}
    else{var j=i+(d.op==='up'?-1:1);if(j<0||j>=arr.length)return;var x=arr[i];arr[i]=arr[j];arr[j]=x}
    changed();render();if(d.op==='add'){var es=document.querySelectorAll('[data-e^="'+path+'."]');var last=es[es.length-1];if(last){last.scrollIntoView({block:'center'})}}return}
});
document.addEventListener('input',function(ev){var t=ev.target;
  if(t.dataset.e){var v=t.textContent.replace(/\n/g,' ').trim();if(/\.amt$/.test(t.dataset.e))v=parseFloat(v.replace(/[^\d.\-]/g,''))||0;setP(t.dataset.e,v);changed()}
  else if(t.dataset.jr){setP(t.dataset.jr,t.value);changed()}
  else if(t.dataset.rate){S.rates[t.dataset.rate]=parseFloat(t.value)||0;changed()}
});
document.addEventListener('change',function(ev){var t=ev.target;if(t.dataset.sel){setP(t.dataset.sel,t.value);changed();render()}else if(t.dataset.rate){render()}});
document.addEventListener('focusout',function(ev){var t=ev.target;if(t.dataset&&t.dataset.e&&/\.(amt|t)$/.test(t.dataset.e)){
  if(/\.t$/.test(t.dataset.e)){var m=String(getP(t.dataset.e)).match(/^(\d{1,2})[:.](\d{2})$/);if(m)setP(t.dataset.e,m[1].padStart(2,'0')+':'+m[2]);else{toast('שעה בתבנית 09:30');}}
  setTimeout(render,0)}});
document.addEventListener('keydown',function(ev){if(ev.key==='Enter'&&ev.target.dataset&&ev.target.dataset.e){ev.preventDefault();ev.target.blur()}if(ev.key==='Escape'){$('#show').hidden=true;$('#menu').hidden=true}});
document.addEventListener('submit',function(ev){if(ev.target.id!=='payForm')return;ev.preventDefault();var f=ev.target;S.pay.push({title:f.title.value,amt:parseFloat(f.amt.value)||0,cur:f.cur.value,st:'paid',note:'נוסף ב-'+clock('Europe/Zurich')+', '+fmtDate(chDate())});changed();render();toast('ההוצאה נרשמה')});
document.addEventListener('visibilitychange',function(){if(!document.hidden){pull();tick();if(view==='now'&&!edit)render()}});

/* ---------- התחלה ---------- */
$('#editBtn').innerHTML=ic('edit');$('#menuBtn').innerHTML=ic('menu');
load();render();tick();pull(true);
setInterval(tick,15000);
setInterval(function(){var busy=document.activeElement&&document.activeElement.matches('[data-e],textarea,input,select');if((view==='now'||view==='days')&&!edit&&!busy)render()},60000);
setInterval(pull,45000);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
})();

/* יומן מסע: לוגיקה. קובץ אחד, בלי ספריות. */
(function(){
'use strict';
var SUPA='https://ktqmwpbzcnzkhjskqisy.supabase.co/rest/v1/interlaken_state';
var KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0cW13cGJ6Y256a2hqc2txaXN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAxODM4OTgsImV4cCI6MjEwNTc1OTg5OH0.uPKn4hrLk16jhDoajMjPl4OmV5j1b3bMIECVmOdhWGI';
var ROW='trip-2026-12', LS='interlaken-trip-v1';
var AI='https://ktqmwpbzcnzkhjskqisy.supabase.co/functions/v1/interlaken-ai', STORE='https://ktqmwpbzcnzkhjskqisy.supabase.co/storage/v1/object/', BUCKET='interlaken-trip';
var DEV='https://claude.ai/code/session_018qeN1B7ePwQTV1WWout9ZE';
var way={from:'west',to:'ost',res:null,busy:false}, talk=[], talkBusy=false, rec=null, upBusy='';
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
 album:'<rect x="3" y="6" width="18" height="13"/><circle cx="12" cy="12.5" r="3.2"/><path d="M8 6l1.5-2h5L16 6"/>',
 img:'<rect x="3" y="5" width="18" height="14"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.5"/>', share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.9l7.6-3.8M8.2 13.1l7.6 3.8"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', stop:'<rect x="6" y="6" width="12" height="12"/>', swap:'<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>', up2:'<path d="M12 16V5M7 9l5-5 5 5M4 20h16"/>',
 undo:'<path d="M4 9h10a6 6 0 0 1 0 12H8"/><path d="M8 5L4 9l4 4"/>', dl:'<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>'
};
function ic(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+ICON[n]+'</svg>'}
var KN={fact:'עובדה',est:'הערכה',verify:'לאמת',tale:'אגדה'};
var gSel='', gQ='', gMode='stories', rArea='הכול';
var PI=window.PLACE_INFO||{}, LV={all:'לכולם',beg:'למתחילים',mid:'לבינוניים',pro:'למתקדמים'};
function lvTag(l){return l&&LV[l]?'<span class="lv lv-'+l+'">'+LV[l]+'</span>':''}
function whatLine(k){var i=PI[k];return i?'<p class="what"><b>מה עושים שם</b> '+esc(i.what)+' '+lvTag(i.lvl)+'</p>':''}
function rLL(r){if(r.lat&&r.lng)return [+r.lat,+r.lng];var p=P[r.pl];return p?[p.lat,p.lng]:null}
function recsFor(pl){var o=[];(S.recs||[]).forEach(function(r,i){if(r.pl===pl)o.push(i)});return o}
function gUrl(r){var pl=P[r.pl];if(r.lat&&r.lng&&r.nav)return 'https://www.google.com/maps/dir/?api=1&destination='+r.lat+','+r.lng;return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r.name.replace(/^המסעדה של /,'').replace(/,.*$/,'')+' '+(pl?pl.de.split(',')[0]:r.area))}
function rCard(r,i){var b='recs.'+i;return '<article class="story rec"><div class="sh"><h3 class="ltr-auto">'+E(b+'.name')+'</h3>'+(r.price?'<span class="k est">'+esc(r.price)+'</span>':'')+tools('recs',i)+'</div><div class="pl">'+esc(r.area)+(P[r.pl]?' · '+esc(P[r.pl].he):'')+' '+lvTag(r.lvl)+'</div>'+ph(r.wiki)+'<p><b>מה זה</b> '+E(b+'.what')+'</p><p><b>למה</b> '+E(b+'.why')+'</p>'+(r.cost||edit?'<p><b>מחיר</b> '+E(b+'.cost')+'</p>':'')+(r.open||edit?'<p class="opn"><b>שעות</b> '+E(b+'.open')+'</p>':'')+(r.how||edit?'<p><b>איך מגיעים</b> '+E(b+'.how')+'</p>':'')+(r.when||edit?'<p><b>מתי כדאי</b> '+E(b+'.when')+'</p>':'')+(r.book?'<p><b>הזמנה</b> <a target="_blank" rel="noopener" href="'+esc(r.book)+'">לאתר</a></p>':'')+'<div class="rowb"><a class="mini" target="_blank" rel="noopener" href="'+gUrl(r)+'">'+ic('nav')+'פתוח עכשיו? ניווט</a><button class="mini" data-big="'+esc(r.name)+'">'+ic('show')+'הצג למקומי</button>'+(rLL(r)?'<button class="mini" data-rmap="'+i+'">'+ic('map')+'על המפה</button>':'')+'</div></article>'}
var TP={flight:['טיסה','#4A6FA5'],move:['תחבורה','#3E7C7B'],stay:['לינה','#7A1F2B'],ski:['סקי והר','#5B8DB8'],food:['אוכל','#B07A2A'],walk:['עיר וטיול','#5C7F4F'],admin:['סידורים','#6B5B95']};
function topic(it){if(it.tp&&TP[it.tp])return it.tp;var t=it.title||'';
  if(/המראה|נחיתה|למטוס|נתב"ג|לשדה/.test(t))return 'flight';if(/רכבת|BOB|לטרמינל|אוטובוס/.test(t))return 'move';
  if(/צ'ק|מלון|מקלחת|תיקים למלון/.test(t))return 'stay';if(/סקי|גונדולה|ירידה|בהר|ציוד/.test(t))return 'ski';
  if(/ארוחת|צהריים/.test(t))return 'food';if(/שומרים|בוחרים/.test(t))return 'admin';return 'walk'}
var TABS=[['now','עכשיו'],['days','ימים'],['map','דרך'],['docs','מסמכים'],['tasks','משימות'],['pay','תשלומים'],['talk','מילון'],['tips','מדריך'],['album','אלבום']];

/* ---------- מצב ושמירה ---------- */
var CONTENT=['legs','stations','guide','recs','words','tips','links','phrases','signs'];
function upgrade(d){if((d.dv||0)>=window.TRIP_VERSION)return d;if(!d.edited)return fresh();var t=d.touched||{};CONTENT.forEach(function(k){if(!t[k]&&window.TRIP_DEFAULT[k])d[k]=clone(window.TRIP_DEFAULT[k])});d.dv=window.TRIP_VERSION;return d}
function touch(path){if(!S.touched)S.touched={};S.touched[String(path).split('.')[0]]=true}
function fresh(){var d=clone(window.TRIP_DEFAULT);d.dv=window.TRIP_VERSION;d.edited=false;return d}
function load(){
  try{var l=JSON.parse(localStorage.getItem(LS)||'null');if(l&&l.data&&(l.data.edited||l.data.dv===window.TRIP_VERSION)){S=upgrade(l.data);lastPush=l.ts||0;return}}catch(e){}
  S=fresh();
}
function store(){try{localStorage.setItem(LS,JSON.stringify({ts:lastPush,data:S}))}catch(e){}}
var pushT=null;
function changed(){S.edited=true;dirty=true;store();setSync('busy');clearTimeout(pushT);pushT=setTimeout(push,1200)}
function setSync(c){var e=$('#sync');e.className='sync '+c;e.title={ok:'נשמר בענן',busy:'שומר',off:'שמור במכשיר, אין חיבור לענן'}[c]}
var MEK='interlaken-me',ME='';try{ME=localStorage.getItem(MEK)||''}catch(e){}
function hdr(x){var h={apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'};for(var k in x)h[k]=x[k];return h}
/* אלבום משותף: לפני כל שמירה ממזגים את הרגעים של שאר הטלפונים, כדי שאף תמונה לא תידרס. */
function albMerge(remote){var del={},have={},add=[];(S.albumDel||[]).concat((remote&&remote.albumDel)||[]).forEach(function(t){del[t]=1});
  S.albumDel=Object.keys(del).map(Number);S.album=(S.album||[]).filter(function(e){return !del[e.ts]});S.album.forEach(function(e){have[e.ts]=1});
  ((remote&&remote.album)||[]).forEach(function(e){if(!have[e.ts]&&!del[e.ts]){S.album.push(e);add.push(e)}});
  S.album.sort(function(a,b){return a.ts-b.ts});if(!S.albumDel.length)delete S.albumDel;return add}
function albNews(add){if(!add.length)return;var e=add[add.length-1],who=e.by&&e.by!==ME?e.by:'';if(e.by&&e.by===ME)return;
  toast((who?who+' הוסיף':'נוסף')+(add.length>1?' '+add.length+' רגעים לאלבום':(e.href?' תמונה לאלבום':' רגע לאלבום'))+(e.cap?': '+e.cap:''),'album')}
function push(){
  if(NOSYNC){dirty=false;setSync('off');return}
  fetch(SUPA+'?id=eq.'+ROW+'&select=data',{headers:hdr()}).then(function(r){return r.ok?r.json():[]}).catch(function(){return []}).then(function(a){
    if(a.length){var add=albMerge(a[0].data);if(add.length){albNews(add);if(view==='album'&&!SNAP.length)render()}}
    push2()})}
function push2(){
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
    if(d.edited&&(d.dv||0)<window.TRIP_VERSION&&!dirty){S=upgrade(d);lastPush=ts;store();push();render();return}
    if(ts>lastPush&&!dirty){
      var busy=document.activeElement&&document.activeElement.matches('[data-e],textarea,input');
      var mine={album:S.album,albumDel:S.albumDel},known={};(S.album||[]).forEach(function(e){known[e.ts]=1});
      var fresh2=(d.album||[]).filter(function(e){return !known[e.ts]});
      S=d;var back=albMerge(mine);lastPush=ts;store();if(back.length)changed();albNews(fresh2);if(!busy)render();
    }
    setSync('ok');
  }).catch(function(){setSync('off')});
}
function getP(path){return path.split('.').reduce(function(o,k){return o==null?o:o[k]},S)}
function setP(path,v){touch(path);var ks=path.split('.'),o=S;for(var i=0;i<ks.length-1;i++)o=o[ks[i]];o[ks[ks.length-1]]=v}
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
var AOA='https://appofapp-gh.vercel.app';
function gts(ms){return new Date(ms).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'}
function itemEnd(d,ii){var at=abs(d,d.items[ii]),nx=d.items[ii+1],e=nx?abs(d,nx):at+36e5;return e>at?Math.min(e,at+4*36e5):at+36e5}
function calUrl(d,ii){var it=d.items[ii],pl=P[it.place];return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(it.title)+'&dates='+gts(abs(d,it))+'/'+gts(itemEnd(d,ii))+'&details='+encodeURIComponent((it.note||'')+'\n\nיומן המסע: '+location.origin)+(pl?'&location='+encodeURIComponent(pl.q):'')}
function dayRoute(d){var q=[];d.items.forEach(function(it){var pl=P[it.place];if(pl&&pl.q&&q[q.length-1]!==pl.q)q.push(pl.q)});if(q.length<2)return '';q=q.slice(0,10);
  return 'https://www.google.com/maps/dir/?api=1&travelmode=transit&origin='+encodeURIComponent(q[0])+'&destination='+encodeURIComponent(q[q.length-1])+(q.length>2?'&waypoints='+encodeURIComponent(q.slice(1,-1).join('|')):'')}
function icsAll(){var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//interlaken-trip//HE','CALSCALE:GREGORIAN','X-WR-CALNAME:'+S.title],x=function(s){return String(s||'').replace(/([,;\\])/g,'\\$1').replace(/\n/g,'\\n')};
  S.days.forEach(function(d,di){d.items.forEach(function(it,ii){var pl=P[it.place];L.push('BEGIN:VEVENT','UID:trip-'+di+'-'+ii+'@interlaken-gh','DTSTAMP:'+gts(Date.now()),'DTSTART:'+gts(abs(d,it)),'DTEND:'+gts(itemEnd(d,ii)),'SUMMARY:'+x(it.title),'DESCRIPTION:'+x(it.note),'LOCATION:'+x(pl?pl.q:''),'END:VEVENT')})});
  L.push('END:VCALENDAR');return L.join('\r\n')}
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
    s+='<circle cx="'+px+'" cy="'+py+'" r="3.4" fill="'+(sleep?'#7A1F2B':'#111')+'"/>';
    var nm=GR[k]||pl.he.split(',')[0];
    if(nm===lastG)return; if(Math.abs(lastX-px)<(NARROW?70:46))return; lastG=nm; lastX=px;
    var tx=Math.max(34,Math.min(W-34,px));
    s+='<text x="'+tx+'" y="'+(py-10)+'" font-size="'+fs+'" font-weight="700" text-anchor="middle" direction="rtl">'+esc(nm)+'</text>';
    if(pl.alt>900)s+='<text x="'+tx+'" y="'+(py-12-fs)+'" font-size="'+(fs-2)+'" fill="#6b6b6b" text-anchor="middle" direction="ltr">'+pl.alt.toLocaleString('en')+' m</text>';
  });
  var n=now();
  if(n>=t0&&n<=t1){var cur=null,nx=null;a.forEach(function(x){if(x.at<=n)cur=x;else if(!nx)nx=x});
    var al=cur&&P[cur.it.place]?P[cur.it.place].alt:0,px=X(n),py=Y(al);
    s+='<line x1="'+px+'" y1="24" x2="'+px+'" y2="'+(H-padB)+'" stroke="#7A1F2B" stroke-width="1.5" stroke-dasharray="3 4"/>';
    s+='<circle class="pulse" cx="'+px+'" cy="'+py+'" r="6" fill="#7A1F2B"/><circle cx="'+px+'" cy="'+py+'" r="6" fill="#7A1F2B" stroke="#fff" stroke-width="2"/>';
    s+='<text x="'+px+'" y="'+(H-12)+'" font-size="'+(NARROW?18:13)+'" font-weight="900" fill="#7A1F2B" text-anchor="middle" direction="rtl">אנחנו כאן</text>';
  }
  return '<div class="profile"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="פרופיל הגובה של המסע לאורך ארבעת הימים">'+s+'</svg>'+
    '<div class="legend"><span><i class="dot" style="background:#111"></i>תחנה במסלול</span><span><i class="dot" style="background:#7A1F2B"></i>לינה, ומיקום נוכחי</span><span>הקו: גובה מעל פני הים לאורך הזמן, מימין לשמאל</span></div></div>';
}

/* ---------- מסכים ---------- */
function vNow(){
  var a=flat(),n=now(),cur=null,nx=null;a.forEach(function(x){if(x.at<=n)cur=x;else if(!nx)nx=x});
  var first=a[0],last=a[a.length-1],h='';
  var title,lead;
  if(n<first.at){title='עוד <mark>'+dur(first.at-n)+'</mark> ויוצאים';lead='הכול מוכן: טיסה, שני מלונות וביטוח. נשארו כמה סגירות אחרונות.'}
  else if(n>last.at){title='המסע הושלם';lead='ארבעה ימים, שלושה אנשים, הר אחד. היומן נשאר כאן.'}
  else{var td=S.days[cur.di];title=esc(td.title);lead='יום '+esc(td.name)+', '+fmtDate(td.date)+'. '+(nx?'הצעד הבא בעוד '+dur(nx.at-n)+'.':'')}
  h+=sumBtns()+(isApp()?'':'<button class="getb" data-go="get">'+ic('dl')+'<span><b>להתקין את היומן בטלפון, ולשתף</b><small>פתוח לכל מי שיש לו את הקישור</small></span></button>')+hereCard();todayLeg().forEach(function(i){h+='<div class="kick" style="margin-top:14px">המסלול של היום</div>'+legCard(S.legs[i],i,false)});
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
  h+='<h2'+(urg.length?'':' style="margin-top:0"')+'>תחזית לגרינדלוולד, MeteoSwiss, נבדק ב-10.12</h2>'+wx()+
     '<h2>גישה מהירה</h2><div class="acts" style="margin-top:0">'+
     '<a class="btn" target="_blank" rel="noopener" href="https://jungfrau.ch/en-gb/live/slope-data/">'+ic('ext')+'רכבלים ומסלולים, חי</a>'+
     '<a class="btn" target="_blank" rel="noopener" href="https://www.sbb.ch/en">'+ic('train')+'רכבות SBB</a>'+
     '<button class="btn" data-go="docs">'+ic('docs')+'מסמכים</button><button class="btn" data-go="talk">'+ic('talk')+'מילון</button>'+
     '<a class="btn" href="tel:112">'+ic('warn')+'חירום 112</a></div>';
  h+='</div></div>';
  return h;
}
function wx(){var w=[['שישי','שלג כבד, כ-25 מ"מ. רוח חזקה בגובה','2° / -2°'],['שבת','יבש וקר','-2° / -6°'],['ראשון','שלג קל, כ-7 מ"מ','2° / -5°'],['שני','מעונן, משקעים קלים','2° / 0°']];
  return '<div class="wx">'+w.map(function(x){return '<div><b>'+x[0]+'</b><span class="tp">'+x[2]+'</span><small>'+x[1]+'</small></div>'}).join('')+'</div><p class="lead" style="font-size:12.5px;margin-top:6px">גרינדלוולד, מקור yr.no. <span class="k verify">לאמת</span> בבוקר כל יום ב-MeteoSwiss.</p>'}

function tools(list,i){return '<span class="ed-tools"><button data-op="up" data-list="'+list+'" data-i="'+i+'" title="למעלה">'+ic('up')+'</button><button data-op="down" data-list="'+list+'" data-i="'+i+'" title="למטה">'+ic('down')+'</button><button data-op="del" data-list="'+list+'" data-i="'+i+'" title="מחיקה">'+ic('trash')+'</button></span>'}
function addBtn(list,label){return '<button class="add" data-op="add" data-list="'+list+'">'+ic('plus')+label+'</button>'}

function vDays(){
  var ti=todayIx(); if(dayIx==null)dayIx=ti>=0?ti:0;
  var n=now(),a=flat(),cur=null;a.forEach(function(x){if(x.at<=n)cur=x});
  var d=S.days[dayIx],base='days.'+dayIx,h='<div class="days">';
  S.days.forEach(function(x,i){h+='<button class="dayb'+(i===ti?' today':'')+(x.date<chDate()?' pastd':'')+'" data-day="'+i+'" aria-current="'+(i===dayIx)+'"><b>'+esc(x.name)+' '+fmtDate(x.date)+'</b><small>'+esc(x.title)+'</small></button>'});
  var LEG='<div class="legend">'+Object.keys(TP).map(function(k){return '<span><i style="background:'+TP[k][1]+'"></i>'+TP[k][0]+'</span>'}).join('')+'</div>';
  h+='</div><div class="dayhead"><h1>'+E(base+'.title')+'</h1><span class="de ltr">'+E(base+'.de')+'</span></div><div class="acts">'+(stopsOf(dayIx).length?'<button class="btn" data-dmap="'+dayIx+'">'+ic('map')+'מפת היום עם תמונות</button>':'')+(dayRoute(d)?'<a class="btn" target="_blank" rel="noopener" href="'+dayRoute(d)+'">'+ic('nav')+'מסלול היום ב-Google Maps</a>':'')+'<button class="btn" data-act="ics">'+ic('days')+'כל הטיול ליומן</button></div>'+LEG+'<ol class="tl">';
  d.items.forEach(function(it,ii){var p=base+'.items.'+ii,pl=P[it.place],at=abs(d,it),isCur=cur&&cur.di===dayIx&&cur.ii===ii;
    h+='<li class="it'+(at<n&&!isCur?' past':'')+(isCur?' cur':'')+(it.done?' done':'')+'" style="--tp:'+TP[topic(it)][1]+'"><div class="tm">'+E(p+'.t')+(it.tz==='IL'?'<small>שעון ישראל</small>':'')+(isCur?'<small class="herenow">אתם כאן</small>':'')+'</div><div class="nd"></div><div class="bd">'+
      '<div class="hd"><h3>'+E(p+'.title')+'</h3><button class="k '+it.k+'" data-k="'+p+'" title="רמת הידע. בלחיצה במצב עריכה: שינוי">'+KN[it.k]+'</button>'+tools(base+'.items',ii)+'</div>'+
      (edit?'<div class="pl"><select class="sel" data-sel="'+p+'.tp">'+Object.keys(TP).map(function(k){return '<option value="'+k+'"'+(k===topic(it)?' selected':'')+'>'+TP[k][0]+'</option>'}).join('')+'</select> <select class="sel" data-sel="'+p+'.place">'+Object.keys(P).map(function(k){return '<option value="'+k+'"'+(k===it.place?' selected':'')+'>'+esc(P[k].he)+'</option>'}).join('')+'</select> <select class="sel" data-sel="'+p+'.tz"><option value="CH"'+(it.tz!=='IL'?' selected':'')+'>שעון שוויץ</option><option value="IL"'+(it.tz==='IL'?' selected':'')+'>שעון ישראל</option></select></div>'
        :(pl?'<div class="pl"><i class="tpd"></i>'+TP[topic(it)][0]+' · '+esc(pl.he)+' · <span class="ltr">'+esc(pl.de.split(',')[0])+'</span></div>':''))+
      '<p class="nt">'+E(p+'.note')+'</p>'+(pl&&(ii===0||d.items[ii-1].place!==it.place)?whatLine(it.place):'');
    var prevPl=null;if(ii>0)prevPl=d.items[ii-1].place;else if(dayIx>0){var pd=S.days[dayIx-1].items;prevPl=pd.length?pd[pd.length-1].place:null}
    if(it.alts&&it.alts.length||edit){h+='<div class="alts">';(it.alts||[]).forEach(function(al,ai){
      h+='<div style="display:flex;gap:4px;align-items:stretch"><button class="alt" data-alt="'+p+'" data-ai="'+ai+'" aria-pressed="'+((it.chosen||0)===ai)+'"><span class="ab">'+'אבגדהוזח'[ai]+'</span><span><b>'+E(p+'.alts.'+ai+'.title')+'</b><small>'+E(p+'.alts.'+ai+'.note')+'</small></span></button>'+(edit?'<span class="ed-tools" style="display:flex"><button data-op="del" data-list="'+p+'.alts" data-i="'+ai+'">'+ic('trash')+'</button></span>':'')+'</div>'});
      h+=(edit?'<button class="mini" data-op="add" data-list="'+p+'.alts">'+ic('plus')+'חלופה</button>':'')+'</div>'}
    h+='<div class="rowb"><button class="mini bordm" data-stage="'+dayIx+','+ii+'">'+ic('tips')+'כל המידע לשלב</button><button class="mini'+(it.done?' on':'')+'" data-done="'+p+'">'+ic('check')+(it.done?'בוצע':'סימון כבוצע')+'</button>'+
      (pl?'<a class="mini" target="_blank" rel="noopener" href="'+navUrl(it.place)+'">'+ic('nav')+'נווט</a><button class="mini" data-show="'+it.place+'">'+ic('show')+'הצג למקומי</button>':'')+
      (recsFor(it.place).length?'<button class="mini" data-recpl="'+it.place+'">'+ic('pay')+'המלצות כאן, '+recsFor(it.place).length+'</button>':'')+
      (storiesFor(it.place).length?'<button class="mini" data-story=""'+storiesFor(it.place)[0]+'">'+ic('tips')+'סיפור המקום</button>':'')+
      '<a class="mini" target="_blank" rel="noopener" href="'+calUrl(d,ii)+'">'+ic('days')+'ליומן גוגל</a>'+
      (pl&&pl.st&&prevPl&&P[prevPl]&&P[prevPl].st&&P[prevPl].st!==pl.st?'<button class="mini" data-way="'+prevPl+','+it.place+'">'+ic('train')+'איך מגיעים</button>':'')+'</div></div></li>'});
  h+='</ol>'+addBtn(base+'.items','שלב חדש ביום הזה');
  h+='<h2>היומן של היום</h2><p class="lead">רגע אחד ששווה לזכור, מה עבד, ומה לשנות מחר.</p><textarea class="jr" data-jr="'+base+'.journal" placeholder="כותבים כאן. נשמר לבד.">'+esc(d.journal||'')+'</textarea>';
  return h;
}

function stOpts(sel){return Object.keys(P).filter(function(k){return P[k].st}).map(function(k){return '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(P[k].he)+' · '+esc(P[k].st)+'</option>'}).join('')}
function hm(s){return s?new Intl.DateTimeFormat('he-IL',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Europe/Zurich'}).format(new Date(s)):''}
function legAt(l,s){var d=l.day.split('-'),t=(s.t||'00:00').split(':');return Date.UTC(+d[0],+d[1]-1,+d[2],+t[0],+t[1]||0)-OFF.CH*36e5}
function legPos(l){var n=now(),A=l.steps.map(function(s){return legAt(l,s)}),last=A[A.length-1],c=-1;A.forEach(function(a,j){if(a<=n)c=j});return {past:n>last+54e5,on:c>=0&&n<=last+54e5,cur:c}}
function legCard(l,i,open){var b='legs.'+i,ps=legPos(l);if(ps.on)open=true;return '<details class="leg'+(ps.past?' past':'')+(ps.on?' on':'')+'"'+(open?' open':'')+'><summary><span class="lgd">'+fmtDate(l.day)+'</span><b>'+esc(l.title)+'</b>'+(ps.past?'<i class="ltag">עבר</i>':ps.on?'<i class="ltag on">עכשיו</i>':'')+'</summary><p class="why">'+E(b+'.why')+'</p>'+(l.cost||l.save||l.opt?'<dl class="lcost">'+(l.cost?'<dt>מחיר</dt><dd>'+E(b+'.cost')+'</dd>':'')+(l.save?'<dt>הנחה</dt><dd>'+E(b+'.save')+'</dd>':'')+(l.opt?'<dt>חלופה</dt><dd>'+E(b+'.opt')+'</dd>':'')+'</dl>':'')+'<ol class="lsteps">'+l.steps.map(function(s,j){return '<li class="'+(ps.past||(ps.on&&j<ps.cur)?'past':ps.on&&j===ps.cur?'cur':'')+'"><span class="lt">'+E(b+'.steps.'+j+'.t')+(ps.on&&j===ps.cur?'<small class="herenow">אתם כאן</small>':'')+'</span><div><div class="sign" dir="ltr">'+E(b+'.steps.'+j+'.sign')+'</div><p>'+E(b+'.steps.'+j+'.what')+'</p></div></li>'}).join('')+'</ol>'+(l.alt?'<p class="lalt"><b>אם משהו משתבש</b> '+E(b+'.alt')+'</p>':'')+'<p class="lnote">הכיתוב בשחור הוא מה שמופיע על הלוח בתחנה. רציף יכול להשתנות: מסתכלים בלוח.</p></details>'}
function todayLeg(){var t=chDate(),L=S.legs||[],o=[];L.forEach(function(l,i){if(l.day===t)o.push(i)});return o}
function vLegs(){var L=S.legs||[],td=todayLeg();if(!L.length)return '';return '<div class="kick">המסלולים הקבועים</div><h1>כל נסיעה ידועה, <mark>צעד אחר צעד</mark></h1><p class="lead">ארבע הנסיעות שקבועות בטיול. בכל אחת: איפה עולים, איפה יורדים, מה כתוב על השלט, ולמה דווקא שם.</p>'+L.map(function(l,i){return legCard(l,i,td.indexOf(i)>=0)}).join('')+'<h2>איזו תחנה, ומתי</h2><div class="stns">'+(S.stations||[]).map(function(s,i){return '<div class="stn"><div class="sign" dir="ltr">'+esc(s.sign)+'</div><small>'+esc(s.he)+'</small><p>'+E('stations.'+i+'.use')+'</p></div>'}).join('')+'</div><h2>נסיעה אחרת: לוח זמנים חי</h2>'}
function vWay(){
  var h=vLegs()+'<p class="lead">רכבות, אוטובוסים ורכבלים מלוח הזמנים הרשמי של שוויץ. בוחרים מאיפה ולאן, ומקבלים את היציאות הקרובות עם רציף ומספר קו.</p>'+
    '<div class="wayf"><label><small>מאיפה</small><select class="sel big" data-wsel="from">'+stOpts(way.from)+'</select></label><button class="sq" data-act="swap" title="החלפת כיוון">'+ic('swap')+'</button><label><small>לאן</small><select class="sel big" data-wsel="to">'+stOpts(way.to)+'</select></label><button class="btn dark" data-act="wayGo">'+ic('train')+'יציאות קרובות</button></div>';
  if(way.busy)h+='<p class="lead">בודק בלוח הזמנים…</p>';
  else if(way.res==='err')h+='<p class="lead">לא התקבלה תשובה מלוח הזמנים. אפשר לפתוח את המסלול ב-Google Maps.</p>';
  else if(way.res){
    if(!way.res.length)h+='<p class="lead">לא נמצא חיבור בין שתי התחנות כרגע.</p>';
    h+='<div class="list">'+way.res.map(function(c){
      var secs=c.sections.map(function(s){if(!s.journey)return '<span class="leg walk">הליכה '+Math.round((s.walk&&s.walk.duration||0)/60)+' דק\'</span>';
        var j=s.journey,cat=j.category||'',kind=/^B|BUS|EV/.test(cat)?'אוטובוס':/GB|LB|PB|CC|FUN/.test(cat)?'רכבל':'רכבת';
        return '<span class="leg"><b>'+kind+' <span class="ltr">'+esc(cat+' '+(j.number||''))+'</span></b> '+hm(s.departure.departure)+' '+esc(s.departure.station.name)+(s.departure.platform?' · רציף <span class="ltr">'+esc(s.departure.platform)+'</span>':'')+' ← '+hm(s.arrival.arrival)+' '+esc(s.arrival.station.name)+'</span>'}).join('');
      var dm=c.duration.match(/(\d+)d(\d+):(\d+)/),mins=dm?(+dm[1]*1440+ +dm[2]*60+ +dm[3]):0;
      var late=c.from.delay?' <span class="k verify">איחור '+c.from.delay+' דק\'</span>':'';
      return '<div class="conn"><div class="ct"><b class="big">'+hm(c.from.departure)+'</b><span>←</span><b class="big">'+hm(c.to.arrival)+'</b><small>'+mins+' דקות · '+(c.transfers?c.transfers+' החלפות':'ישיר')+'</small>'+late+'</div><div class="legs">'+secs+'</div></div>'}).join('')+'</div>';
  }
  h+='<div class="acts"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=transit&origin='+encodeURIComponent(P[way.from].q)+'&destination='+encodeURIComponent(P[way.to].q)+'">'+ic('nav')+'המסלול ב-Google Maps</a><a class="btn" target="_blank" rel="noopener" href="https://www.sbb.ch/en">'+ic('ext')+'קניית כרטיס ב-SBB</a></div>'+
    '<div class="grp">קיצורים</div><div class="chips">'+[['west','ost','מערב למזרח'],['ost','gw','אינטרלקן לגרינדלוולד'],['lodge','term','מלון לטרמינל'],['term','mann','טרמינל למנליכן'],['gw','ost','גרינדלוולד לאינטרלקן'],['ost','hir','תחנה למלון הירשן'],['ost','luz','אינטרלקן ללוצרן'],['luz','zrh','לוצרן לשדה'],['ost','zrh','אינטרלקן לשדה']].map(function(x){return '<button class="chip" data-way="'+x[0]+','+x[1]+'">'+x[2]+'</button>'}).join('')+'</div>';
  return h;
}
function wayGo(){way.busy=true;way.res=null;render();
  var u='https://transport.opendata.ch/v1/connections?limit=5&from='+encodeURIComponent(P[way.from].st)+'&to='+encodeURIComponent(P[way.to].st);
  if(FAKE){var d=new Date(now()+36e5);u+='&date='+d.toISOString().slice(0,10)+'&time='+d.toISOString().slice(11,16)}
  fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){way.res=j.connections||[]}).catch(function(){way.res='err'}).then(function(){way.busy=false;if(view==='map')render()})}
function usedPlaces(di){var seen={},out=[];(di==null?S.days:[S.days[di]]).forEach(function(d){d.items.forEach(function(it){if(P[it.place]&&it.place!=='tlv'&&!seen[it.place]){seen[it.place]=1;out.push(it.place)}})});return out}
function vMap(){
  var h=vWay()+'<h2>המפה</h2><p class="lead">ציר אחד: ציריך, אינטרלקן, גרינדלוולד. שני בסיסי לינה במרחק 36 דקות רכבת.</p><div class="chips" style="margin-bottom:8px"><button class="chip" data-mapday="all" aria-pressed="'+(mapDay==null)+'">כל המסע</button>'+
    S.days.map(function(d,i){return '<button class="chip" data-mapday="'+i+'" aria-pressed="'+(mapDay===i)+'">'+esc(d.name)+' '+fmtDate(d.date)+'</button>'}).join('')+'</div><div class="chips" style="margin-bottom:8px">'+Object.keys(LAY).map(function(k){return '<button class="chip lay" data-lay="'+k+'" aria-pressed="'+!!mapLay[k]+'"><i style="background:'+LAY[k][1]+'"></i>'+LAY[k][0]+'</button>'}).join('')+Object.keys(ZOOMS).map(function(k){return '<button class="chip" data-mzoom="'+k+'" aria-pressed="'+(mapZoom===k)+'">'+ZOOMS[k][0]+'</button>'}).join('')+'</div>'+(function(){var m=mapState();return m.nx&&P[m.nx]?'<p class="mout">'+(m.out?'עכשיו: <b>'+esc(P.tlv.he)+'</b>, מחוץ למפה. ':'הטיול עוד לא התחיל. ')+'התחנה הבאה על המפה: <b>'+esc(P[m.nx].he)+'</b>, מסומנת "הבא".</p>':''})()+'<p style="margin:0 0 8px"><a class="lnk" href="places.kml" download="switzerland-places.kml">כל המקומות המומלצים כקובץ לגוגל מפות</a></p><div class="mleg"><span><i style="background:#7A1F2B"></i>אתם כאן</span><span><i style="background:#111"></i>לפניכם</span><span><i style="background:#C9C9C6"></i>עברנו</span><span>לחיצה על נקודה: מידע, תמונות וקישור לשלב</span></div><div id="map"></div><div class="legend"><span><i class="ln" style="border-color:#111"></i>רכבת, לפי המסילה</span><span><i class="ln" style="border-color:#5C7F4F;border-top-style:dotted"></i>הליכה</span><span><i class="ln" style="border-color:#7A1F2B;border-top-style:dashed"></i>רכבל</span><span><i class="ln" style="border-color:#5B8DB8;border-top-style:dashed"></i>סקי</span><span><i class="me" style="display:inline-block;vertical-align:middle"></i> אני</span></div><div class="acts"><button class="btn" data-act="mapme">'+ic('map')+'איפה אני על המפה</button></div>'+dayStops()+'<div class="places">';
  var MSL=mapState();
  usedPlaces(mapDay).concat(mapDay==null?['ks','eig','joch','first','bern','thun','west']:[]).filter(function(k,i,a){return a.indexOf(k)===i}).forEach(function(k,i){var pl=P[k],sleep=(k==='lodge'||k==='hir');
    var ms=MSL.pl[k]||{s:'off'};h+='<div class="place pl-'+ms.s+'"><span class="n'+(sleep?' sleep':'')+'">'+(i+1)+'</span><span><b>'+esc(pl.he)+(ms.s==='cur'?' <span class="herenow">אתם כאן</span>':ms.s==='past'?' <i class="ltag">עברנו</i>':'')+'</b>'+(ms.x?'<button class="mini" data-stage="'+ms.di+','+ms.ii+'">'+ic('tips')+'כל המידע</button>':'')+'<small class="ltr">'+esc(pl.de)+'</small>'+(pl.sw?'<small>במבטא המקומי: <span class="ltr">'+esc(pl.sw)+'</span></small>':'')+'</span><span class="pb"><a class="sq" target="_blank" rel="noopener" href="'+navUrl(k)+'" title="נווט">'+ic('nav')+'</a><button class="sq" data-show="'+k+'" title="הצג למקומי">'+ic('show')+'</button></span></div>'});
  return h+'</div><p class="lead" style="font-size:12.5px;margin-top:10px">הסימון על המפה מקורב. הניווט נפתח ב-Google Maps לפי שם המקום.</p>';
}
var mapDay=null,mapLay={fun:true,food:false,shop:false},mapZoom=null,mapFocus=null;
var LAY={fun:['בילוי','#3E7C7B'],food:['מסעדות וקפה','#B07A2A'],shop:['חנויות','#6B5B95']};
function layOf(r){return r.cat==='בילוי'?'fun':(/מסעד|קפה|בהר/.test(r.cat)?'food':'shop')}
var ZOOMS={gw:['גרינדלוולד',[46.6243,8.0375],15],il:['אינטרלקן',[46.6855,7.858],14],lk:['כל האזור',[46.665,7.88],11],luz:['לוצרן',[47.0525,8.3075],15],bern:['ברן',[46.9482,7.4495],15]};
function rPop(r,i){return '<div dir="rtl" style="font-family:Heebo,sans-serif;min-width:200px"><b>'+esc(r.name)+'</b><br><small>'+esc(r.cat)+' · '+esc(r.area)+'</small>'+ph(r.wiki)+'<br>'+esc(r.what||'')+(r.cost||r.price?'<br><b>מחיר:</b> '+esc(r.cost||r.price):'')+(r.open?'<br><b>שעות:</b> '+esc(r.open):'')+(r.how?'<br><b>איך מגיעים:</b> '+esc(r.how):'')+(r.when?'<br><b>מתי:</b> '+esc(r.when):'')+'<br><a target="_blank" rel="noopener" href="'+gUrl(r)+'">נווט לשם</a></div>'}
/* איפה אנחנו על המפה: לכל מקום, עבר, כאן, או לפנינו, והשלב שאליו הקישור מוביל. */
function mapState(){var a=flat(),n=now(),ci=-1,o={};a.forEach(function(x,j){if(x.at<=n)ci=j});
  a.forEach(function(x,j){var k=x.it.place,e=o[k]||(o[k]={s:'past',di:x.di,ii:x.ii,x:x});if(j===ci){e.s='cur';e.di=x.di;e.ii=x.ii;e.x=x}else if(j>ci&&e.s==='past'){e.s='next';e.di=x.di;e.ii=x.ii;e.x=x}else if(j<ci&&e.s==='past'){e.di=x.di;e.ii=x.ii;e.x=x}});
  var out=ci>=0&&a[ci].it.place==='tlv'?a[ci]:null,nx=null;if(out||ci<0)for(var j2=ci+1;j2<a.length;j2++)if(P[a[j2].it.place]&&a[j2].it.place!=='tlv'){nx=a[j2].it.place;break}
  return {pl:o,at:ci>=0?a[ci].at:0,out:out,nx:nx}}
function plPop(k,st){var pl=P[k],x=st.x,al=(S.album||[]).filter(function(e){return e.pl===k&&e.href}).slice(-3);
  var tag=st.s==='cur'?'<span class="herenow">אתם כאן</span>':st.s==='past'?'<i class="ltag">עברנו</i>':st.s==='next'?'<i class="ltag on">לפניכם</i>':'';
  return '<div dir="rtl" class="mpop"><b>'+esc(pl.he)+'</b> '+tag+'<br><span dir="ltr">'+esc(pl.de)+'</span>'+(pl.alt?' · '+pl.alt+' מ\'':'')+
    (x?'<p>'+esc(x.d.name)+' '+fmtDate(x.d.date)+', '+esc(x.it.t)+': <b>'+esc(x.it.title)+'</b></p>':'')+plPh(k)+
    (al.length?'<div class="mal">'+al.map(function(e){return '<a href="'+esc(e.href)+'" target="_blank" rel="noopener"><img src="'+esc(e.href)+'" alt=""></a>'}).join('')+'</div><small>התמונות שלנו מכאן. <a href="#album">לאלבום</a></small>':'')+
    '<div class="mbt">'+(x?'<a class="mb on" href="#st-'+st.di+'-'+st.ii+'">כל המידע לשלב</a>':'')+(recsFor(k).length?'<a class="mb" href="#rc-'+k+'">המלצות, '+recsFor(k).length+'</a>':'')+'<a class="mb" target="_blank" rel="noopener" href="'+navUrl(k)+'">נווט לשם</a></div></div>'}
function stopsOf(di){var d=S.days[di],o=[];if(!d)return o;d.items.forEach(function(it,ii){if(it.ll&&it.ll.length===2)o.push({it:it,ii:ii,di:di,at:abs(d,it),n:o.length+1})});var n=now(),ci=-1;o.forEach(function(s,j){if(s.at<=n)ci=j});o.forEach(function(s,j){s.s=j<ci?'past':j===ci?'cur':'next'});return o}
function stopNav(it){return 'https://www.google.com/maps/search/?api=1&query='+it.ll[0]+','+it.ll[1]}
function stopPh(it){return ph(it.wiki||(window.PHOTO||{})[it.place])}
function dayStops(){if(mapDay==null)return '';var a=stopsOf(mapDay);if(!a.length)return '';
  return '<h3 class="stph">תחנות היום, לפי הסדר</h3><p class="lead" style="font-size:13px">'+a.length+' תחנות. המספר כאן הוא המספר על המפה. מה שעבר מאפיר.</p><div class="stops">'+a.map(function(s){return '<div class="stop st-'+s.s+'" id="stop'+s.n+'"><div class="stopt"><span class="n">'+s.n+'</span><b>'+esc(s.it.t)+' · '+esc(s.it.title)+'</b>'+(s.s==='cur'?' <span class="herenow">אתם כאן</span>':s.s==='past'?' <i class="ltag">עברנו</i>':'')+'</div>'+stopPh(s.it)+(s.it.note?'<p>'+esc(s.it.note)+'</p>':'')+'<div class="mbt"><button class="mini bordm" data-stage="'+s.di+','+s.ii+'">כל המידע לשלב</button><button class="mini" data-stopz="'+s.n+'">הצג במפה</button><a class="mini" target="_blank" rel="noopener" href="'+stopNav(s.it)+'">נווט לשם</a></div></div>'}).join('')+'</div>'}
var stopMk={};
function drawMap(){
  var el=$('#map'); if(!el)return;
  function go(){
    var L=window.L; if(mapObj){mapObj.remove();mapObj=null}
    mapObj=L.map(el,{scrollWheelZoom:false});
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:17,attribution:'© OpenStreetMap'}).addTo(mapObj);
    var ks=usedPlaces(mapDay),ll=[],ahead=[];
    var seq=[];(mapDay==null?S.days:[S.days[mapDay]]).forEach(function(d){d.items.forEach(function(it){if(P[it.place]&&it.place!=='tlv')seq.push([P[it.place].lat,P[it.place].lng])})});
    if(mapDay==null)(window.ROUTES||[]).forEach(function(e){L.polyline(e.p,{color:'#8E8E8A',weight:2,opacity:.45}).addTo(mapObj)});
    var MS=mapState(),kq=[],kqa=[];(mapDay==null?S.days:[S.days[mapDay]]).forEach(function(d){d.items.forEach(function(it){if(P[it.place]&&it.place!=='tlv'&&kq[kq.length-1]!==it.place){kq.push(it.place);kqa.push(abs(d,it))}})});
    var PAST={color:'#C9C9C6',weight:3,opacity:.9};
    for(var qi=1;qi<kq.length;qi++){var gone=kqa[qi]<=MS.at,sg=routePath(kq[qi-1],kq[qi]);if(sg)sg.forEach(function(s){L.polyline(s.p,gone?PAST:RSTY[s.m]).addTo(mapObj)});else L.polyline([[P[kq[qi-1]].lat,P[kq[qi-1]].lng],[P[kq[qi]].lat,P[kq[qi]].lng]],gone?PAST:{color:'#8E8E8A',weight:2,dashArray:'4 6'}).addTo(mapObj)}
    var wsel=null;if(way.res&&way.res!=='err'){wsel=routePath(way.from,way.to);if(wsel)wsel.forEach(function(s){L.polyline(s.p,{color:'#7A1F2B',weight:9,opacity:.28}).addTo(mapObj)})}
    var extra=mapDay==null?['ks','eig','joch','first','bern','thun','west']:[];var SA=mapDay!=null?stopsOf(mapDay):[],hasSt=SA.length>0;stopMk={};
    ks.concat(extra).filter(function(k,i,a){return a.indexOf(k)===i}).forEach(function(k,i){var pl=P[k],sleep=(k==='lodge'||k==='hir');
      var st=MS.pl[k]||{s:'off'},isC=st.s==='cur',isN=MS.nx===k;
      var mk=L.marker([pl.lat,pl.lng],{zIndexOffset:isC?800:st.s==='past'?0:200,icon:L.divIcon({className:'',html:'<div class="pin'+(sleep?' sleep':'')+' p-'+st.s+(isN?' p-nx':'')+'">'+(isC?'כאן':isN?'הבא':(hasSt?'':(i+1)))+'</div>',iconSize:(isC||isN)?[40,40]:[24,24],iconAnchor:(isC||isN)?[20,20]:[12,12]})}).addTo(mapObj)
        .bindPopup(plPop(k,st),{maxWidth:280});
      if((isC||isN)&&mapFocus==null&&!mapZoom)setTimeout(function(){mk.openPopup()},400);
      if(st.s!=='past')ahead.push([pl.lat,pl.lng]);ll.push([pl.lat,pl.lng])});
    SA.forEach(function(s,j){var it=s.it,pv=SA[j-1];
      if(pv&&pv.it.place===it.place)L.polyline([pv.it.ll,it.ll],s.s==='next'?{color:'#7A1F2B',weight:3,dashArray:'2 7'}:PAST).addTo(mapObj);
      var big=s.s==='cur';stopMk[s.n]=L.marker(it.ll,{zIndexOffset:big?850:s.s==='past'?50:600,icon:L.divIcon({className:'',html:'<div class="pin stp st-'+s.s+'">'+s.n+'</div>',iconSize:big?[36,36]:[26,26],iconAnchor:big?[18,18]:[13,13]})}).addTo(mapObj)
        .bindPopup('<div dir="rtl" class="mpop"><b>'+s.n+'. '+esc(it.title)+'</b> '+(big?'<span class="herenow">אתם כאן</span>':'')+'<br>'+esc(it.t)+stopPh(it)+(it.note?'<p>'+esc(it.note)+'</p>':'')+'<div class="mbt"><a class="mb on" href="#st-'+s.di+'-'+s.ii+'">כל המידע לשלב</a><a class="mb" target="_blank" rel="noopener" href="'+stopNav(it)+'">נווט לשם</a></div></div>',{maxWidth:280});
      if(s.s!=='past')ahead.push(it.ll);ll.push(it.ll)});
    if(wsel){var wl=[];wsel.forEach(function(s){wl=wl.concat(s.p)});mapObj.fitBounds(wl,{padding:[40,40]})}else mapObj.fitBounds(ahead.length>1?ahead:ll,{padding:[30,30]});
    (S.recs||[]).forEach(function(r,i){var p=rLL(r),ly=layOf(r);if(!p||!(mapLay[ly]||mapFocus===i))return;if(!(r.lat&&r.lng))p=[p[0]+((i%5)-2)*.0004,p[1]+((i%3)-1)*.0006];var m=L.marker(p,{zIndexOffset:ly==='fun'?500:300,icon:L.divIcon({className:'',html:'<div class="rp" style="background:'+LAY[ly][1]+'"></div>',iconSize:[18,18],iconAnchor:[9,9]})}).addTo(mapObj).bindPopup(rPop(r,i),{maxWidth:270});if(mapFocus===i){mapObj.setView(p,15);m.openPopup()}});
    if(mapFocus==null&&mapZoom&&ZOOMS[mapZoom])mapObj.setView(ZOOMS[mapZoom][1],ZOOMS[mapZoom][2]);
    mapObj.on('popupopen',fillPh);
    meL=null;if(GEO){L.circle([GEO.lat,GEO.lng],{radius:Math.max(GEO.acc,30),color:'#1D6FE0',weight:1,fillOpacity:.12}).addTo(mapObj);meL=L.marker([GEO.lat,GEO.lng],{zIndexOffset:900,icon:L.divIcon({className:'',html:'<div class="me"></div>',iconSize:[18,18],iconAnchor:[9,9]})}).addTo(mapObj).bindPopup('<div dir="rtl">אני כאן: '+esc(hereName())+'</div>')}
  }
  if(window.L)return go();
  var c=document.createElement('link');c.rel='stylesheet';c.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(c);
  var s=document.createElement('script');s.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';s.onload=go;s.onerror=function(){el.innerHTML='<p style="padding:20px">המפה לא נטענה, אין חיבור. רשימת המקומות למטה עובדת גם בלי רשת.</p>'};document.head.appendChild(s);
}

function grouped(arr,f){var g={},o=[];arr.forEach(function(x,i){var k=x.grp||'';if(!g[k]){g[k]=[];o.push(k)}g[k].push(f(x,i))});return o.map(function(k){return '<div class="grp">'+esc(k)+'</div><div class="list c2">'+g[k].join('')+'</div>'}).join('')}
function vDocs(){
  var h='<div class="kick">מסמכים</div><h1>כל מסמך <mark>בלחיצה אחת</mark></h1><p class="lead">כרטיסים, פוליסות והזמנות. במצב עריכה אפשר להוסיף קישור לכל מסמך חדש.</p>';
  h+='<label for="upFile" class="drop'+(upBusy?' busy':'')+'">'+ic('up2')+'<b>'+(upBusy||'צילום או העלאה של מסמך')+'</b><small>קבלה נכנסת לבד לתשלומים. כרטיס או אישור הזמנה מסודרים בקבוצה שלהם. צילום של מקום מקבל הסבר: מה, איפה ומה כדאי לדעת.</small></label>';
  h+=grouped(S.docs,function(d,i){var isImg=/\.(jpg|jpeg|png|webp)$/i.test(d.href),p='docs.'+i;
    return '<div class="row doc"><a class="ic" target="_blank" rel="noopener" href="'+esc(d.href)+'">'+ic(isImg?'img':/^http/.test(d.href)?'ext':'docs')+'</a><span class="tx"><a target="_blank" rel="noopener" href="'+esc(d.href)+'" style="text-decoration:none"><b>'+(edit?'':esc(d.title))+'</b></a>'+(edit?'<b>'+E(p+'.title')+'</b>':'')+'<small>'+E(p+'.sub')+'</small>'+(d.info?'<small class="info">'+E(p+'.info')+' <span class="k verify">לאמת</span></small>':'')+(edit?'<small class="ltr">'+E(p+'.href')+'</small>':'')+'</span>'+tools('docs',i)+'</div>'});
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
  S.pay.forEach(function(p,i){var b='pay.'+i;h+='<div class="pay"><span><b>'+E(b+'.title')+'</b> <button class="st '+p.st+'" data-st="'+i+'" title="לחיצה מחליפה סטטוס">'+SN[p.st]+'</button></span><span class="am">'+CS[p.cur]+' '+E(b+'.amt')+'</span><small>'+E(b+'.note')+'</small><span style="display:flex;justify-content:flex-end;align-items:center;gap:6px"><small>'+(p.cur!=='ILS'&&+p.amt?money(ils(p)):'')+'</small>'+(p.href?'<a class="mini" target="_blank" rel="noopener" href="'+esc(p.href)+'">'+ic('img')+'הקבלה</a>':'')+tools('pay',i)+'</span></div>'});
  return h+'</div><p class="lead" style="font-size:12.5px;margin-top:10px">לחיצה על הסטטוס מחליפה בין הערכה, מתוכנן ושולם. במצב עריכה אפשר לתקן כל סכום ולמחוק שורות.</p>';
}
function vTalk(){
  var gs=['הכול'];S.phrases.forEach(function(p){if(gs.indexOf(p.grp)<0)gs.push(p.grp)});
  var h='<div class="kick">שיחה ומילון</div><h1>מדברים עברית, <mark>והמקומי שומע גרמנית</mark></h1><p class="lead">לוחצים על הקלטה, אומרים משפט, ולוחצים שוב. כל צד מדבר בשפה שלו, והתרגום מופיע ומושמע לצד השני. אפשר גם להקליד.</p>'+
    '<div class="talk"><button class="recb'+(rec?' on':'')+'" data-act="rec"'+(talkBusy?' disabled':'')+'>'+ic(rec?'stop':'mic')+'<span>'+(talkBusy?'מתרגם…':rec?'עצירה ותרגום':'הקלטה')+'</span></button><form class="tform" id="talkForm"><input name="q" placeholder="או מקלידים משפט, בעברית או בגרמנית" autocomplete="off"><button class="sq" type="submit" title="תרגום">'+ic('nav')+'</button></form></div>'+
    (talk.length?'<div class="dlg">'+talk.map(function(t,i){var mine=t.lang==='he';return '<div class="bub '+(mine?'me':'them')+'"><small>'+(mine?'אנחנו':'המקומי')+' · '+esc(t.original)+'</small><b class="'+(mine?'ltr':'')+'">'+esc(mine?t.de:t.he)+'</b>'+(mine&&t.say?'<i>'+esc(t.say)+'</i>':'')+'<span class="pb"><button class="sq" data-tsay="'+i+'">'+ic('speak')+'</button><button class="sq" data-tshow="'+i+'">'+ic('show')+'</button>'+(mine?'<button class="sq" data-tkeep="'+i+'" title="שמירה במילון">'+ic('plus')+'</button>':'')+'</span></div>'}).join('')+'</div>':'')+
    '<div class="acts"><a class="btn" target="_blank" rel="noopener" href="https://translate.google.com/?sl=iw&tl=de&op=translate">'+ic('ext')+'Google Translate</a><a class="btn" target="_blank" rel="noopener" href="https://lens.google.com/">'+ic('show')+'תרגום שלט במצלמה</a></div><h2>משפטים מוכנים</h2><p class="lead">העין מגדילה את המשפט למסך מלא. הרמקול משמיע אותו בגרמנית.</p><div class="chips">'+gs.map(function(g){return '<button class="chip" data-phg="'+g+'" aria-pressed="'+(g===phGrp)+'">'+g+'</button>'}).join('')+'</div><div class="list c2" style="margin-top:10px">';
  S.phrases.forEach(function(p,i){if(phGrp!=='הכול'&&p.grp!==phGrp)return;var b='phrases.'+i;
    h+='<div class="ph"><span class="de">'+E(b+'.de')+'</span><span class="pb"><button class="sq" data-speak="'+i+'" title="השמעה">'+ic('speak')+'</button><button class="sq" data-showp="'+i+'" title="הצג למקומי">'+ic('show')+'</button>'+tools('phrases',i)+'</span><span class="he">'+E(b+'.he')+'</span><span class="say">'+E(b+'.say')+'</span></div>'});
  h+='</div>'+addBtn('phrases','משפט חדש')+'<h2>מילים חשובות</h2><div class="signs">'+(S.words||[]).map(function(s){return '<button class="sign" data-say="'+esc(s.de)+'" style="text-align:right"><b>'+esc(s.de)+'</b><small>'+esc(s.he)+'</small></button>'}).join('')+'</div><h2>מה כתוב על השלט</h2><div class="signs">'+S.signs.map(function(s){return '<div class="sign"><b>'+esc(s.de)+'</b><small>'+esc(s.he)+'</small></div>'}).join('')+'</div>'+
    '<h2>שמות המקומות, כמו שהם על השלטים</h2><div class="signs">'+Object.keys(P).filter(function(k){return k!=='tlv'}).map(function(k){return '<button class="sign" data-show="'+k+'" style="text-align:right"><b>'+esc(P[k].de.split(',')[0])+'</b><small>'+esc(P[k].he)+(P[k].sw?' · '+esc(P[k].sw):'')+'</small></button>'}).join('')+'</div>'+
    '<p class="lead" style="font-size:12.5px;margin-top:10px">התעתיק העברי וההגייה המקומית הם קירוב, ולא נבדקו מול דובר. כמעט כולם מבינים אנגלית.</p>';
  return h;
}
/* ---------- ליווי חי: מיקום, מזג אוויר ---------- */
var GEO=null, HERE={pl:null,near:null,d:0,city:'',err:''}, WX=null, geoW=null, lastCity=null, lastWx=null, meL=null;
try{WX=JSON.parse(localStorage.getItem('interlaken-wx')||'null')}catch(e){}
function hav(a,b,c,d){var r=Math.PI/180,x=Math.sin((c-a)*r/2),y=Math.sin((d-b)*r/2),h=x*x+Math.cos(a*r)*Math.cos(c*r)*y*y;return 12742*Math.asin(Math.sqrt(h))}
function fmtD(km){return km<1?Math.round(km*100)*10+' מ\'':(km<10?km.toFixed(1):Math.round(km))+' ק"מ'}
function planKey(){var c=flat().filter(function(x){return x.at<=now()}).pop();return c?c.it.place:S.days[0].items[0].place}
function hereKey(){if(!GEO)return planKey();if(HERE.pl)return HERE.pl;return HERE.near&&HERE.d<6?HERE.near:null}
function hereName(){if(!GEO)return pname(planKey());return HERE.pl?pname(HERE.pl):(HERE.city||'מאתר מיקום…')}
var WMO={0:'בהיר',1:'בהיר ברובו',2:'מעונן חלקית',3:'מעונן',45:'ערפל',48:'ערפל קפוא',51:'טפטוף',53:'טפטוף',55:'טפטוף',56:'טפטוף קפוא',57:'טפטוף קפוא',61:'גשם קל',63:'גשם',65:'גשם חזק',66:'גשם קפוא',67:'גשם קפוא',71:'שלג קל',73:'שלג',75:'שלג כבד',77:'גרגרי שלג',80:'ממטרים',81:'ממטרים',82:'ממטרים חזקים',85:'ממטרי שלג',86:'ממטרי שלג כבדים',95:'סופת רעמים',96:'סופת רעמים',99:'סופת רעמים'};
function updBar(){var e=$('#wxT');if(e){e.textContent=WX?Math.round(WX.t)+'°':'–';$('#wxS').textContent=WX?(WMO[WX.code]||'עכשיו'):'טמפ\''}
  var s=$('#tSub');if(s)s.textContent='כאן: '+hereName()+(GEO?'':' · לפי התוכנית')}
function wxLoad(force){var c=GEO||P[planKey()];if(!c)return;
  if(!force&&lastWx&&Date.now()-lastWx.t<6e5&&hav(c.lat,c.lng,lastWx.lat,lastWx.lng)<2)return;
  lastWx={t:Date.now(),lat:c.lat,lng:c.lng};
  fetch('https://api.open-meteo.com/v1/forecast?latitude='+c.lat.toFixed(4)+'&longitude='+c.lng.toFixed(4)+'&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto').then(function(r){return r.json()}).then(function(j){
    var k=j.current;if(!k)return;WX={t:k.temperature_2m,feel:k.apparent_temperature,code:k.weather_code,wind:k.wind_speed_10m,ts:Date.now(),alt:j.elevation,gps:!!GEO};
    try{localStorage.setItem('interlaken-wx',JSON.stringify(WX))}catch(e){}updBar();softRender()}).catch(function(){})}
function softRender(){var ae=document.activeElement;if(view==='now'&&!(ae&&ae.matches&&ae.matches('[data-e],textarea,input'))&&!upBusy){var y=window.scrollY;render();window.scrollTo(0,y)}}
function onGeo(lat,lng,acc){var first=!GEO,old=HERE.pl+'|'+HERE.city;GEO={lat:lat,lng:lng,acc:acc||0,t:Date.now()};HERE.err='';
  var bk=null,bd=1e9;Object.keys(P).forEach(function(k){var d=hav(lat,lng,P[k].lat,P[k].lng);if(d<bd){bd=d;bk=k}});
  HERE.near=bk;HERE.d=bd;HERE.pl=bd<((bk==='zrh'||bk==='tlv')?3:(P[bk].alt>1500?1.2:0.7))?bk:null;
  if(!lastCity||hav(lat,lng,lastCity.lat,lastCity.lng)>0.7){lastCity={lat:lat,lng:lng};
    fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude='+lat+'&longitude='+lng+'&localityLanguage=he').then(function(r){return r.json()}).then(function(j){HERE.city=j.locality||j.city||j.principalSubdivision||'';updBar();softRender()}).catch(function(){})}
  wxLoad(first);updBar();if(meL&&mapObj){meL.setLatLng([lat,lng])}
  if(first||old!==HERE.pl+'|'+HERE.city)softRender()}
function startGeo(ask){var g=qs.get('geo');if(g){g=g.split(',');onGeo(+g[0],+g[1],15);return}
  if(!navigator.geolocation){HERE.err='המכשיר לא תומך במיקום';return}
  if(geoW!=null)navigator.geolocation.clearWatch(geoW);
  geoW=navigator.geolocation.watchPosition(function(p){onGeo(p.coords.latitude,p.coords.longitude,p.coords.accuracy)},function(e){HERE.err=e.code===1?'המיקום כבוי. מאשרים בהגדרות הדפדפן':'אין קליטת מיקום כרגע';if(ask)toast(HERE.err);softRender()},{enableHighAccuracy:true,maximumAge:30000,timeout:25000})}
function nearRecs(){var R=S.recs||[];if(!GEO)return recsFor(planKey()).slice(0,3).map(function(i){return [i,null]});
  return R.map(function(r,i){var p=rLL(r);return [i,p?hav(GEO.lat,GEO.lng,p[0],p[1]):99]}).filter(function(x){return x[1]<=3}).sort(function(x,y){return x[1]-y[1]}).slice(0,4)}
/* ---------- תמונות: נטענות מוויקיפדיה לפי שם הערך, ונשמרות במכשיר ---------- */
var PHC={},PHQ={};try{PHC=JSON.parse(localStorage.getItem('interlaken-ph')||'{}')}catch(e){}
(function(){var s=window.PHOTO_URL||{};for(var k in s)if(!PHC[k]||PHC[k]==='-')PHC[k]=s[k]})();
function phSrc(u,w){return u.replace(/\/\d+px-/,'/'+w+'px-')}
function ph(title,cls){if(!title||PHC[title]==='-')return '';var u=PHC[title],w=cls==='hero'?960:500;return '<figure class="ph '+(cls||'')+'" data-wiki="'+esc(title)+'">'+(u?'<img loading="lazy" src="'+esc(phSrc(u,w))+'" data-fb="'+esc(u)+'" alt="">':'')+'<figcaption><a target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/'+encodeURIComponent(title)+'">תמונה: ויקיפדיה</a></figcaption></figure>'}
function phPut(t){document.querySelectorAll('figure[data-wiki]').forEach(function(f){if(f.dataset.wiki!==t||f.querySelector('img'))return;var u=PHC[t];if(!u||u==='-'){f.remove();return}var im=document.createElement('img');im.loading='lazy';im.alt='';im.dataset.fb=u;im.src=phSrc(u,f.classList.contains('hero')?960:500);f.insertBefore(im,f.firstChild)})}
function fillPh(){document.querySelectorAll('figure[data-wiki]').forEach(function(f){var t=f.dataset.wiki;if(f.querySelector('img')||PHQ[t])return;if(PHC[t]){phPut(t);return}PHQ[t]=1;
  fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t)).then(function(r){if(r.status===404)return {};if(!r.ok)throw 0;return r.json()}).then(function(j){var s=j.thumbnail&&j.thumbnail.source;PHC[t]=s?s.split('?')[0]:'-';try{localStorage.setItem('interlaken-ph',JSON.stringify(PHC))}catch(e){}phPut(t)}).catch(function(){delete PHQ[t]})})}
document.addEventListener('error',function(ev){var im=ev.target;if(im&&im.tagName==='IMG'&&im.dataset&&im.dataset.fb){var fb=im.dataset.fb;delete im.dataset.fb;if(im.src!==fb)im.src=fb;else{var f=im.closest('figure');if(f)f.remove()}}},true);
function plPh(k,cls){return ph((window.PHOTO||{})[k],cls)}
function hereCard(){var k=hereKey(),pk=planKey(),nm=hereName(),n=nearRecs(),al=(S.album||[]).length;
  var sub=GEO?(HERE.pl?'<span class="ltr">'+esc(P[HERE.pl].de.split(',')[0])+'</span>':(HERE.near?fmtD(HERE.d)+' מ'+esc(pname(HERE.near)):'')):'<span class="ltr">'+esc(P[pk].de.split(',')[0])+'</span>';
  var h='<section class="herec"><div class="kick">איפה אני עכשיו <span class="k '+(GEO?'fact':'est')+'">'+(GEO?'מיקום חי'+(GEO.acc?' · דיוק '+fmtD(GEO.acc/1000):''):'לפי התוכנית')+'</span></div><h1>'+esc(nm)+'</h1><div class="hsub">'+sub+'</div>'+plPh(k||pk,'hero')+
    '<div class="hst"><span><small>שעה</small><b>'+clock('Europe/Zurich')+'</b></span><span><small>טמפרטורה</small><b>'+(WX?Math.round(WX.t)+'°':'–')+'</b></span><span><small>מרגיש</small><b>'+(WX?Math.round(WX.feel)+'°':'–')+'</b></span><span><small>'+(WX?esc(WMO[WX.code]||'מזג אוויר'):'מזג אוויר')+'</small><b>'+(WX?Math.round(WX.wind)+'<i> קמ"ש</i>':'–')+'</b></span></div>';
  if(!GEO)h+='<p class="hnote">'+(HERE.err?esc(HERE.err)+'. ':'')+'בלי מיקום חי, מוצג המקום שבו אתם אמורים להיות לפי השעה.</p>';
  else if(pk&&HERE.pl!==pk&&P[pk]){var dd=hav(GEO.lat,GEO.lng,P[pk].lat,P[pk].lng);if(dd>0.4)h+='<p class="hnote">לפי התוכנית, עכשיו: <b>'+esc(pname(pk))+'</b>, '+fmtD(dd)+' מכאן. <a target="_blank" rel="noopener" href="'+navUrl(pk)+'">ניווט לשם</a></p>'}
  h+='<div class="acts"><label for="snapFile" class="btn bord">'+ic('album')+(upBusy||'צילום לאלבום')+'</label><button class="btn" data-go="album">'+ic('img')+'האלבום'+(al?', '+al:'')+'</button><button class="btn" data-go="map">'+ic('map')+'אני על המפה</button><button class="btn" data-act="geo">'+ic('now')+(GEO?'רענון':'הפעלת מיקום')+'</button></div>';
  if(k)h+=whatLine(k);
  if(n.length)h+='<div class="kick" style="margin-top:14px">מומלץ בקרבת מקום</div><div class="recl">'+n.map(function(x){var r=S.recs[x[0]];return '<a target="_blank" rel="noopener" href="'+gUrl(r)+'"><b class="ltr-auto">'+esc(r.name)+(x[1]!=null?' <i>'+fmtD(x[1])+'</i>':'')+'</b><small>'+esc(r.cat)+' · '+esc(r.what)+'</small>'+(r.open?'<small>'+esc(r.open)+'</small>':'')+'</a>'}).join('')+'</div>'+(k&&recsFor(k).length?'<button class="mini" data-recpl="'+k+'">'+ic('pay')+'כל ההמלצות כאן</button>':'');
  var st=storiesFor(k||pk);if(st.length){var si=st[Math.floor(now()/18e5)%st.length],sg=S.guide[si];h+='<div class="kick" style="margin-top:14px">מה כדאי לדעת</div><h3 class="hst3">'+esc(sg.title)+'</h3><p class="hp">'+esc(sg.note)+'</p><div class="rowb"><button class="mini" data-play="'+si+'">'+ic('speak')+'השמעה</button><button class="mini" data-story="'+si+'">'+ic('tips')+'עוד סיפורים</button></div>'}
  return h+'</section>'}
/* ---------- אלבום המסע ---------- */
var SNAP=[],snapNew=0;
var FAM=['ענת','נתן','עילאי'];
function whoBar(){return '<div class="who"><b>'+(ME?'מצלם ויוצר מהטלפון הזה: '+esc(ME):'מי מחזיק את הטלפון הזה?')+'</b>'+FAM.map(function(n){return '<button data-me="'+n+'" aria-pressed="'+(ME===n)+'">'+n+'</button>'}).join('')+'<small>כולם יוצרים יחד: כל אחד מצלם, כותב רגע, מסמן ועורך מהטלפון שלו, והכול מופיע אצל כולם תוך פחות מדקה.</small></div>'}
function planNow(){var c=flat().filter(function(x){return x.at<=now()}).pop();return c?c.it.title:''}
function albMeta(){var k=hereKey()||'',st=storiesFor(k),e={ts:now(),date:chDate(),t:clock(k==='tlv'?'Asia/Jerusalem':'Europe/Zurich'),pl:k,where:hereName(),cap:'',note:'',plan:planNow()};if(ME)e.by=ME;
  if(st.length)e.sg=S.guide[st[Math.floor(now()/18e5)%st.length]].title;
  if(GEO){e.lat=+GEO.lat.toFixed(5);e.lng=+GEO.lng.toFixed(5)}if(WX){e.temp=Math.round(WX.t);e.wx=WMO[WX.code]||''}return e}
function snapStage(p,st,bad){p.stage=st;p.bad=!!bad;if(view==='album')render()}
function snapUp(p){snapStage(p,'מעלה את התמונה…');
  var name='album/'+Date.now()+'-'+Math.random().toString(36).slice(2,7)+'.jpg';
  return fetch(STORE+BUCKET+'/'+name,{method:'POST',headers:hdr({'Content-Type':'image/jpeg'}),body:p.blob}).then(function(r){if(!r.ok)throw 0;
    var e=p.e;e.href=STORE+'public/'+BUCKET+'/'+name;if(!S.album)S.album=[];S.album.push(e);changed();snapNew=e.ts;
    SNAP.splice(SNAP.indexOf(p),1);view='album';history.replaceState(null,'','#album');render();
    var c=document.getElementById('ph'+e.ts);if(c)c.scrollIntoView({block:'center'});
    toast('התמונה נשמרה באלבום: '+e.t+', '+(e.where||'')+(e.sg?'. צורף סיפור המקום':''),'album');
    if(p.blob.size<4.8e6)b64(p.blob).then(function(d){return ai({action:'scan',mime:'image/jpeg',data:d})}).then(function(o){if(!e.cap&&o.title){e.cap=o.title;if(!e.note)e.note=o.place_info||o.summary||'';e.auto=true;changed();toast('נכתב כיתוב לתמונה: '+e.cap,'album');if(view==='album'){var y=window.scrollY;render();window.scrollTo(0,y)}}}).catch(function(){toast('הכיתוב האוטומטי לא נכתב. אפשר לכתוב בעריכה','album')})
  }).catch(function(){snapStage(p,'ההעלאה נכשלה. התמונה שמורה כאן עד שתנסו שוב.',true);toast('ההעלאה נכשלה. באלבום יש כפתור לנסות שוב','album')})}
function snapFiles(files){var list=[].slice.call(files);if(!list.length)return;
  view='album';history.replaceState(null,'','#album');window.scrollTo(0,0);
  list.forEach(function(f){var p={url:URL.createObjectURL(f),stage:'מכין את התמונה…',e:albMeta()};SNAP.push(p);
    shrink(f).then(function(blob){p.blob=blob;return snapUp(p)}).catch(function(){snapStage(p,'לא הצלחתי לקרוא את התמונה',true)})});
  render();toast(list.length===1?'התמונה התקבלה, שומר באלבום…':list.length+' תמונות התקבלו, שומר…','album')}
function albStory(e){var st=storiesFor(e.pl);if(!st.length)return '';var si=st[0];if(e.sg)st.forEach(function(i){if(S.guide[i].title===e.sg)si=i});var g=S.guide[si];
  return '<div class="pstory"><small>סיפור המקום</small><b>'+esc(g.title)+'</b><p>'+esc(g.note)+'</p><button class="mini" data-play="'+si+'">'+ic('speak')+'השמעה</button></div>'}
function vAlbum(){var A=S.album||[],byDay={},order=[];A.forEach(function(e,i){if(!byDay[e.date]){byDay[e.date]=[];order.push(e.date)}byDay[e.date].push(i)});order.sort();
  var h='<div class="kick">אלבום מסע</div><h1>היומן של <mark>עילאי</mark>, לפני הצבא</h1><p class="lead">אלבום אחד לשלושתנו. כל תמונה נשמרת עם מי שצילם, השעה, המקום והטמפרטורה, ומקבלת כיתוב אוטומטי שאפשר לערוך. בסוף הטיול מדפיסים או שומרים כקובץ, וזה אלבום.</p>'+whoBar()+
    '<div class="acts"><label for="snapFile" class="btn bord">'+ic('album')+(upBusy||'צילום')+'</label><label for="snapPick" class="btn">'+ic('img')+'מהגלריה</label><button class="btn" data-act="moment">'+ic('edit')+'רגע בכתב</button>'+(A.length?'<button class="btn" data-act="print">'+ic('dl')+'הדפסה או PDF</button>':'')+'</div>';
  h+=SNAP.map(function(p,j){return '<article class="ph-card pend'+(p.bad?' bad':'')+'"><img src="'+p.url+'" alt=""><div class="pc"><div class="pm">'+esc(p.e.t)+' · '+esc(p.e.where||'')+'</div><h3>'+esc(p.stage)+'</h3>'+(p.bad&&p.blob?'<button class="btn bord" data-snapre="'+j+'">'+ic('up2')+'לנסות שוב</button>':'')+'</div></article>'}).join('');
  if(!A.length)return h+(SNAP.length?'':'<p class="lead" style="margin-top:20px">האלבום עדיין ריק. התמונה הראשונה: היציאה מהבית.</p>');
  order.forEach(function(dt){var day=S.days.filter(function(d){return d.date===dt})[0];
    h+='<h2>'+(day?esc(day.name)+' '+fmtDate(dt)+' · '+esc(day.title):fmtDate(dt))+'</h2><div class="alb">'+byDay[dt].map(function(i){var e=A[i],b='album.'+i;
      return '<article class="ph-card'+(e.ts===snapNew?' new':'')+'" id="ph'+e.ts+'">'+(e.ts===snapNew?'<div class="newtag">נוסף עכשיו</div>':'')+(e.href?'<a href="'+esc(e.href)+'" target="_blank"><img loading="lazy" src="'+esc(e.href)+'" alt=""></a>':'')+'<div class="pc"><div class="pm">'+(e.by?'<span class="pby">'+esc(e.by)+'</span> · ':'')+esc(e.t)+' · '+esc(e.where||pname(e.pl))+(e.temp!=null?' · '+e.temp+'°'+(e.wx?' '+esc(e.wx):''):'')+'</div><h3>'+(edit||e.cap?E(b+'.cap'):'<span class="mut">בלי כיתוב. לחצו על עריכה כדי לכתוב</span>')+'</h3>'+(edit||e.note?'<p>'+E(b+'.note')+'</p>':'')+(e.plan?'<p class="pplan"><small>הרגע בתוכנית</small> '+esc(e.plan)+'</p>':'')+albStory(e)+tools('album',i)+'</div></article>'}).join('')+'</div>'});
  return h}
/* ---------- מסלולים אמיתיים ---------- */
var RSTY={rail:{color:'#111',weight:4,opacity:.9},walk:{color:'#5C7F4F',weight:4,opacity:.95,dashArray:'1 8',lineCap:'round'},cable:{color:'#7A1F2B',weight:3,opacity:.95,dashArray:'10 6'},ski:{color:'#5B8DB8',weight:3,opacity:.95,dashArray:'4 6'}};
function routePath(a,b){var R=window.ROUTES||[],W={rail:1,cable:1.5,ski:2,walk:6},dist={},prev={},done={},q=[a];dist[a]=0;
  while(q.length){q.sort(function(x,y){return dist[x]-dist[y]});var u=q.shift();if(done[u])continue;done[u]=1;if(u===b)break;
    R.forEach(function(e){var v=e.a===u?e.b:(e.b===u?e.a:null);if(!v||done[v])return;var nd=dist[u]+Math.max(e.km,.2)*W[e.m]*((e.a==='ost'&&e.b==='luz')?2:1);if(dist[v]==null||nd<dist[v]){dist[v]=nd;prev[v]={u:u,e:e};q.push(v)}})}
  if(a===b||!prev[b])return null;var out=[],c=b;while(c!==a){var s=prev[c];out.unshift({m:s.e.m,km:s.e.km,p:s.e.a===s.u?s.e.p:s.e.p.slice().reverse()});c=s.u}return out}
/* ---------- הקראה בקול טבעי ---------- */
var TTS='https://ktqmwpbzcnzkhjskqisy.supabase.co/functions/v1/interlaken-tts', SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
var au=null, auI=-1, auSt='', auQ=[], auRate=1.2;
function storyText(i){var g=S.guide[i];return g.title+'. '+g.note}
function auBar(){var b=document.getElementById('playbar');if(!b){b=document.createElement('div');b.id='playbar';b.className='playbar';document.body.appendChild(b)}
  if(auI<0||!S.guide[auI]){b.hidden=true;return}
  b.hidden=false;b.innerHTML='<button class="sq" data-act="auStop" title="עצירה">'+ic('stop')+'</button><span class="pt"><small>'+(auSt==='load'?'מכין את ההקראה…':'מושמע'+(auQ.length?' · עוד '+auQ.length+' בתור':''))+'</small><b>'+esc(S.guide[auI].title)+'</b></span>'+(auQ.length?'<button class="sq" data-act="auNext" title="הבא">'+ic('nav')+'</button>':'')+'<button class="sq rate" data-act="auRate" title="מהירות">×'+auRate+'</button>'}
function auMark(){document.querySelectorAll('[data-play]').forEach(function(b){var on=+b.dataset.play===auI;b.classList.toggle('on',on);b.innerHTML=ic(on?'stop':'speak')+(b.classList.contains('mini')?(on?'עצירה':'השמעה'):'')});auBar()}
function auStop(){auQ=[];auI=-1;auSt='';if(au){au.pause();au.removeAttribute('src')}try{speechSynthesis.cancel()}catch(e){}auMark()}
function auNext(){if(auQ.length)auPlay(auQ.shift(),true);else auStop()}
function auPlay(i,keepQ){
  if(!keepQ){if(auI===i){auStop();return}auQ=[]}
  if(!au){au=new Audio();au.preload='auto';au.addEventListener('ended',function(){if(au.src.indexOf('data:')===0)return;auNext()});au.addEventListener('error',function(){})}
  try{speechSynthesis.cancel()}catch(e){}
  au.pause();if(!keepQ){au.src=SIL;var pr=au.play();if(pr&&pr.catch)pr.catch(function(){})}
  auI=i;auSt='load';auMark();var my=i,text=storyText(i);
  fetch(TTS,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:text})}).then(function(r){return r.json()}).then(function(j){
    if(auI!==my)return;if(!j.url)throw 0;
    au.src=j.url;au.defaultPlaybackRate=auRate;au.playbackRate=auRate;auSt='play';auMark();
    var p=au.play();au.playbackRate=auRate;if(p&&p.catch)p.catch(function(){toast('לחצו שוב על ההשמעה');auStop()})
  }).catch(function(){if(auI!==my)return;
    try{var u=new SpeechSynthesisUtterance(text),v=speechSynthesis.getVoices().find(function(x){return /^he|^iw/.test(x.lang)});if(!v)throw 0;u.voice=v;u.lang=v.lang;u.rate=auRate;u.onend=function(){if(auI===my)auNext()};auSt='play';auMark();speechSynthesis.speak(u);toast('הקול הטבעי לא זמין כרגע. מושמע בקול של הטלפון')}
    catch(e){toast('ההקראה לא זמינה כרגע');auStop()}})}
function storiesFor(pl){var o=[];(S.guide||[]).forEach(function(g,i){if(g.pl===pl)o.push(i)});return o}
function gCard(g,i){var b='guide.'+i,pl=g.pl&&P[g.pl];return '<article class="story"><div class="sh"><h3>'+E(b+'.title')+'</h3><button class="k '+g.k+'" data-k="'+b+'">'+KN[g.k]+'</button><button class="sq play" data-play="'+i+'" title="השמעה">'+ic('speak')+'</button>'+tools('guide',i)+'</div>'+(pl?'<div class="pl">'+esc(pl.he)+'</div>':'')+'<p>'+E(b+'.note')+'</p></article>'}
function vRecs(){
  var R=S.recs||[],areas=['הכול'],cats=[];R.forEach(function(r){if(areas.indexOf(r.area)<0)areas.push(r.area);if(cats.indexOf(r.cat)<0)cats.push(r.cat)});
  var h='<p class="lead">בילויים, מסעדות, קפה, חנויות וציוד, לפי נושא. בכל כרטיס: מחיר, שעות, איך מגיעים ומתי כדאי, וכפתור שמראה את המקום על המפה. הרשימה נבדקה ב-11.12 מול אתרי תיירות רשמיים, והשעות מופיעות בכל המלצה. מה שלא אומת מסומן במפורש. שעות משתנות: הכפתור \"פתוח עכשיו?\" מראה את המצב העדכני.</p><div class="chips">'+areas.map(function(x){return '<button class="chip" data-rarea="'+esc(x)+'" aria-pressed="'+(x===rArea)+'">'+esc(x)+'</button>'}).join('')+'</div>';
  cats.forEach(function(c){var l=R.map(function(r,i){return [r,i]}).filter(function(x){return x[0].cat===c&&(rArea==='הכול'||x[0].area===rArea)});if(!l.length)return;
    h+='<h2>'+esc(c)+'</h2><div class="stories">'+l.map(function(x){return rCard(x[0],x[1])}).join('')+'</div>'});
  h+=addBtn('recs','המלצה חדשה')+'<h2>האתרים במסלול: מה עושים שם, ולאיזו רמה</h2><div class="stories">'+Object.keys(PI).map(function(k){return '<article class="story"><div class="sh"><h3>'+esc(P[k].he)+'</h3>'+lvTag(PI[k].lvl)+'</div><div class="pl ltr">'+esc(P[k].de)+'</div>'+plPh(k)+'<p>'+esc(PI[k].what)+'</p></article>'}).join('')+'</div>';
  return h;
}
function vGuide(){
  var G=S.guide||[],grps=[];G.forEach(function(g){if(grps.indexOf(g.grp)<0)grps.push(g.grp)});
  var cur=flat().filter(function(x){return x.at<=now()}).pop(),here=cur?cur.it.place:null;
  if(!gSel)gSel=grps[0];
  var h='<div class="kick">המדריך המקומי</div><h1>מה שמדריך טוב <mark>היה מספר לכם בדרך</mark></h1><p class="lead">סיפורים, המלצות על מסעדות וחנויות, וטיפים. כל פריט מסומן: עובדה, אגדה, או לאמת. הכול ניתן לעריכה, ואפשר להוסיף סיפורים משלכם.</p>'+
    '<div class="seg">'+[['stories','סיפורים'],['recs','המלצות'],['tips','טיפים ומידע']].map(function(m){return '<button data-gmode="'+m[0]+'" aria-pressed="'+(gMode===m[0])+'">'+m[1]+'</button>'}).join('')+'</div>';
  if(gMode==='recs')return h+vRecs();
  if(gMode==='tips')return h+vTips();
  h+='<input class="gq" type="search" placeholder="חיפוש: שם, מקום או מילה" value="'+esc(gQ)+'" data-gq>'+
    '<div class="chips">'+grps.map(function(g){return '<button class="chip" data-gsel="'+esc(g)+'" aria-pressed="'+(!gQ&&g===gSel)+'">'+esc(g)+'</button>'}).join('')+'</div>';
  if(gQ){var q=gQ.toLowerCase(),hit=G.map(function(g,i){return [g,i]}).filter(function(x){return (x[0].title+' '+x[0].note+' '+x[0].grp).toLowerCase().indexOf(q)>=0});
    return h+'<p class="lead">'+hit.length+' תוצאות</p><div class="stories">'+hit.map(function(x){return gCard(x[0],x[1])}).join('')+'</div>'}
  var list=G.map(function(g,i){return [g,i]}).filter(function(x){return x[0].grp===gSel});
  list.sort(function(x,y){return (y[0].pl===here)-(x[0].pl===here)});
  return h+'<div class="acts"><button class="btn bord" data-playall="'+list.map(function(x){return x[1]}).join(',')+'">'+ic('speak')+'השמעת כל הנושא, '+list.length+' סיפורים</button></div><div class="stories">'+list.map(function(x){return gCard(x[0],x[1])}).join('')+'</div>'+addBtn('guide','סיפור חדש');
}
function vTips(){
  var h='<div class="kick">מידע חשוב, טיפים, הנחות ורעיונות</div><h1>ההר בשבת, <mark>העיר בשני</mark></h1><p class="lead">מזג האוויר והשעות הקצרות קובעים את הסדר. כל טיפ מסומן: עובדה, הערכה, או לאמת בשטח.</p>';
  h+=grouped(S.tips,function(t,i){var b='tips.'+i;return '<div class="tip"><div style="display:flex;gap:8px;align-items:flex-start"><h3 style="flex:1">'+E(b+'.title')+'</h3><span class="k '+t.k+'">'+KN[t.k]+'</span>'+tools('tips',i)+'</div><p>'+E(b+'.note')+'</p></div>'})+addBtn('tips','טיפ חדש');
  h+='<h2>סרטון המדריך</h2><video class="vid" controls preload="none" poster="img/video-poster.jpg" src="docs/guide-video.mp4"></video><h2>המדריך בתמונות</h2><div class="gal">'+[1,2,3,4,5,6,7,8,9,10].map(function(n){var f='img/guide-'+String(n).padStart(2,'0')+'.jpg';return '<a href="'+f+'" target="_blank"><img loading="lazy" src="'+f+'" alt="עמוד '+n+' במדריך"></a>'}).join('')+'</div><h2>השראה מהמדריכים</h2><p class="lead">שתי אינפוגרפיקות שנוצרו בבינה מלאכותית. <span class="k verify">לאמת</span> הן השראה, לא מקור: שוק חג המולד ופארק הקרח נפתחים רק ב-18.12, אחרי שנחזור.</p><div class="imgs"><figure><a href="img/infographic-he.jpg" target="_blank"><img loading="lazy" src="img/infographic-he.jpg" alt="אינפוגרפיקה בעברית על פעילויות חורף באינטרלקן"></a><figcaption>מדריך פעילויות חורף, בעברית</figcaption></figure><figure><a href="img/infographic-de.jpg" target="_blank"><img loading="lazy" src="img/infographic-de.jpg" alt="אינפוגרפיקה בגרמנית על חורף באינטרלקן"></a><figcaption>Wintermagie in Interlaken, בגרמנית</figcaption></figure></div>';
  return h;
}

function vCover(){var c=S.cover||window.TRIP_DEFAULT.cover,fl='';
  for(var i=0;i<46;i++){var x=(i*137)%1000,dl=(i*0.37)%9,du=7+(i%7),r=1+(i%3)*.6;fl+='<circle class="fl" cx="'+x+'" cy="-10" r="'+r+'" style="animation-delay:-'+dl+'s;animation-duration:'+du+'s"/>'}
  return '<section class="cover"><svg class="art" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9E9E7"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect width="1000" height="560" fill="url(#sky)"/>'+
    '<circle class="sun" cx="760" cy="150" r="46" fill="none" stroke="#7A1F2B" stroke-width="1"/>'+
    '<path class="m3" d="M0 420 L120 330 L210 380 L330 250 L420 340 L520 210 L600 300 L690 180 L790 320 L880 260 L1000 380 L1000 560 L0 560Z" fill="#E9E9E7"/>'+
    '<path class="m2" d="M0 470 L150 360 L260 430 L380 300 L470 390 L560 150 L620 240 L660 200 L760 380 L860 330 L1000 440 L1000 560 L0 560Z" fill="#C9C9C6"/>'+
    '<path d="M560 150 L590 195 L575 200 L600 230 L620 240 L660 200" fill="none" stroke="#fff" stroke-width="3"/>'+
    '<path class="m1" d="M0 520 L200 430 L340 490 L520 400 L700 480 L860 420 L1000 500 L1000 560 L0 560Z" fill="#4A4A47"/>'+
    '<path class="trail" d="M120 548 C 300 500, 420 520, 560 470 S 820 430, 940 470" fill="none" stroke="#7A1F2B" stroke-width="1.6" stroke-dasharray="2 9" stroke-linecap="round"/>'+
    '<g fill="#fff" opacity=".9">'+fl+'</g></svg>'+
    '<div class="cv"><div class="kick">יומן מסע · 11 עד 14.12.2026</div><h1 class="ct1">'+esc(S.title)+'</h1><p class="who">ענת, נתן ועילאי</p>'+
    '<blockquote class="haiku">'+c.haiku.map(function(l,i){return '<span>'+E('cover.haiku.'+i)+'</span>'}).join('')+'</blockquote>'+
    '<p class="vis"><b>החזון</b> '+E('cover.vision')+'</p><p class="vis"><b>המטרה</b> '+E('cover.goal')+'</p>'+
    '<div class="acts"><button class="btn bord" data-go="now">'+ic('now')+'פתיחה</button><button class="btn" data-act="share">'+ic('share')+'שיתוף</button><button class="btn" data-go="days">'+ic('days')+'המסלול</button><button class="btn" data-go="album">'+ic('album')+'האלבום</button></div>'+
    '<video class="vid" controls preload="none" poster="img/video-poster.jpg" src="docs/guide-video.mp4"></video><p class="cap">סרטון המדריך, דקה וחמש שניות. נוצר בבינה מלאכותית, להשראה בלבד.</p></div></section>';
}
/* ---------- בינה: תרגום וקריאת מסמכים ---------- */
function ai(body){return fetch(AI,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok||j.error)throw new Error(j.error||'הבקשה נכשלה');return j})})}
function b64(blob){return new Promise(function(res,rej){var f=new FileReader();f.onload=function(){res(String(f.result).split(',')[1])};f.onerror=rej;f.readAsDataURL(blob)})}
function sayLang(text,lang){try{var u=new SpeechSynthesisUtterance(text),vs=speechSynthesis.getVoices(),v=lang==='he'?vs.find(function(x){return /^he|^iw/.test(x.lang)}):(vs.find(function(x){return x.lang==='de-CH'})||vs.find(function(x){return /^de/.test(x.lang)}));if(v)u.voice=v;u.lang=v?v.lang:(lang==='he'?'he-IL':'de-DE');u.rate=.88;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function talkDone(p){talkBusy=true;render();p.then(function(t){talk.unshift(t);sayLang(t.lang==='he'?t.de:t.he,t.lang==='he'?'de':'he')}).catch(function(e){toast(e.message||'התרגום נכשל')}).then(function(){talkBusy=false;if(view==='talk')render()})}
function recToggle(){
  if(rec){rec.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder)return toast('ההקלטה לא נתמכת בדפדפן הזה. אפשר להקליד');
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){var chunks=[],mr=new MediaRecorder(stream);rec=mr;
    mr.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
    mr.onstop=function(){stream.getTracks().forEach(function(t){t.stop()});rec=null;var blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});
      if(blob.size<1500){render();return toast('ההקלטה קצרה מדי')}
      talkDone(b64(blob).then(function(d){return ai({action:'talk',mime:blob.type,data:d})}))};
    mr.start();render();setTimeout(function(){if(rec===mr)mr.stop()},25000);
  }).catch(function(){toast('אין גישה למיקרופון. מאשרים בהגדרות הדפדפן, או מקלידים')})}
function shrink(file){return new Promise(function(res){if(!/^image\//.test(file.type))return res(file);var img=new Image(),u=URL.createObjectURL(file);
  img.onload=function(){var m=1600,s=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){res(b||file)},'image/jpeg',.82)};
  img.onerror=function(){res(file)};img.src=u})}
function upOne(file){
  return shrink(file).then(function(blob){var isPdf=blob.type==='application/pdf',ext=isPdf?'pdf':'jpg',name=Date.now()+'-'+Math.random().toString(36).slice(2,7)+'.'+ext,mime=isPdf?'application/pdf':'image/jpeg';
    if(blob.size>14e6)throw new Error('הקובץ גדול מדי, עד 14 מגה');
    upBusy='מעלה…';render();
    return fetch(STORE+BUCKET+'/'+name,{method:'POST',headers:hdr({'Content-Type':mime}),body:blob}).then(function(r){if(!r.ok)throw new Error('ההעלאה נכשלה');
      var href=STORE+'public/'+BUCKET+'/'+name;upBusy='קורא את המסמך…';render();
      var read=blob.size<4.8e6?b64(blob).then(function(d){return ai({action:'scan',mime:mime,data:d})}):Promise.reject(new Error('big'));
      return read.catch(function(){return {kind:'other',title:file.name||'מסמך',summary:'הועלה בלי קריאה אוטומטית. אפשר לערוך את הכותרת.',category:'אחר',amount:0}}).then(function(o){
        var GR={receipt:'קבלות',ticket:'כרטיסים',booking:'הזמנות',place:'מקומות',other:'נוספו בדרך'},when=fmtDate(chDate())+', '+clock('Europe/Zurich');
        var doc={title:o.title,sub:o.summary,href:href,grp:GR[o.kind]||'נוספו בדרך'};if(o.place_info)doc.info=o.place_info;S.docs.unshift(doc);
        var msg='נשמר בקבוצה: '+doc.grp;
        if(o.kind==='receipt'&&o.amount>0){var cur=o.currency==='EUR'?'CHF':o.currency;S.pay.push({title:o.title+(o.place_name?', '+o.place_name:''),amt:o.amount,cur:cur,st:'paid',note:'מקבלה שצולמה ב-'+when+(o.currency==='EUR'?'. הסכום באירו, לתקן מטבע':''),href:href});msg='הקבלה נרשמה בתשלומים: '+o.amount+' '+o.currency}
        changed();return msg})})})}
function upFiles(files){var list=[].slice.call(files),i=0,last='';
  (function next(){if(i>=list.length){upBusy='';render();if(last)toast(last);return}
    upOne(list[i++]).then(function(m){last=m}).catch(function(e){last=e.message||'ההעלאה נכשלה'}).then(next)})()}
/* ---------- ציור ---------- */
/* ---------- כל הידע לשלב אחד ---------- */
var stageSel=null;
function stageCur(){var a=flat(),n=now(),c=null;a.forEach(function(x){if(x.at<=n)c=x});return c||a[0]}
function vStage(){var a=flat(),n=now(),x=null;if(stageSel)a.forEach(function(y){if(y.di===stageSel[0]&&y.ii===stageSel[1])x=y});var sc=stageCur(),ci=-1;a.forEach(function(y,j){if(y.di===sc.di&&y.ii===sc.ii)ci=j});if(!x)x=a[ci];
  var ix=a.indexOf(x),nx=a[ix+1]||null,pv=a[ix-1]||null,it=x.it,d=x.d,pl=P[it.place],k=it.place,tp=topic(it),cur=ix===ci,p='days.'+x.di+'.items.'+x.ii;
  var state=cur?'<span class="herenow">אתם כאן</span>':(x.at<n?'<i class="ltag">עבר</i>':'<i class="ltag on">בעוד '+dur(x.at-n)+'</i>');
  var h='<div class="kick">כל המידע לשלב · '+esc(d.name)+' '+fmtDate(d.date)+'</div><h1>'+esc(it.t)+' · '+esc(it.title)+'</h1><p class="lead">'+state+' '+(pl?esc(pl.he)+' · <span dir="ltr">'+esc(pl.de)+'</span>'+(pl.alt?' · '+pl.alt+' מ\'':''):'')+' · '+KN[it.k]+(it.tz==='IL'?' · שעון ישראל':'')+'</p>';
  h+='<div class="stnav">'+(pv?'<button class="btn" data-stage="'+pv.di+','+pv.ii+'">'+ic('up')+'השלב הקודם</button>':'')+(cur?'':'<button class="btn bord" data-stage="cur">'+ic('now')+'לשלב של עכשיו</button>')+(nx?'<button class="btn" data-stage="'+nx.di+','+nx.ii+'">'+ic('down')+'השלב הבא</button>':'')+'</div>';
  function sec(t,body){return body?'<section class="stg-s"><h2>'+t+'</h2>'+body+'</section>':''}
  h+=sec('מה עושים עכשיו',(it.note?'<p class="hp">'+esc(it.note)+'</p>':'')+'<div class="rowb"><button class="mini'+(it.done?' on':'')+'" data-done="'+p+'">'+ic('check')+(it.done?'בוצע':'סימון כבוצע')+'</button>'+(pl?'<a class="mini" target="_blank" rel="noopener" href="'+navUrl(k)+'">'+ic('nav')+'נווט לשם</a><button class="mini" data-show="'+k+'">'+ic('show')+'הצג למקומי</button>':'')+'<a class="mini" target="_blank" rel="noopener" href="'+calUrl(d,x.ii)+'">'+ic('days')+'ליומן גוגל</a><label for="snapFile" class="mini">'+ic('album')+'צילום לאלבום</label></div>');
  if(it.alts&&it.alts.length)h+=sec('חלופות לשלב הזה',it.alts.map(function(al,ai){return '<div class="sumC"><b>'+'אבגדהוזח'[ai]+'. '+esc(al.title)+((it.chosen||0)===ai?' · נבחרה':'')+'</b><p>'+esc(al.note||'')+'</p></div>'}).join(''));
  if(nx)h+=sec('מה הבא','<div class="sumC"><b>'+esc(nx.it.t)+(nx.it.tz==='IL'?' שעון ישראל':'')+' · '+esc(nx.it.title)+'</b><p>'+(nx.at>n?'בעוד '+dur(nx.at-n)+'. ':'')+esc(nx.it.note||'')+'</p></div>');
  var end=nx?nx.at:x.at+36e5,L=[];(S.legs||[]).forEach(function(l,i){if(l.day!==d.date)return;var f=legAt(l,l.steps[0]),z=legAt(l,l.steps[l.steps.length-1]);if(f<end&&z>=x.at-6e5)L.push(i)});
  if(!L.length&&(tp==='move'||tp==='flight'))(S.legs||[]).forEach(function(l,i){if(l.day===d.date)L.push(i)});
  h+=sec('הדרך, צעד אחר צעד',L.map(function(i){return legCard(S.legs[i],i,true)}).join(''));
  if(pl){var stn=(S.stations||[]).filter(function(s){return pl.st&&(pl.st.indexOf(s.sign)===0||s.sign.indexOf(pl.st)===0)});
    h+=sec('המקום',plPh(k,'hero')+whatLine(k)+stn.map(function(s){return '<div class="sumC"><b dir="ltr">'+esc(s.sign)+'</b><p>'+esc(s.use)+'</p></div>'}).join('')+(WX&&cur?'<p class="hp">מזג האוויר עכשיו: <b>'+Math.round(WX.t)+'°</b> '+esc(WMO[WX.code]||'')+'</p>':''))}
  var R=recsFor(k);h+=sec('מה יש כאן, עם מחירים',R.slice(0,6).map(function(i){var r=S.recs[i];return '<div class="sumC"><b class="ltr-auto">'+esc(r.name)+'</b> <small>'+esc(r.cat)+'</small><p>'+esc(r.what||'')+'</p>'+(r.cost||r.price?'<p><small>מחיר</small> '+esc(r.cost||r.price)+'</p>':'')+(r.open?'<p><small>שעות</small> '+esc(r.open)+'</p>':'')+(r.how?'<p><small>איך מגיעים</small> '+esc(r.how)+'</p>':'')+'<a class="mini" target="_blank" rel="noopener" href="'+gUrl(r)+'">'+ic('nav')+'במפה</a></div>'}).join('')+(R.length>6?'<button class="mini" data-recpl="'+k+'">'+ic('pay')+'כל '+R.length+' ההמלצות כאן</button>':''));
  h+=sec('סיפורי המקום',storiesFor(k).map(function(si){var g=S.guide[si];return '<div class="pstory"><small>'+KN[g.k]+'</small><b>'+esc(g.title)+'</b><p>'+esc(g.note)+'</p><button class="mini" data-play="'+si+'">'+ic('speak')+'השמעה</button></div>'}).join(''));
  var dg={flight:'טיסה',stay:'לינה',ski:'ביטוח'}[tp]||(/^(tlv|zrh)$/.test(k)?'טיסה':/^(lodge|hir)$/.test(k)?'לינה':'');
  if(dg)h+=sec('המסמכים לשלב הזה','<ol class="sumL">'+(S.docs||[]).filter(function(q){return q.grp===dg}).map(function(q){return '<li><b>'+esc(q.grp)+'</b><span>'+(q.href?'<a target="_blank" rel="noopener" href="'+esc(q.href)+'">'+esc(q.title)+'</a>':esc(q.title))+(q.sub?'<br><small>'+esc(q.sub)+'</small>':'')+'</span></li>'}).join('')+'</ol>');
  var pg={move:'דרך',flight:'דרך',ski:'סקי',food:'אוכל',stay:'מלון'}[tp]||'בסיס',PH=[];(S.phrases||[]).forEach(function(q,i){if(q.grp===pg)PH.push(i)});
  h+=sec('מה אומרים כאן, בגרמנית','<ol class="sumL">'+PH.slice(0,6).map(function(i){var q=S.phrases[i];return '<li><b dir="ltr" style="flex-basis:46%">'+esc(q.de)+'</b><span>'+esc(q.he)+(q.say?'<br><small>'+esc(q.say)+'</small>':'')+' <button class="mini" data-showp="'+i+'">'+ic('show')+'הצג</button></span></li>'}).join('')+'</ol>'+((tp==='move'||tp==='flight')?'<p class="hp"><b>על השלטים:</b> '+(S.signs||[]).slice(0,10).map(function(q){return '<span dir="ltr">'+esc(q.de)+'</span> '+esc(q.he)}).join(' · ')+'</p>':''));
  var TI=(S.tips||[]).filter(function(q){return q.grp==='מידע חשוב'||q.grp==='בטיחות'&&(tp==='ski'||tp==='walk')||q.grp==='חוסכים'&&(tp==='move'||tp==='food')});
  h+=sec('חשוב לדעת עכשיו',TI.slice(0,4).map(function(q){return '<div class="sumC"><b>'+esc(q.title)+'</b><p>'+esc(q.note)+'</p></div>'}).join(''));
  var U=(S.tasks||[]).filter(function(q){return !q.done&&q.urg===1});
  h+=sec('משימות דחופות שעוד פתוחות',U.length?'<ol class="sumL">'+U.map(function(q){return '<li><b>דחוף</b><span>'+esc(q.title)+'<br><small>'+esc(q.note||'')+'</small></span></li>'}).join('')+'</ol>':'');
  return h+'<div class="acts"><button class="btn bord" data-day="'+x.di+'">'+ic('days')+'כל היום</button><button class="btn" data-go="now">'+ic('now')+'חזרה לעכשיו</button></div>'}
/* ---------- שיתוף והתקנה ---------- */
var INST=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();INST=e;if(view==='get')render()});window.addEventListener('appinstalled',function(){INST=null;toast('היומן הותקן בטלפון')});
function isApp(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
function appUrl(){return location.origin+location.pathname}
function vGet(){var ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua),inapp=/FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)/.test(ua),u=appUrl(),msg='יומן המסע שלנו לשוויץ. פותחים את הקישור בדפדפן, ואפשר להתקין על מסך הבית: '+u;
  var h='<div class="kick">שיתוף והתקנה</div><h1>היומן <mark>פתוח לכל מי שיש לו את הקישור</mark></h1><p class="lead">בלי סיסמה ובלי הרשמה. מי שפותח את הקישור רואה את אותו יומן, ויכול לעשות בו הכול: לצלם לאלבום, לכתוב רגע, לסמן שלב כבוצע, לערוך ולהוסיף. כל שינוי מופיע אצל כולם תוך פחות מדקה.</p>'+whoBar();
  h+='<div class="sumC"><b>הקישור</b><p dir="ltr" class="lnk">'+esc(u)+'</p></div><div class="acts"><a class="btn bord" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(msg)+'">'+ic('share')+'שליחה בוואטסאפ</a><button class="btn" data-act="share">'+ic('share')+'שיתוף אחר</button><button class="btn" data-act="copy">'+ic('docs')+'העתקת הקישור</button></div>';
  h+='<h2>התקנה על מסך הבית</h2>';
  if(isApp())h+='<p class="hp"><b>במכשיר הזה היומן כבר מותקן.</b></p>';
  else if(inapp)h+='<div class="sumC"><b>קודם פותחים בדפדפן</b><p>הקישור נפתח עכשיו בתוך וואטסאפ או אפליקציה אחרת, ומשם אי אפשר להתקין. לוחצים על שלוש הנקודות למעלה, ובוחרים "פתיחה בדפדפן".</p></div>';
  else if(INST)h+='<div class="acts"><button class="btn bord" data-act="install">'+ic('dl')+'התקנה במכשיר הזה</button></div>';
  h+='<div class="sumC"><b>באייפון</b><p>1. פותחים את הקישור ב-Safari, לא בכרום ולא בתוך וואטסאפ.</p><p>2. לוחצים על כפתור השיתוף, הריבוע עם החץ למעלה.</p><p>3. בוחרים "הוספה למסך הבית", ואז "הוספה".</p></div>';
  h+='<div class="sumC"><b>באנדרואיד</b><p>1. פותחים את הקישור ב-Chrome.</p><p>2. לוחצים על שלוש הנקודות למעלה.</p><p>3. בוחרים "הוספה למסך הבית" או "התקנת האפליקציה".</p></div>';
  h+='<div class="sumC"><b>אחרי ההתקנה</b><p>פותחים פעם אחת כשיש אינטרנט, ובתפריט לוחצים "שמירה לקריאה בלי רשת". מאז היומן נפתח גם במטוס.</p></div>';
  h+='<h2>סריקה ממסך למסך</h2><p class="hp">מכוונים את המצלמה של הטלפון השני אל הקוד.</p><img class="qr" alt="קוד לסריקה" src="https://api.qrserver.com/v1/create-qr-code/?size=440x440&margin=10&data='+encodeURIComponent(u)+'" onerror="this.remove()">';
  return h+'<div class="acts"><button class="btn" data-go="now">'+ic('now')+'חזרה לעכשיו</button></div>'}
var sumK='day',SUMS=[['day','היום','now'],['way','הדרך','map'],['pay','כסף','pay'],['tasks','משימות','tasks'],['docs','מסמכים','docs'],['album','אלבום','album']];
function sumBtns(){return '<div class="kick">סיכום בלחיצה</div><div class="sums">'+SUMS.map(function(x){return '<button data-sum="'+x[0]+'"'+(view==='sum'&&sumK===x[0]?' aria-current="true"':'')+'>'+ic(x[2])+'<b>'+x[1]+'</b><small>'+esc(sumLine(x[0]))+'</small></button>'}).join('')+'</div>'}
function dayIxNow(){var t=chDate(),ix=0;S.days.forEach(function(d,i){if(d.date<=t)ix=i});return ix}
function payTot(){var R=S.rates||{},paid=0,plan=0,miss=0;(S.pay||[]).forEach(function(p){var v=(+p.amt||0)*(p.cur==='ILS'?1:(R[p.cur]||1));if(!+p.amt)miss++;else if(p.st==='paid')paid+=v;else plan+=v});return {paid:paid,plan:plan,miss:miss}}
function sumLine(k){
  if(k==='day'){var d=S.days[dayIxNow()];return d.name+' '+fmtDate(d.date)}
  if(k==='way'){var tl=todayLeg();return tl.length===1?'מסלול אחד היום':tl.length?tl.length+' מסלולים היום':(S.legs||[]).length+' מסלולים'}
  if(k==='pay'){var pt=payTot();return money(pt.paid+pt.plan)}
  if(k==='tasks'){var o=(S.tasks||[]).filter(function(x){return !x.done}).length;return o?o+' פתוחות':'הכול סגור'}
  if(k==='docs')return (S.docs||[]).length+' מסמכים';
  return (S.album||[]).length+' רגעים'}
function vSum(){var k=sumK,h=sumBtns(),full={day:'days',way:'map',pay:'pay',tasks:'tasks',docs:'docs',album:'album'}[k],ttl='';
  if(k==='day'){var d=S.days[dayIxNow()],n=now(),a=flat().filter(function(x){return x.d===d});ttl='היום: '+esc(d.title);
    h+='<h1>'+ttl+'</h1><p class="lead">'+esc(d.name)+' '+fmtDate(d.date)+'. '+a.length+' שלבים. מה שעבר מסומן באפור.</p><ol class="sumL">'+a.map(function(x){return '<li'+(x.at<=n?' class="past"':'')+'><b>'+esc(x.it.t)+'</b><span>'+esc(x.it.title)+'</span></li>'}).join('')+'</ol>';
    todayLeg().forEach(function(i){var l=S.legs[i];h+='<div class="sumC"><b>'+esc(l.title)+'</b>'+(l.cost?'<p><small>מחיר</small> '+esc(l.cost)+'</p>':'')+(l.save?'<p><small>הנחה</small> '+esc(l.save)+'</p>':'')+'</div>'})}
  if(k==='way'){ttl='הדרך: כל הנסיעות הקבועות';h+='<h1>'+ttl+'</h1><p class="lead">לכל נסיעה: מתי יוצאים, מתי מגיעים, וכמה זה עולה. הצעדים המלאים בלשונית דרך.</p>';
    (S.legs||[]).forEach(function(l){var f=l.steps[0],z=l.steps[l.steps.length-1];h+='<div class="sumC"><b>'+fmtDate(l.day)+' · '+esc(l.title)+'</b><p><small>יוצאים</small> '+esc(f.t)+' <span dir="ltr">'+esc(f.sign)+'</span></p><p><small>מגיעים</small> '+esc(z.t)+' <span dir="ltr">'+esc(z.sign)+'</span></p>'+(l.cost?'<p><small>מחיר</small> '+esc(l.cost)+'</p>':'')+'</div>'});
    h+='<h2>באיזו תחנה</h2>'+(S.stations||[]).map(function(x){return '<div class="sumC"><b dir="ltr">'+esc(x.sign)+'</b><p>'+esc(x.use)+'</p></div>'}).join('')}
  if(k==='pay'){var pt=payTot();ttl='כסף: כמה זה עולה';h+='<h1>'+ttl+'</h1><p class="lead">שולם: <b>'+money(pt.paid)+'</b>. מתוכנן: <b>'+money(pt.plan)+'</b>.'+(pt.miss?' '+pt.miss+' שורות עדיין בלי סכום.':'')+' ההמרה לפי השער שבלשונית תשלומים.</p><h2>כרטיסים, יום אחר יום</h2>';
    (S.legs||[]).forEach(function(l){if(l.cost)h+='<div class="sumC"><b>'+fmtDate(l.day)+' · '+esc(l.title)+'</b><p><small>מחיר</small> '+esc(l.cost)+'</p>'+(l.save?'<p><small>הנחה</small> '+esc(l.save)+'</p>':'')+(l.opt?'<p><small>חלופה</small> '+esc(l.opt)+'</p>':'')+'</div>'});
    h+='<h2>תשלומים</h2><ol class="sumL">'+(S.pay||[]).map(function(p){return '<li><b>'+(+p.amt?esc(String(p.amt))+' '+esc(p.cur):'חסר')+'</b><span>'+esc(p.title)+' · '+(p.st==='paid'?'שולם':p.st==='plan'?'מתוכנן':'הערכה')+'</span></li>'}).join('')+'</ol>'}
  if(k==='tasks'){var T=S.tasks||[],o=T.filter(function(x){return !x.done});ttl='משימות: מה נשאר לסגור';h+='<h1>'+ttl+'</h1><p class="lead">'+o.length+' פתוחות מתוך '+T.length+'. הדחופות ראשונות.</p><ol class="sumL">'+o.sort(function(a,b){return (b.urg||0)-(a.urg||0)}).map(function(x){return '<li><b>'+(x.urg?'דחוף':'פתוח')+'</b><span>'+esc(x.title)+'</span></li>'}).join('')+'</ol>'}
  if(k==='docs'){ttl='מסמכים: הכול במקום אחד';h+='<h1>'+ttl+'</h1><p class="lead">לחיצה פותחת את המסמך. זמין גם בלי אינטרנט אחרי שמירה.</p><ol class="sumL">'+(S.docs||[]).map(function(x){return '<li><b>'+esc(x.grp||'')+'</b><span>'+(x.href?'<a target="_blank" rel="noopener" href="'+esc(x.href)+'">'+esc(x.title)+'</a>':esc(x.title))+'</span></li>'}).join('')+'</ol>'}
  if(k==='album'){var A=S.album||[],ph=A.filter(function(e){return e.href}).length;ttl='אלבום: מה כבר תיעדנו';h+='<h1>'+ttl+'</h1><p class="lead">'+A.length+' רגעים, מהם '+ph+' תמונות. האחרונים למעלה.</p><ol class="sumL">'+A.slice(-8).reverse().map(function(e){return '<li><b>'+fmtDate(e.date)+' '+esc(e.t)+'</b><span>'+esc(e.cap||'בלי כיתוב')+' · '+esc(e.where||'')+'</span></li>'}).join('')+'</ol>'}
  return h+'<div class="acts"><button class="btn bord" data-go="'+full+'">'+ic(full==='days'?'days':full)+'לכל הפרטים</button><button class="btn" data-go="now">'+ic('now')+'חזרה לעכשיו</button></div>'}
var VIEWS={stage:vStage,get:vGet,sum:vSum,album:vAlbum,cover:vCover,now:vNow,days:vDays,map:vMap,docs:vDocs,tasks:vTasks,pay:vPay,talk:vTalk,tips:vGuide};
function render(){render0();fillPh();if(typeof didBar==="function")didBar()}
function render0(){
  if(!VIEWS[view])view='now';
  $('#tTitle').textContent=S.title;if(!S.album)S.album=[];updBar();
  var open=S.tasks.filter(function(t){return !t.done&&t.urg===1}).length;
  $('#tabs').innerHTML=TABS.map(function(t){return '<button data-go="'+t[0]+'" aria-current="'+(t[0]===view)+'">'+ic(t[0])+'<span>'+t[1]+'</span>'+(t[0]==='tasks'&&open?'<i class="badge">'+open+'</i>':'')+'</button>'}).join('');
  ['cover','words','guide','recs','legs','stations'].forEach(function(k){if(!S[k]&&window.TRIP_DEFAULT[k])S[k]=JSON.parse(JSON.stringify(window.TRIP_DEFAULT[k]))});document.body.classList.toggle('oncover',view==='cover');$('#main').innerHTML='<div class="editbar">מצב עריכה: כל טקסט מסומן ניתן לשינוי. החיצים מזיזים, הפח מוחק. הכול נשמר לבד.</div>'+VIEWS[view]();
  document.body.classList.toggle('edit',edit);$('#editBtn').setAttribute('aria-pressed',edit);
  if(view==='map')drawMap();
  var cur=$('.tabs [aria-current=true]');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest',inline:'center'});
  auMark();
}
function tick(){didBar();wxLoad();$('#ckCH').textContent=clock('Europe/Zurich');$('#ckIL').textContent=clock('Asia/Jerusalem')}
var DIDK='interlaken-did',DID=[],didOpen=false;try{DID=JSON.parse(localStorage.getItem(DIDK)||'[]')}catch(e){}
function did(t,go){DID.unshift({t:t,at:new Intl.DateTimeFormat('he-IL',{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()),go:go||''});DID=DID.slice(0,30);try{localStorage.setItem(DIDK,JSON.stringify(DID))}catch(e){}didBar()}
function didBar(){var b=$('#did');if(!b){b=document.createElement('div');b.id='did';b.className='did';$('#main').parentNode.insertBefore(b,$('#main'))}
  b.hidden=false;var L=didOpen?DID.slice(0,10):DID.slice(0,1);
  b.innerHTML=posLine()+(!DID.length?'':'<div class="did-h"><small>מה נעשה</small><button data-act="didtog">'+(didOpen?'סגירה':'הכול, '+DID.length)+'</button></div>'+L.map(function(x){return '<div class="did-r"><b>'+esc(x.at)+'</b><span>'+esc(x.t)+'</span>'+(x.go?'<button data-go="'+esc(x.go)+'">לצפייה</button>':'')+'</div>'}).join(''))}
function posLine(){if(!S||!S.days)return '';var a=flat(),n=now(),ci=-1;a.forEach(function(x,j){if(x.at<=n)ci=j});
  var cur=ci>=0?a[ci]:null,nx=a[ci+1]||null,d=cur?cur.d:a[0].d,inDay=a.filter(function(x){return x.d===d}),k=cur?inDay.indexOf(cur)+1:0;
  var h='<div class="pos" data-day="'+S.days.indexOf(d)+'"><b>'+esc(d.name)+' '+fmtDate(d.date)+'</b><span>'+esc(hereName())+'</span>';
  if(!cur)h+='<span>לפני היציאה</span>';else if(!nx)h+='<span>המסע הושלם</span>';else h+='<span class="stg">שלב '+k+' מתוך '+inDay.length+': <b>'+esc(cur.it.title)+'</b></span>';
  h+='<span class="posgo">כל המידע לשלב</span>';if(nx)h+='<span class="nxt">הבא '+esc(nx.it.t)+(nx.it.tz==='IL'?' שעון ישראל':'')+': '+esc(nx.it.title)+'</span>';return h+'</div>'}
function toast(t,go){did(t,go);var e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){e.hidden=true},2600)}
function showBig(big,sm,rtl){var e=$('#show');e.innerHTML='<button class="sq x" data-close>'+ic('x')+'</button><div class="big"'+(rtl?' style="direction:rtl"':'')+'>'+esc(big)+'</div><div class="sm">'+esc(sm)+'</div><div class="acts"><button class="btn dark" data-say="'+esc(big)+'">'+ic('speak')+'השמעה</button></div><div class="hint">מראים את המסך לנהג, לקופאי או לעובר אורח</div>';e.hidden=false}
function speak(t){try{var u=new SpeechSynthesisUtterance(t),vs=speechSynthesis.getVoices(),v=vs.find(function(x){return x.lang==='de-CH'})||vs.find(function(x){return /^de/.test(x.lang)});if(v)u.voice=v;u.lang=v?v.lang:'de-DE';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast('ההשמעה לא נתמכת במכשיר הזה')}}
var TPL={items:function(){return {t:'12:00',tz:'CH',place:'gw',title:'שלב חדש',note:'',k:'est'}},alts:function(){return {title:'חלופה חדשה',note:''}},tasks:function(){return {title:'משימה חדשה',note:'',urg:2,done:false}},pack:function(){return {title:'פריט חדש',done:false}},
  docs:function(){return {title:'מסמך חדש',sub:'',href:'https://',grp:'נוספו בדרך'}},links:function(){return {title:'אתר חדש',href:'https://',grp:'נוספו בדרך'}},pay:function(){return {title:'הוצאה',amt:0,cur:'CHF',st:'paid',note:''}},
  phrases:function(){return {grp:'בסיס',de:'',he:'',say:''}},tips:function(){return {grp:'רעיונות',title:'טיפ חדש',note:'',k:'est'}},recs:function(){return {cat:'מסעדות',area:rArea==='הכול'?'גרינדלוולד':rArea,name:'שם המקום',what:'',why:'',price:''}},guide:function(){return {grp:gSel,title:'סיפור חדש',note:'',k:'verify'}}};

/* ---------- אירועים ---------- */
document.addEventListener('click',function(ev){
  var t=ev.target.closest('#mapBtn,[data-stopz],[data-dmap],[data-me],[data-stage],.pos[data-day],[data-sum],[data-snapre],[data-go],[data-lay],[data-mzoom],[data-rmap],[data-gmode],[data-rarea],[data-recpl],[data-big],[data-play],[data-playall],[data-gsel],[data-story],[data-way],[data-tsay],[data-tshow],[data-tkeep],[data-day],[data-show],[data-showp],[data-speak],[data-say],[data-close],[data-alt],[data-done],[data-op],[data-k],[data-st],[data-phg],[data-mapday],[data-act],#editBtn,#menuBtn');
  if(!t){if(!$('#menu').hidden)$('#menu').hidden=true;return}
  var d=t.dataset;
  if(t.id==='editBtn'){edit=!edit;render();toast(edit?'מצב עריכה פעיל':'העריכה נשמרה');return}
  if(t.id==='menuBtn'){var m=$('#menu');m.innerHTML='<a href="'+DEV+'" target="_blank" rel="noopener">'+ic('talk')+'שיחת הפיתוח: לשדרג את האפליקציה</a><a href="'+AOA+'" target="_blank" rel="noopener">'+ic('ext')+'תיק האפליקציות</a><button data-go="album">'+ic('album')+'אלבום המסע</button><button data-go="cover">'+ic('img')+'כריכה</button><button data-act="ics">'+ic('days')+'כל הטיול ליומן גוגל</button><button data-go="get">'+ic('share')+'שיתוף והתקנה בטלפון</button><button data-act="offline">'+ic('dl')+esc(offLabel())+'</button><button data-act="export">'+ic('dl')+'גיבוי לקובץ</button><button data-act="print">'+ic('docs')+'הדפסה או PDF</button><button data-act="reset">'+ic('undo')+'חזרה לתוכנית המקורית</button>';m.hidden=!m.hidden;return}
  $('#menu').hidden=true;
  if(d.act==='share'){var u=location.origin+location.pathname;if(navigator.share)navigator.share({title:S.title,url:u}).catch(function(){});else{navigator.clipboard&&navigator.clipboard.writeText(u);toast('הקישור הועתק')}return}
  if(d.act==='ics'){var f=document.createElement('a');f.href=URL.createObjectURL(new Blob([icsAll()],{type:'text/calendar'}));f.download='trip-interlaken.ics';f.click();toast('הקובץ ירד. פותחים אותו, והאירועים נכנסים ליומן');$('#menu').hidden=true;return}
  if(d.act==='offline'){$('#menu').hidden=true;saveOffline(true);return}
  if(d.act==='export'){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download='interlaken-trip.json';a.click();return}
  if(d.act==='geo'){startGeo(true);wxLoad(true);toast('מאתר מיקום…');return}
  if(d.act==='mapme'){if(GEO&&mapObj)mapObj.setView([GEO.lat,GEO.lng],15);else{startGeo(true);toast('מאתר מיקום…')}return}
  if(d.act==='moment'){var mt=prompt('מה קרה עכשיו? כמה מילים, והרגע נכנס לאלבום עם השעה והמקום.');if(!mt||!mt.trim())return;var me=albMeta();me.cap=mt.trim();if(!S.album)S.album=[];S.album.push(me);changed();snapNew=me.ts;render();var mc=document.getElementById('ph'+me.ts);if(mc)mc.scrollIntoView({block:'center'});toast('הרגע נשמר באלבום: '+me.t+', '+(me.where||''),'album');return}
  if(d.stage){stageSel=d.stage==='cur'?null:d.stage.split(',').map(Number);view='stage';history.replaceState(null,'','#stage');render();window.scrollTo(0,0);return}
  if(t.classList.contains('pos')){stageSel=null;view='stage';history.replaceState(null,'','#stage');render();window.scrollTo(0,0);return}
  if(d.act==='install'){if(INST){INST.prompt();INST.userChoice.then(function(c){toast(c.outcome==='accepted'?'מתקין את היומן על מסך הבית':'ההתקנה בוטלה');INST=null;render()})}return}
  if(d.act==='copy'){if(navigator.clipboard)navigator.clipboard.writeText(appUrl()).then(function(){toast('הקישור הועתק')},function(){toast('ההעתקה לא הצליחה. מסמנים את הקישור ומעתיקים ידנית')});else toast('מסמנים את הקישור ומעתיקים ידנית');return}
  if(d.me){ME=d.me;try{localStorage.setItem(MEK,ME)}catch(e){}render();toast('הטלפון הזה רשום על שם '+ME+'. כל מה שתצלמו ייחתם בשם הזה');return}
  if(t.id==='mapBtn'){mapDay=null;mapFocus=null;mapZoom=null;view='map';history.replaceState(null,'','#map');render();setTimeout(function(){var m=document.getElementById('map');if(m)m.scrollIntoView({block:'start'})},250);return}
  if(d.act==='didtog'){didOpen=!didOpen;didBar();return}
  if(d.snapre!=null){var sp=SNAP[+d.snapre];if(sp)snapUp(sp);return}
  if(d.sum){sumK=d.sum;view='sum';history.replaceState(null,'','#sum');render();window.scrollTo(0,0);return}
  if(d.act==='print'){window.print();return}
  if(d.act==='reset'){if(confirm('להחזיר את כל היומן לתוכנית המקורית? כל השינויים שלכם יימחקו, לכל מי שמשתמש ביומן.')){S=fresh();dirty=true;store();push();render();toast('היומן חזר לתוכנית המקורית')}return}
  if(d.act==='swap'){var x=way.from;way.from=way.to;way.to=x;way.res=null;render();return}
  if(d.act==='wayGo'){wayGo();return}
  if(d.act==='rec'){recToggle();return}
  if(d.way){var w=d.way.split(',');way.from=w[0];way.to=w[1];view='map';history.replaceState(null,'','#map');window.scrollTo(0,0);wayGo();return}
  if(d.tsay){var tt=talk[+d.tsay];sayLang(tt.lang==='he'?tt.de:tt.he,tt.lang==='he'?'de':'he');return}
  if(d.tshow){var ts=talk[+d.tshow];showBig(ts.lang==='he'?ts.de:ts.he,ts.original,ts.lang!=='he');return}
  if(d.tkeep){var tk=talk[+d.tkeep];touch('phrases');S.phrases.push({grp:'שלנו',de:tk.de,he:tk.he,say:tk.say});changed();toast('נשמר במילון, בקבוצה: שלנו');return}
  if(d.go){view=d.go;history.replaceState(null,'','#'+view);render();window.scrollTo(0,0);return}
  if(d.day!=null&&!d.op){dayIx=+d.day;view='days';history.replaceState(null,'','#days');render();if(t.classList.contains('dayb'))return;window.scrollTo(0,0);var c=$('.it.cur');if(c)c.scrollIntoView({block:'center'});return}
  if(d.show){var pl=P[d.show];showBig(pl.de,pl.he);return}
  if(d.showp){var ph=S.phrases[+d.showp];showBig(ph.de,ph.he);return}
  if(d.speak){speak(S.phrases[+d.speak].de);return}
  if(d.say){speak(d.say);return}
  if('close' in d){$('#show').hidden=true;return}
  if(d.alt){if(ev.target.closest('[contenteditable]'))return;setP(d.alt+'.chosen',+d.ai);changed();render();toast('החלופה נבחרה');return}
  if(d.done){var o=getP(d.done);o.done=!o.done;changed();render();return}
  if(d.k){if(!edit)return toast({fact:'עובדה: מתוך המסמכים או מאתר רשמי',est:'הערכה: שעה או מחיר משוערים',verify:'לאמת: לבדוק באתר או בשטח לפני שסומכים',tale:'אגדה: סיפור עממי או רכילות, לא היסטוריה מתועדת'}[getP(d.k).k]);var it=getP(d.k),ks=/^guide/.test(d.k)?['fact','tale','verify']:['fact','est','verify'];it.k=ks[(ks.indexOf(it.k)+1)%3];changed();render();return}
  if(d.st){var p=S.pay[+d.st],ss=['est','plan','paid'];p.st=ss[(ss.indexOf(p.st)+1)%3];changed();render();return}
  if(d.play!=null){auPlay(+d.play);return}
  if(d.playall){var ql=d.playall.split(',').map(Number);auQ=[];auPlay(ql[0]);auQ=ql.slice(1);auBar();return}
  if(d.act==='auStop'){auStop();return}
  if(d.act==='auNext'){auNext();return}
  if(d.act==='auRate'){auRate={1:1.2,1.2:1.5,1.5:1}[auRate];if(au){au.defaultPlaybackRate=auRate;au.playbackRate=auRate}auBar();return}
  if(d.gmode){gMode=d.gmode;gQ='';render();return}
  if(d.rarea){rArea=d.rarea;render();return}
  if(d.recpl){var ra=(S.recs[recsFor(d.recpl)[0]]||{}).area||'הכול';rArea=ra;gMode='recs';view='tips';history.replaceState(null,'','#tips');render();window.scrollTo(0,0);return}
  if(d.big){showBig(d.big,'');return}
  if(d.gsel){gSel=d.gsel;gQ='';render();return}
  if(d.story!=null){var sg=S.guide[+d.story];gMode='stories';gSel=sg.grp;gQ='';view='tips';history.replaceState(null,'','#tips');render();window.scrollTo(0,0);return}
  if(d.phg){phGrp=d.phg;render();return}
  if(d.lay){mapLay[d.lay]=!mapLay[d.lay];mapFocus=null;render();return}
  if(d.mzoom){mapZoom=mapZoom===d.mzoom?null:d.mzoom;mapFocus=null;render();return}
  if(d.rmap!=null&&d.rmap!==undefined&&t.hasAttribute('data-rmap')){mapFocus=+d.rmap;mapLay[layOf(S.recs[mapFocus])]=true;view='map';history.replaceState(null,'','#map');render();setTimeout(function(){var m=document.getElementById('map');if(m)m.scrollIntoView({block:'center'})},300);return}
  if(d.stopz){var sm=stopMk[d.stopz];if(sm&&mapObj){mapZoom=null;mapObj.setView(sm.getLatLng(),16);sm.openPopup();$('#map').scrollIntoView({block:'center'})}return}
  if(d.dmap!=null){mapFocus=null;mapZoom=null;mapDay=+d.dmap;view='map';history.replaceState(null,'','#map');render();window.scrollTo(0,0);return}
  if(d.mapday){mapFocus=null;mapDay=d.mapday==='all'?null:+d.mapday;render();return}
  if(d.op){var path=d.list,arr=getP(path),i=+d.i;touch(path);
    if(d.op==='add'){if(!arr){setP(path,[]);arr=getP(path)}var kind=path.split('.').pop();arr.push(TPL[kind]());}
    else if(d.op==='del'){if(!confirm('למחוק?'))return;if(d.list==='album'&&arr[i]&&arr[i].ts){if(!S.albumDel)S.albumDel=[];S.albumDel.push(arr[i].ts)}arr.splice(i,1)}
    else{var j=i+(d.op==='up'?-1:1);if(j<0||j>=arr.length)return;var x=arr[i];arr[i]=arr[j];arr[j]=x}
    changed();render();if(d.op==='add'){var es=document.querySelectorAll('[data-e^="'+path+'."]');var last=es[es.length-1];if(last){last.scrollIntoView({block:'center'})}}return}
});
document.addEventListener('input',function(ev){var t=ev.target;if(t.dataset.gq!=null){gQ=t.value;render();var q=document.querySelector('[data-gq]');q.focus();q.setSelectionRange(gQ.length,gQ.length);return}
  if(t.dataset.e){var v=t.textContent.replace(/\n/g,' ').trim();if(/\.amt$/.test(t.dataset.e))v=parseFloat(v.replace(/[^\d.\-]/g,''))||0;setP(t.dataset.e,v);changed()}
  else if(t.dataset.jr){setP(t.dataset.jr,t.value);changed()}
  else if(t.dataset.rate){S.rates[t.dataset.rate]=parseFloat(t.value)||0;changed()}
});
document.addEventListener('change',function(ev){var t=ev.target;if(t.id==='upFile'){var uf=[].slice.call(t.files);t.value='';if(uf.length)upFiles(uf);else toast('לא נבחר קובץ');return}if(t.id==='snapFile'||t.id==='snapPick'){var sf=[].slice.call(t.files);t.value='';if(sf.length)snapFiles(sf);else toast('לא התקבלה תמונה מהמצלמה. לנסות שוב');return}if(t.dataset.wsel){way[t.dataset.wsel]=t.value;way.res=null;render();return}if(t.dataset.sel){setP(t.dataset.sel,t.value);changed();render()}else if(t.dataset.rate){render()}});
document.addEventListener('focusout',function(ev){var t=ev.target;if(t.dataset&&t.dataset.e&&/\.(amt|t)$/.test(t.dataset.e)){
  if(/\.t$/.test(t.dataset.e)){var m=String(getP(t.dataset.e)).match(/^(\d{1,2})[:.](\d{2})$/);if(m)setP(t.dataset.e,m[1].padStart(2,'0')+':'+m[2]);else{toast('שעה בתבנית 09:30');}}
  setTimeout(render,0)}});
document.addEventListener('keydown',function(ev){if(ev.key==='Enter'&&ev.target.dataset&&ev.target.dataset.e){ev.preventDefault();ev.target.blur()}if(ev.key==='Escape'){$('#show').hidden=true;$('#menu').hidden=true}});
document.addEventListener('submit',function(ev){if(ev.target.id==='talkForm'){ev.preventDefault();var q=ev.target.q.value.trim();if(q)talkDone(ai({action:'talk',text:q}));return}if(ev.target.id!=='payForm')return;ev.preventDefault();var f=ev.target;S.pay.push({title:f.title.value,amt:parseFloat(f.amt.value)||0,cur:f.cur.value,st:'paid',note:'נוסף ב-'+clock('Europe/Zurich')+', '+fmtDate(chDate())});changed();render();toast('ההוצאה נרשמה')});
document.addEventListener('visibilitychange',function(){if(!document.hidden){pull();tick();if(view==='now'&&!edit)render()}});

/* ---------- התחלה ---------- */
$('#editBtn').innerHTML=ic('edit')+'<span>עריכה</span>';$('#menuBtn').innerHTML=ic('menu');
window.addEventListener('hashchange',function(){var h=location.hash,m;
  if((m=/^#st-(\d+)-(\d+)$/.exec(h))){stageSel=[+m[1],+m[2]];view='stage';history.replaceState(null,'','#stage');render();window.scrollTo(0,0)}
  else if((m=/^#rc-(\w+)$/.exec(h))){var ra=(S.recs[recsFor(m[1])[0]]||{}).area||'הכול';rArea=ra;gMode='recs';view='tips';history.replaceState(null,'','#tips');render();window.scrollTo(0,0)}
  else if((m=/^#day-(\d)$/.exec(h))&&S.days[+m[1]]){mapFocus=null;mapZoom=null;mapDay=+m[1];view='map';history.replaceState(null,'','#map');render();window.scrollTo(0,0)}
  else if(h==='#album'&&view!=='album'){view='album';render();window.scrollTo(0,0)}});
$('#mapBtn').innerHTML=ic('map');
if(/^#day-\d$/.test(location.hash))setTimeout(function(){window.dispatchEvent(new Event('hashchange'))},50);
load();render();didBar();tick();pull(true);startGeo();wxLoad(true);
setInterval(tick,15000);
setInterval(function(){var busy=document.activeElement&&document.activeElement.matches('[data-e],textarea,input,select');if((view==='now'||view==='days')&&!edit&&!busy)render()},60000);
setInterval(pull,45000);
/* ---------- קריאה בלי רשת: שומרים את כל החומר בטלפון ---------- */
var OFFK='interlaken-off',offBusy=false;
function offInfo(){try{return JSON.parse(localStorage.getItem(OFFK)||'null')}catch(e){return null}}
function offLabel(){var o=offInfo();if(offBusy)return 'שומר לקריאה בלי רשת…';return o?'נשמר לקריאה בלי רשת · '+o.at+' · '+o.n+' קבצים':'שמירה לקריאה בלי רשת'}
function offList(){
  var L=['./','app.css','app.js','data.js','guide.js','recs.js','routes.js','icon.svg','manifest.json','img/infographic-he.jpg','img/infographic-de.jpg','img/video-poster.jpg','docs/trip-notes.html','https://unpkg.com/leaflet@1.9.4/dist/leaflet.css','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
  for(var i=1;i<=10;i++)L.push('img/guide-'+(i<10?'0':'')+i+'.jpg');
  (S.docs||[]).forEach(function(d){var h=d.href||d.url||d.file;if(h&&!/\.mp4$/.test(h)&&!/^https?:/.test(h))L.push(h)});
  var hero={};Object.keys(window.PHOTO||{}).forEach(function(k){hero[window.PHOTO[k]]=1});
  Object.keys(PHC).forEach(function(t){var u=PHC[t];if(!u||u==='-')return;L.push(phSrc(u,500));if(hero[t])L.push(phSrc(u,960))});
  var seen={};return L.filter(function(x){if(seen[x])return false;seen[x]=1;return true});
}
function saveOffline(loud){
  if(offBusy||!('caches' in window)||!navigator.onLine){if(loud)toast(navigator.onLine?'הדפדפן הזה לא תומך בשמירה':'אין חיבור כרגע. מה שנשמר קודם זמין לקריאה.');return}
  offBusy=true;if(loud)toast('שומר את כל החומר בטלפון…');
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
  var L=offList(),ok=0,i=0;
  caches.open('trip-offline').then(function(c){
    function one(){
      if(i>=L.length)return Promise.resolve();
      var u=L[i++],ext=/^https?:/.test(u);
      return c.match(u).then(function(m){
        if(m&&ext){ok++;return}
        return fetch(u,ext?{mode:'cors'}:{cache:'no-cache'}).catch(function(){return ext?fetch(u,{mode:'no-cors'}):null}).then(function(x){if(x&&(x.ok||x.type==='opaque')){ok++;return c.put(u,x)}})
      }).catch(function(){}).then(one);
    }
    return Promise.all([one(),one(),one(),one()]);
  }).catch(function(){}).then(function(){
    offBusy=false;var d=new Date();
    if(ok>=9){localStorage.setItem(OFFK,JSON.stringify({v:window.TRIP_VERSION,n:ok,of:L.length,at:('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}));
      if(loud||ok<L.length)toast(ok>=L.length?'הכל שמור בטלפון. אפשר לקרוא בלי אינטרנט.':'נשמרו '+ok+' מתוך '+L.length+'. הטקסטים והמסלולים שמורים.');else toast('היומן שמור לקריאה בלי אינטרנט')}
    else if(loud)toast('השמירה לא הצליחה. לנסות שוב עם חיבור טוב.');
  });
}
function offBar(){var b=$('#offbar');if(!b){b=document.createElement('div');b.id='offbar';b.className='offbar';$('#main').parentNode.insertBefore(b,$('#main'))}
  b.hidden=navigator.onLine;b.textContent='בלי אינטרנט: קוראים מהעותק השמור בטלפון. מפה, מזג אוויר והקראה יחזרו כשיהיה חיבור.'}
window.addEventListener('online',function(){offBar();saveOffline(false)});window.addEventListener('offline',offBar);offBar();
setTimeout(function(){var o=offInfo();if(!o||o.v!==window.TRIP_VERSION||o.n<o.of)saveOffline(false)},6000);
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){var hadSW=!!navigator.serviceWorker.controller,swReg=null;
  navigator.serviceWorker.register('sw.js').then(function(r){swReg=r}).catch(function(){});
  /* גרסה חדשה עלתה: מסך פתוח מתרענן לבד, כדי שאף טלפון לא יישאר עם קוד ישן. */
  navigator.serviceWorker.addEventListener('controllerchange',function(){if(!hadSW){hadSW=true;return}var ae=document.activeElement,typing=ae&&ae.matches&&ae.matches('[data-e],textarea,input:not([type=file])');if(typing||SNAP.length||dirty||edit){toast('יש גרסה חדשה. היא תיטען בפתיחה הבאה');return}location.reload()});
  var swChk=function(){if(swReg&&navigator.onLine)swReg.update().catch(function(){})};setInterval(swChk,3e5);document.addEventListener('visibilitychange',function(){if(!document.hidden)swChk()})}
})();

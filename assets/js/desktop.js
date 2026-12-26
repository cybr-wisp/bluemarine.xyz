function imagePath(src) {
    if(src==='coppola-book') return 'assets/images/coppola/cover.webp';
    const cinema = [
        'la-pianiste',
        'a24-movie-log',
        'sofia-coppola-archive'
    ];

    const folder = cinema.includes(src)
        ? 'cinema'
        : src === 'mantra'
            ? 'desktop'
            : 'photos';

    return 'assets/images/' + folder + '/' + src + '.webp';
}

const $=s=>document.querySelector(s),box=$('main'),files=$('#files'),input=$('input[type=search]'),modal=$('dialog')
const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const icons=['','M3 4H21V20H3Z M3 16L9 10L14 15L17 12L21 16 M17 8a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0','M12 4H4V20H20V12 M10 14L11 10L19 2L22 5L14 13Z','M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20','M2 5H22V20H2Z M2 10H22 M8 5L5 10 M15 5L12 10 M21 5L18 10']
let listMode=false,page=0,trail=[0],cursor=0,grid=false,sorted=false,layer=1
const points=[[17,26],[24,21],[38,12],[50,18],[60,12],[72,16],[70,31],[55,34],[39,30],[28,38],[13,45],[22,54],[44,49],[61,51],[74,46],[32,65],[47,71],[66,66],[72,63]]
points.push([6,28],[9,49],[18,41],[22,67],[34,24],[38,45],[49,29],[48,53],[58,22],[58,65],[67,43],[80,31],[81,55],[76,71],[29,50])
sections.slice(4,5).forEach((title,i)=>{
 const b=document.createElement('button')
 b.innerHTML=icon(icons[4])+title;b.dataset.page=4;b.onclick=()=>go(4);$('nav').append(b)
})
function action(id,path,fn){const b=$('#'+id);b.innerHTML=icon(path);b.onclick=fn}
action('back','M15 5L8 12L15 19',()=>go(trail[--cursor],false))
action('next','M9 5L16 12L9 19',()=>go(trail[++cursor],false))
action('layout','M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',()=>{grid=listMode||!grid;listMode=false;draw()})
action('sort','M3 6H16 M3 11H12 M3 16H8 M18 10V21L15 18 M18 21L21 18',()=>{sorted=!sorted;grid=false;draw()})
action('find','M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0 M15 15L21 21',()=>{input.hidden=!input.hidden;input.value='';input.focus();draw()})
input.oninput=draw
function go(n,push=true){
 if(push&&page!==n){trail.splice(++cursor);trail.push(n)}
 page=n;grid=false;sorted=false;input.value='';input.hidden=true
 $('#back').disabled=!cursor;$('#next').disabled=cursor===trail.length-1
 $('#home').textContent=sections[n].toUpperCase()
 Array.from(document.querySelectorAll("nav button:not(#music)")).forEach((b,i)=>b.classList.toggle('active',n===Number(b.dataset.page)))
 draw()
}
function draw(){
 files.replaceChildren();files.className=listMode?'rows':grid?'grid':'';$('#list').setAttribute('aria-pressed',listMode);files.scrollTop=0
 const data=collection(page).filter(a=>a[0].includes(input.value.toLowerCase()))
 if(sorted)data.sort((a,b)=>a[0].localeCompare(b[0]))
 if(!data.length)files.innerHTML='<p style="padding:2em;color:#888">No matching files</p>'
 if(listMode&&data.length)files.innerHTML='<div class="headings"><span>Name</span><span>Kind</span><span>Tag</span></div>'
 data.forEach(([name,src,pos,zoom],i)=>{
 const b=document.createElement('button'),[x,y]=(page===4?[[17,26],[20,57],[62,9],[71,30]]:page===21?[[20,57],[62,9],[71,30]]:points)[i%points.length],photo=zoom!==undefined,folder=pos==='folder'
 const isFilm=cinemaItems.some(row=>row[1]===src);
 const isBook=movieBooks.some(row=>row[1]===src);
 const label=isFilm||src==='mantra'||src==='coppola-book'?name:photo?name+'.webp':name
 b.className='item'+(folder?' folder':'')+(src==='mantra'?' mantra-item':'')
 b.style.cssText='--x:'+x+'%;--y:'+y+'%;--w:'+[66,77,62,70][i%4]+'%;--ratio:'+['1','1.25','.83'][i%3]+';--tag:'+colors[tagOf(data[i])]
 b.innerHTML='<i></i><span></span>';b.lastChild.textContent=label
 if(folder)b.firstChild.innerHTML='<svg viewBox="0 0 100 80"><path fill="#72b9ee" d="M5 12Q5 7 11 7H38L48 17H89Q95 17 95 23V68Q95 74 89 74H11Q5 74 5 68Z"/><path fill="#9bd8ff" stroke="#72b9ee" d="M5 27Q5 22 11 22H89Q95 22 95 28V68Q95 74 89 74H11Q5 74 5 68Z"/><path stroke="#d5efff" d="M10 25H90"/></svg>';else if(photo)b.firstChild.style.background='url('+imagePath(src)+') '+pos+' / '+(isBook||src==='mantra'||src==='coppola-book'?'contain':zoom===100?'cover':zoom+'% '+zoom+'%')+' no-repeat'
 else b.firstChild.innerHTML=icon('M5 2H14L19 7V22H5Z M14 2V7H19 M8 11H16 M8 15H16')
 if(listMode){
 for(const value of [folder?'Folder':photo?'Image':'Text',folder?'—':sections[9+tagOf(data[i])]]){
 const col=document.createElement('small');col.textContent=value;b.append(col)
 }
 }
 let moved=false
 b.onpointerdown=e=>{
 moved=false;if(grid||listMode)return
 const left=b.offsetLeft,top=b.offsetTop
 b.style.zIndex=++layer;b.setPointerCapture(e.pointerId)
 b.onpointermove=m=>{
 const dx=m.clientX-e.clientX,dy=m.clientY-e.clientY
 if(Math.hypot(dx,dy)<4)return
 moved=true
 b.style.left=Math.max(0,Math.min(files.clientWidth-b.offsetWidth,left+dx))+'px'
 b.style.top=Math.max(0,Math.min(files.clientHeight-b.offsetHeight,top+dy))+'px'
 }
 b.onlostpointercapture=()=>b.onpointermove=null
 }
 b.onclick=e=>{
 if(moved&&e.detail)return
 if(src==='coppola-book'){openCoppolaBook();return;}
 if(folder){if(src===20){$('#player').hidden=false;}go(src);return}
 const a=$('article');a.classList.toggle('film-note',isFilm);a.classList.toggle('watchlist-note',name==='watchlist.txt');a.style.whiteSpace='';
 if(isFilm){
 a.innerHTML='<img class="film-header" src="'+imagePath(src)+'" alt=""><h1>'+name+'</h1><p class="film-subtitle">'+(isBook?"Cinema archive":"The Piano Teacher · 2001 · Michael Haneke")+'</p><label for="film-review">My notes</label><textarea id="film-review" placeholder="Write your thoughts here…"></textarea>';
 if(src==='la-pianiste'){a.querySelector('label').remove();a.querySelector('textarea').remove();const link=document.createElement('a');link.href='pages/cinema/la-pianiste-notes.html';link.className='film-review-link';link.textContent='Want to read my thoughts on the movie?';a.append(link);modal.showModal();return;}
 const review=a.querySelector('textarea');try{review.value=localStorage.getItem('bluemarine-'+src)||''}catch(e){};
 review.oninput=()=>{try{localStorage.setItem('bluemarine-'+src,review.value)}catch(e){}};
 modal.showModal();return;
 }
 a.style.whiteSpace=photo?'':'pre-wrap';a.textContent=photo?label:src
 if(name==='watchlist.txt'&&!photo){a.replaceChildren();String(src).split(/\n\s*\n/).forEach((line,i)=>{const p=document.createElement(i===0?'h2':'p');const match=line.match(/^(.*?) (\(\d{4}\).*)$/);if(match){const title=document.createElement('strong');title.textContent=match[1];const [year,...credit]=match[2].split(' — ');const director=document.createElement('span');director.className='film-director';director.textContent=credit.length?' — '+credit.join(' — '):'';p.append(title,document.createTextNode(' '+year),director);}else p.textContent=line;a.append(p);});}
 if(photo){const img=new Image();img.src=imagePath(src);img.alt=name;a.prepend(img)}
 modal.showModal()
 }
 files.append(b)
 })
}
modal.onclick=e=>{if(e.target===modal)modal.close()}

const extra=['M2 4H22V18H2Z M8 21H16 M12 18V21','M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 6V12L16 14','M6 19a5 5 0 0 1 0-10a7 7 0 0 1 14 2a4 4 0 0 1-1 8Z','M2 6H9L11 8H22V20H2Z M2 11H22']
sections.forEach((name,n)=>{
 if(n<5||n>=17)return
 const b=document.createElement('button')
 b.innerHTML=(n<9?icon(extra[n-5]):n===16?icon('M15 12a6 6 0 1 1-12 0a6 6 0 1 1 12 0 M10 6H15a6 6 0 0 1 0 12H10'):'<em style="background:'+colors[n-9]+'"></em>')+name
 b.dataset.page=n;b.onclick=()=>go(n)
 if(n===6)$('nav').prepend(b);else $(n<7?'nav':n<9?'#cloud':'#tags').append(b)
})
function options(list){
 const a=$('article');a.classList.remove('film-note');a.replaceChildren()
 for(const [title,fn] of list){
 const b=document.createElement('button');b.textContent=title;b.onclick=()=>{modal.close();fn()};a.append(b)
 }
 modal.showModal()
}
action('share','M5 9H3V22H21V9H18 M12 15V2L7 7 M12 2L17 7',()=>options([['Copy portfolio link',()=>navigator.clipboard.writeText('https://bluemarine.convivialbell16.chatgpt.site')]]))
action('tag','M3 4H12L22 14L14 22L3 12Z M8 8h1',()=>go(16))
action('more','M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0 M7 12h1 M11.5 12h1 M16 12h1',()=>options([['Return to collage',()=>go(0)],['Reset layout',()=>go(page)],['Zoom window',()=>toggleFinderZoom()]]))
go(6)
action('list','M3 5H5 M9 5H22 M3 12H5 M9 12H22 M3 19H5 M9 19H22',()=>{
 listMode=!listMode;grid=false;draw()
})
const music=document.createElement('button'),player=$('#player'),audio=$('audio'),upload=$('#upload'),seek=$('#progress')
music.id='music'
music.innerHTML=icon('M8 17V5L21 2V15 M8 9L21 6 M8 17a3 2.5 0 1 1-6 0a3 2.5 0 1 1 6 0 M21 15a3 2.5 0 1 1-6 0a3 2.5 0 1 1 6 0')+'Music'
$('nav').insertBefore(music,$('nav').children[1])
music.onclick=()=>{player.hidden=!player.hidden;music.classList.toggle('active',!player.hidden)}
$('#bar button').onclick=music.onclick
const tracks=[]
let index=-1,url,coverUrl
const art=$('#art'), coverInput=$('#cover-upload'), metadata=[]
function showMetadata(){
 const m=metadata[index]||{}, img=art.querySelector('img');
 $('#song').textContent=m.title||tracks[index].name.replace(/\.[^.]+$/,'');
 $('#artist').textContent=m.artist||'';$('#artist').hidden=!m.artist;
 if(coverUrl)URL.revokeObjectURL(coverUrl);coverUrl=null;
 img.hidden=true;art.querySelector('span').hidden=false;img.removeAttribute('src');
 if(m.cover){img.src=coverUrl=URL.createObjectURL(m.cover);img.hidden=false;art.querySelector('span').hidden=true;}
}
let coverTarget=-1;
art.onclick=()=>{if(index>=0){coverTarget=index;coverInput.click();}};
coverInput.onchange=()=>{const f=coverInput.files[0];if(f&&coverTarget>=0){metadata[coverTarget].cover=f;metadata[coverTarget].manual=true;if(index===coverTarget)showMetadata();}coverInput.value='';};
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
function update(){
 const live=!audio.paused
 $('#play').innerHTML=icon(live?'M6 3H10V21H6Z M14 3H18V21H14Z':'M6 3L21 12L6 21Z')
 $('#play').title=live?'Pause':'Play'
 music.classList.toggle('playing',live)
 if(index>=0)$('#status').textContent=live?'Now playing':audio.ended?'Finished':'Paused'
}
function progress(){
 const d=Number.isFinite(audio.duration)?audio.duration:0
 seek.disabled=!d;seek.value=d?audio.currentTime/d*1000:0
 $('#times').firstChild.textContent=clock(audio.currentTime||0)
 $('#times').lastChild.textContent=clock(d)
}
function playTrack(){
 audio.play().catch(e=>{if(e.name!=='AbortError')$('#status').textContent='Unable to play. Try an MP3 or WAV file.'})
}
function loadTrack(i){
 if(!tracks.length)return upload.click()
 index=(i+tracks.length)%tracks.length
 audio.pause()
 if(url)URL.revokeObjectURL(url)
 audio.src=url=URL.createObjectURL(tracks[index])
 showMetadata()
 Array.from($('#queue').children).forEach((b,k)=>b.classList.toggle('selected',k===index))
 playTrack()
}
$('#pick').onclick=()=>upload.click()
upload.onchange=()=>{
 const first=tracks.length
 for(const f of upload.files){
 const pos=tracks.push(f)-1,b=document.createElement('button')
 metadata[pos]={};
 b.textContent=f.name;b.onclick=()=>loadTrack(pos);$('#queue').append(b)
 readSongMetadata(f).then(m=>{const old=metadata[pos];metadata[pos]={...m,...old};if(m.title)b.textContent=[m.artist,m.title].filter(Boolean).join(' — ');if(index===pos)showMetadata();}).catch(()=>{});
 }
 upload.value=''
 if(first<tracks.length)loadTrack(first)
}
$('#play').onclick=()=>index<0?upload.click():audio.paused?playTrack():audio.pause()
action('prev','M4 4V20 M20 4L6 12L20 20Z',()=>loadTrack(index-1))
action('skip','M20 4V20 M4 4L18 12L4 20Z',()=>loadTrack(index+1))
audio.onplay=audio.onpause=update
audio.onended=()=>index+1<tracks.length?loadTrack(index+1):update()
audio.ontimeupdate=audio.ondurationchange=progress
seek.oninput=()=>{if(Number.isFinite(audio.duration))audio.currentTime=seek.value*audio.duration/1000}
update()
const bar=$('#bar')
bar.onpointerdown=e=>{
 if(e.target!==bar)return
 const x=e.clientX-player.offsetLeft,y=e.clientY-player.offsetTop
 bar.setPointerCapture(e.pointerId)
 bar.onpointermove=m=>{
 player.style.left=Math.max(0,Math.min(innerWidth-player.offsetWidth,m.clientX-x))+'px'
 player.style.top=Math.max(0,Math.min(innerHeight-player.offsetHeight,m.clientY-y))+'px'
 }
 bar.onlostpointercapture=()=>bar.onpointermove=null
}
onresize=()=>player.removeAttribute('style')

// Move and resize the Finder window without disturbing its contents.
let finderRestore=null;
const clampWindow=(n,min,max)=>Math.max(min,Math.min(Math.max(min,max),n));
function finderRect(){const r=box.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height};}
function setFinderRect(r){box.classList.add('window-positioned');Object.assign(box.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});}
function fitFinder(r){const w=Math.min(r.w,innerWidth),h=Math.min(r.h,innerHeight);return {w,h,x:clampWindow(r.x,0,innerWidth-w),y:clampWindow(r.y,0,innerHeight-h)};}
function toggleFinderZoom(){
 if(box.classList.contains('window-maximized')){box.classList.remove('window-maximized');if(finderRestore)setFinderRect(fitFinder(finderRestore));finderRestore=null;}
 else{finderRestore=finderRect();box.classList.remove('window-positioned');box.removeAttribute('style');box.classList.add('window-maximized');}
}
function finderGesture(handle,edge){
 handle.addEventListener('pointerdown',e=>{
  if(e.button!==0||box.classList.contains('window-maximized')||(!edge&&e.target.closest('button,input,a')))return;
  e.preventDefault();const r=finderRect(),sx=e.clientX,sy=e.clientY;
  const minW=Math.min(480,innerWidth),minH=Math.min(320,innerHeight);
  handle.setPointerCapture(e.pointerId);box.classList.toggle('window-moving',!edge);
  const move=m=>{if(m.pointerId!==e.pointerId)return;const dx=m.clientX-sx,dy=m.clientY-sy;let {x,y,w,h}=r;
   if(!edge){x=clampWindow(x+dx,0,innerWidth-w);y=clampWindow(y+dy,0,innerHeight-h);}
   else{
    if(edge.includes('e'))w=clampWindow(w+dx,minW,innerWidth-x);
    if(edge.includes('s'))h=clampWindow(h+dy,minH,innerHeight-y);
    if(edge.includes('w')){x=clampWindow(x+dx,0,r.x+r.w-minW);w=r.x+r.w-x;}
    if(edge.includes('n')){y=clampWindow(y+dy,0,r.y+r.h-minH);h=r.y+r.h-y;}
   }setFinderRect({x,y,w,h});
  };
  const end=()=>{handle.removeEventListener('pointermove',move);box.classList.remove('window-moving');};
  handle.addEventListener('pointermove',move);handle.addEventListener('lostpointercapture',end,{once:true});
 });
}
for(const edge of ['n','s','e','w','ne','nw','se','sw']){const h=document.createElement('div');h.className='resize-edge';h.dataset.edge=edge;h.setAttribute('aria-hidden','true');box.append(h);finderGesture(h,edge);}
for(const handle of [$('header'),$('.lights')]){finderGesture(handle,'');handle.addEventListener('dblclick',e=>{if(!e.target.closest('button,input,a'))toggleFinderZoom();});}
window.addEventListener('resize',()=>{if(box.classList.contains('window-positioned')&&!document.body.classList.contains('closed'))setFinderRect(fitFinder(finderRect()));});

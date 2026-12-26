const coppolaFilms=[['The Virgin Suicides',1999,'the-virgin-suicides'],['Lost in Translation',2003,'lost-in-translation'],['Marie Antoinette',2006,'marie-antoinette'],['Somewhere',2010,'somewhere'],['The Bling Ring',2013,'the-bling-ring'],['The Beguiled',2017,'the-beguiled'],['On the Rocks',2020,'on-the-rocks'],['Priscilla',2023,'priscilla']];
function coppolaLeaf(i){const [title,year,slug]=coppolaFilms[i],leaf=document.createElement('div');leaf.className='leaf';const img=new Image();img.alt=title+' film still';img.src='assets/images/coppola/'+slug+'.webp';img.onerror=()=>{const empty=document.createElement('div');empty.className='missing';empty.textContent='Film still to be added';const link=document.createElement('a');link.href='https://www.google.com/search?tbm=isch&q='+encodeURIComponent(title+' '+year+' film still Sofia Coppola');link.target='_blank';link.rel='noopener noreferrer';link.textContent='Find a film still';empty.append(link);img.replaceWith(empty)};const caption=document.createElement('em');caption.textContent=title;const num=document.createElement('small');num.textContent=year+' · '+String(i+1).padStart(2,'0');const content=document.createElement("div");content.className="leaf-content";content.append(img,caption,num);leaf.append(content);return leaf;}

let coppolaFlip=null, coppolaPage=0;
// Optional real paper recording. Silent until a recording is supplied.
const paperSound=new Audio('assets/audio/page-turn.mp3');
paperSound.preload='none';paperSound.volume=.25;
let paperMuted=true;
function rustlePaper(){if(paperMuted)return;paperSound.currentTime=0;paperSound.play().catch(()=>{});}

function turnCoppola(dir){if(!coppolaFlip||coppolaFlip.getState()!=='read')return;const i=coppolaFlip.getCurrentPageIndex();if(dir<0&&i>0)coppolaFlip.flipPrev('bottom');if(dir>0&&i+2<coppolaFilms.length)coppolaFlip.flipNext('bottom');}
function openCoppolaBook(){
 let d=document.getElementById('coppola-dialog');
 if(d?.open)return;
 if(!d){
 d=document.createElement('dialog');d.id='coppola-dialog';
 d.innerHTML='<div class="book-top"><button class="book-close" aria-label="Close book" title="Close book"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2L10 10M10 2L2 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></button><span>sofia coppola archive</span><button class="book-sound" aria-label="Enable page sounds" title="Enable page sounds">♩</button></div><div class="book-stage"></div><div class="book-controls"><button data-prev>‹ Previous</button><span data-count aria-live="polite"></span><button data-next>Next ›</button></div>';
 document.body.append(d);
 const sound=d.querySelector('.book-sound');sound.onclick=()=>{paperMuted=!paperMuted;sound.textContent=paperMuted?'♩':'♪';sound.title=sound.ariaLabel=paperMuted?'Enable page sounds':'Mute page sounds';if(paperMuted)paperSound.pause();};;
 d.querySelector('.book-close').onclick=()=>d.close();
 d.addEventListener('close',()=>{paperSound.pause();if(coppolaFlip){coppolaPage=coppolaFlip.getCurrentPageIndex();coppolaFlip.destroy();coppolaFlip=null;}d.querySelector('.book-stage').replaceChildren();});
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
 d.querySelector('[data-prev]').onclick=()=>turnCoppola(-1);
 d.querySelector('[data-next]').onclick=()=>turnCoppola(1);
 d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turnCoppola(e.key==='ArrowLeft'?-1:1);}});
 }
 d.showModal();
 const stage=d.querySelector('.book-stage'),host=document.createElement('div');host.className='flip-host';stage.replaceChildren(host);
 if(!window.St?.PageFlip){stage.textContent='Page-turning library could not load.';return;}
 for(let i=0;i<coppolaFilms.length;i++)host.append(coppolaLeaf(i));
 const w=Math.floor(stage.clientWidth/2),h=Math.floor(Math.min(w*1.27,Math.max(100,innerHeight-180)));
 stage.style.height=h+'px';host.style.width=(w*2)+'px';host.style.height=h+'px';
 coppolaFlip=new St.PageFlip(host,{width:w,height:h,size:'fixed',showCover:false,usePortrait:false,autoSize:false,drawShadow:true,maxShadowOpacity:.48,flippingTime:matchMedia('(prefers-reduced-motion: reduce)').matches?100:1050,showPageCorners:true,mobileScrollSupport:false,startPage:coppolaPage});
 function sync(){if(!coppolaFlip)return;const i=coppolaFlip.getCurrentPageIndex();d.querySelector('[data-count]').textContent=`${i+1} — ${Math.min(i+2,coppolaFilms.length)} / ${coppolaFilms.length}`;const busy=coppolaFlip.getState()!=='read';d.querySelector('[data-prev]').disabled=busy||i===0;d.querySelector('[data-next]').disabled=busy||i+2>=coppolaFilms.length;}
 coppolaFlip.on('changeState',e=>{stage.classList.toggle('turning',e.data!=='read');if(e.data==='flipping')rustlePaper();requestAnimationFrame(sync);});coppolaFlip.on('flip',sync);coppolaFlip.on('init',sync);coppolaFlip.loadFromHTML(host.querySelectorAll('.leaf'));sync();
 d.querySelector('.book-close').focus();
}

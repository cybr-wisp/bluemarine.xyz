// Temporary photos. Each row contains a display name, image, crop position and zoom.
const photos=[
 ['riviera','coast','15% 80%',180],['morning','1','25% 45%',155],['sailboat','3','center',100],['bloom','2','left top',190],
 ['parasol','0','center',100],['horizon','coast','right center',170],['espresso','1','right bottom',190],
 ['petals','2','center',100],['golden_hour','3','right center',170],['beach_day','0','left bottom',180],
 ['postcard','coast','center',100],['croissant','1','left top',160],['shutters','2','right bottom',165],
 ['summer','0','right top',170],['sunset','3','left top',165],['coffee_break','1','center',100],
 ['pine_trees','coast','left bottom',220],['stripes','0','center bottom',220],['pink','2','left center',200]
]
const sections=['Recents','cafe directory','little things','post-cards','music','cinema','writings','conversations','things i’m learning','fashun','Red','Orange','Yellow','Green','Blue','Purple','Gray','All Tags…'];
const colors=['#f3463f','#f59732','#f6d130','#54bd4d','#378aff','#a35adb','#888'];
// Existing sample photographs are organized here; replace these with your own files.
const entries=[[],photos.filter(r=>/espresso|coffee|croissant|morning/.test(r[0])),photos.filter(r=>/bloom|petals|pink|shutters|stripes/.test(r[0])),photos.filter(r=>!/espresso|coffee|croissant|morning|bloom|petals|pink|shutters|stripes/.test(r[0])),[],[],[],[],[],[]];
const all=entries.flat();
const tagOf=row=>all.indexOf(row)%7;
let recentNames=[];try{recentNames=JSON.parse(localStorage.getItem('bluemarine-recents')||'[]');if(!Array.isArray(recentNames))recentNames=[];}catch{}
function remember(row){recentNames=[row[0],...recentNames.filter(n=>n!==row[0])].slice(0,60);try{localStorage.setItem('bluemarine-recents',JSON.stringify(recentNames));}catch{}}
const collection=n=>n===0?recentNames.map(name=>all.find(r=>r[0]===name)).filter(Boolean):n<10?entries[n]:n<17?all.filter(row=>tagOf(row)===n-10):all;

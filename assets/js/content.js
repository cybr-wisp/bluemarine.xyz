// Temporary photos. Each row contains a display name, image, crop position and zoom.
const photos=[
 ['riviera','coast','15% 80%',180],['morning','1','25% 45%',155],['sailboat','3','center',100],['bloom','2','left top',190],
 ['parasol','0','center',100],['horizon','coast','right center',170],['espresso','1','right bottom',190],
 ['petals','2','center',100],['golden_hour','3','right center',170],['beach_day','0','left bottom',180],
 ['postcard','coast','center',100],['croissant','1','left top',160],['shutters','2','right bottom',165],
 ['summer','0','right top',170],['sunset','3','left top',165],['coffee_break','1','center',100],
 ['pine_trees','coast','left bottom',220],['stripes','0','center bottom',220],['pink','2','left center',200]
]
const sections=["What's in my bag",'Photos','Writing','Books','Movies']
const entries=[[],[],[['window_seat.txt','A window seat, a flat white, and an hour to spare.']], [['reading_list.txt','Never Let Me Go — Kazuo Ishiguro\n\nThe Bell Jar — Sylvia Plath\n\nA Room of One’s Own — Virginia Woolf']], [['watchlist.txt','Films to watch\n\nBuffalo ’66 (1998) — Dir. Vincent Gallo\n\nIn the Mood for Love (2000) — Dir. Wong Kar-wai\n\nWhiplash (2014) — Dir. Damien Chazelle\n\nThe Body (2026) — Dir. Quinn Shephard, Kevin Phillips & Gina Gammell\n\nChungking Express (1994) — Dir. Wong Kar-wai\n\nLa Piscine (1969) — Dir. Jacques Deray\n\nGhost in the Shell (1995) — Dir. Mamoru Oshii\n\nCrash (1996) — Dir. David Cronenberg\n\nLost in Translation (2003) — Dir. Sofia Coppola']]] 
photos.push(...photos.slice(0,15).map(([name,src,pos,zoom],i)=>[["coast","latte","dusk","rose","lido","waves","paris","flora","light","sand","view","bakery","blue","sun","sea"][i],src,pos,zoom+25]))
const colors=['#f3463f','#f59732','#f6d130','#54bd4d','#378aff','#a35adb','#888']
sections.push('Desktop','Recents','iCloud Drive','Shared','Red','Orange','Yellow','Green','Blue','Purple','Gray','All Tags…')
const folderNames=["cafe directory","little things","post-cards","music","cinema","writings","conversations","things i’m learning","fashun"]
const folders=folderNames.map((name,i)=>[name,17+i,"folder"])
sections.push(...folderNames)
const booksFolder=['books',3,'folder'];
const writingsFolder=folders.find(row=>row[0]==='writings');
const film=["La Pianiste","la-pianiste","center",100];
const movieBooks=[["A24 — Movie Log","a24-movie-log","center",100],["Sofia Coppola — Archive 1999–2023","sofia-coppola-archive","center",100]];
const cinemaItems=[film,...movieBooks];
entries[4].push(...cinemaItems);
const coppolaBook=["sofia coppola archive","coppola-book","center",100];
const mantra=["mantra","mantra","center",100];
const all=[...photos,...entries.flat()]
const tagOf=row=>all.indexOf(row)%7
const collection=n=>n<2?photos:n<=4?entries[n]:n===5?[mantra,booksFolder,writingsFolder,coppolaBook]:n===6?[...folders,booksFolder,...photos]:n===8?all.slice(0,4):n===21?cinemaItems:n===22?entries[2]:n>=17?[]:n>=9&&n<16?all.filter(row=>tagOf(row)===n-9):all

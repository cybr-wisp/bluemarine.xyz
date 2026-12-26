// Local ID3v2 metadata reader (MP3, versions 2.2–2.4).
async function readSongMetadata(file){
 const head=new Uint8Array(await file.slice(0,10).arrayBuffer());
 const ascii=a=>String.fromCharCode(...a), sync=a=>a.reduce((n,b)=>n*128+(b&127),0), big=a=>a.reduce((n,b)=>n*256+b,0);
 if(head.length<10||ascii(head.slice(0,3))!=='ID3'||![2,3,4].includes(head[3]))return {};
 const v=head[3], size=sync(head.slice(6,10)); if(size>32*1024*1024)return {};
 let data=new Uint8Array(await file.slice(10,10+size).arrayBuffer());
 const unsync=a=>Uint8Array.from(a.filter((b,i)=>!(b===0&&i>0&&a[i-1]===255)));
 if(v<4&&(head[5]&128))data=unsync(data);
 if(v===2&&(head[5]&64))return {};
 let p=0; if(v>2&&(head[5]&64))p=v===4?sync(data.slice(0,4)):4+big(data.slice(0,4));
 const decode=(a,e)=>{try{return new TextDecoder(['windows-1252','utf-16','utf-16be','utf-8'][e]||'utf-8').decode(a).replace(/\0.*$/s,'').trim()}catch{return ''}};
 const result={}; let front=false;
 while(p+(v===2?6:10)<=data.length){
 const h=v===2?6:10, id=ascii(data.slice(p,p+(v===2?3:4))); if(!/^[A-Z0-9]+$/.test(id))break;
 const n=v===2?big(data.slice(p+3,p+6)):v===4?sync(data.slice(p+4,p+8)):big(data.slice(p+4,p+8));
 if(!n||p+h+n>data.length)break;
 const flags=v===2?0:data[p+9]; let a=data.slice(p+h,p+h+n);p+=h+n;
 if((v===3&&(flags&224))||(v===4&&(flags&76)))continue;
 if(v===4&&(flags&1))a=a.slice(4); if(v===4&&((flags&2)||(head[5]&128)))a=unsync(a);
 if(['TIT2','TT2','TPE1','TP1'].includes(id)){result[id==='TIT2'||id==='TT2'?'title':'artist']=decode(a.slice(1),a[0]);continue;}
 if(id!=='APIC'&&id!=='PIC')continue;
 const e=a[0];let k=1,mime;
 if(id==='PIC'){mime=ascii(a.slice(1,4))==='PNG'?'image/png':'image/jpeg';k=4;}else{const end=a.indexOf(0,k);if(end<0)continue;mime=ascii(a.slice(k,end));k=end+1;}
 const type=a[k++];if(front||!/^image\/(jpeg|jpg|png|webp|gif)$/i.test(mime))continue;
 const step=e===1||e===2?2:1;while(k+step<=a.length){if(a[k]===0&&(step===1||a[k+1]===0)){k+=step;break;}k+=step;}
 if(k<a.length&&(!result.cover||type===3)){result.cover=new Blob([a.slice(k)],{type:mime});front=type===3;}
 }
 return result;
}

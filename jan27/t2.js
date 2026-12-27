const stop=typeof window.__stop!='undefined'&&window.__stop;
const w=ms=>new Promise(r=>setTimeout(r,ms));
const until=async(f,ms,n)=>{const t=Date.now();while(Date.now()-t<ms){const v=f();if(v)return v;await w(300)}throw new Error('timeout '+n)};
const S=window.__s={i,step:'start',err:null};
const M=['January','February','March','April','May','June','July','August','September','October','November','December'];
const near=(txt)=>{const t=[...document.querySelectorAll('*')].filter(e=>e.children.length==0&&e.textContent.trim()==txt).pop();if(!t)return null;let p=t;for(let k=0;k<6;k++){p=p.parentElement;const s=p.querySelector('.Switch__content');if(s)return s}};
const boxOf=txt=>[...document.querySelectorAll('label.Checkbox__root')].find(l=>{const c=l.closest('.text-container');return c&&c.textContent.trim().startsWith(txt)});
try{
 const q=(await(await fetch('https://omarabouelatta5-tech.github.io/khaam-sinai-media/jan27/q.json')).json())[i]; S.date=q.date;
 const b=await(await fetch(q.url)).blob(); if(b.type.indexOf('video')<0||b.size<100000)throw new Error('bad blob');
 S.step='inject';
 const inp=await until(()=>document.querySelector('input[type=file]'),20000,'input');
 const d=new DataTransfer();d.items.add(new File([b],'khaam-'+q.date+'.mp4',{type:'video/mp4'}));inp.files=d.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
 await until(()=>/Uploaded/.test(document.body.innerText),90000,'uploaded');
 const ed=await until(()=>document.querySelector('.public-DraftEditor-content'),20000,'editor');
 await w(2500); S.step='caption';
 const nz=x=>x.replace(/\s+/g,'');
 for(let k=0;k<5;k++){const e2=document.querySelector('.public-DraftEditor-content');e2.focus();await w(300);const r=document.createRange();r.selectNodeContents(e2);const se=getSelection();se.removeAllRanges();se.addRange(r);document.dispatchEvent(new Event('selectionchange'));await w(1200);
 const c=new DataTransfer();c.setData('text/plain',q.cap);
 e2.dispatchEvent(new ClipboardEvent('paste',{clipboardData:c,bubbles:true,cancelable:true}));await w(2000);S.tries=k+1;
 if(nz(document.querySelector('.public-DraftEditor-content').innerText)==nz(q.cap))break;}
 S.step='schedule';
 document.querySelector('input[value=schedule]').click();
 const dt=await until(()=>document.querySelector('[aria-label="Select date"]'),8000,'date');
 const [Y,m,D]=q.date.split('-').map(Number);
 for(let k=0;k<6&&!document.querySelector('.DatePicker__grid');k++){document.querySelector('[aria-label="Select date"]').click();await w(2500)}await until(()=>document.querySelector('.DatePicker__grid'),5000,'grid');
 for(let k=0;k<3;k++){const mo=document.querySelector('.DatePicker__titleMonth').textContent.trim(),yr=document.querySelector('.DatePicker__titleYear').textContent.trim();if(mo==M[m-1]&&yr==String(Y))break;document.querySelector('[aria-label="Next month"]').click();await w(600)}
 const day=[...document.querySelectorAll('.DatePicker__day')].find(e=>new RegExp(', '+M[m-1]+' '+D+'(st|nd|rd|th), '+Y+'$').test(e.getAttribute('aria-label')));
 if(!day||day.dataset.disabled=='true')throw new Error('day n/a');day.click();await w(700);
 const tm=document.querySelector('[aria-label="Select time"]');for(let k=0;k<6&&!document.querySelector('.TimePicker__panel');k++){document.querySelector('[aria-label="Select time"]').click();await w(2500)}await until(()=>document.querySelector('.TimePicker__panel'),5000,'time');
 document.querySelector('[aria-label="Hours 22"]').click();await w(700);document.querySelector('[aria-label="Minutes 30"]').click();await w(700);
 document.body.click();
 S.step='disclose';
 const more=[...document.querySelectorAll('*')].filter(e=>e.children.length<=1&&e.textContent.trim()=='Show more').pop();if(more)more.click();await w(800);
 const sw=near('Disclose post content');if(sw.getAttribute('aria-checked')!='true'){(sw.querySelector('input')||sw).click();await w(800)}
 const yb=await until(()=>boxOf('Your brand'),6000,'brand');if(yb.dataset.checked!='true'){yb.click();await w(500)}
 S.step='cover';
 if(q.cover){const cb=await(await fetch(q.cover)).blob();const co=await until(()=>document.querySelector('.cover-container img'),20000,'cimg');S.c0=co.src.slice(-40);
 document.querySelector('.edit-container').click();const ci=await until(()=>document.querySelector('input[type=file][accept*=image]'),10000,'cinput');await w(1500);
 const cd=new DataTransfer();cd.items.add(new File([cb],'cover.jpg',{type:'image/jpeg'}));ci.files=cd.files;ci.dispatchEvent(new Event('change',{bubbles:true}));await w(8000);
 if(stop)return;
 [...document.querySelectorAll('[role=dialog] button,.Dialog__content button')].find(b=>b.textContent.trim()=='Save').click();
 await until(()=>!document.querySelector('.Dialog__content'),25000,'csave');await w(1500);S.c1=document.querySelector('.cover-container img').src.slice(-40);S.cov=S.c0!=S.c1;
 try{const bm=await createImageBitmap(await(await fetch(document.querySelector('.cover-container img').src)).blob());const cv=document.createElement('canvas');cv.width=30;cv.height=40;const g=cv.getContext('2d');g.drawImage(bm,0,0,30,40);const px=g.getImageData(0,0,30,40).data;let a=0,b2=0,n=0;for(let k=0;k<px.length;k+=4){const v=(px[k]+px[k+1]+px[k+2])/3;a+=v;b2+=v*v;n++}S.sd=Math.round(Math.sqrt(b2/n-(a/n)**2));if(S.sd<6)S.cov=false}catch(e){S.sd='x '+e}}
 S.step='verify';
 const norm=s=>s.replace(/\s+/g,'');
 const chk={date:dt.innerText.trim(),time:tm.innerText.trim(),cap:norm(document.querySelector('.public-DraftEditor-content').innerText)==norm(q.cap),brand:boxOf('Your brand').dataset.checked,other:boxOf('Branded content').dataset.checked,vis:/Everyone/.test(document.body.innerText)};
 S.chk=chk;
 const want=M[m-1].slice(0,3)+' '+D+', '+Y;
 S.ok=chk.date==want&&chk.time=='22:30'&&chk.cap&&chk.brand=='true'&&chk.other!='true'&&(!q.cover||S.cov);
 const btn=document.querySelector('[data-e2e=post_video_button]');S.btn=btn.innerText+'|'+btn.disabled;
 S.step='ready';
 if(go&&S.ok){btn.click();S.step='clicked';await until(()=>!/upload/.test(location.pathname)||/Continue to post|Post now|Are you sure/i.test(document.body.innerText),30000,'after');S.step='done';S.loc=location.pathname;}
}catch(e){S.err=String(e)}

const P={eden:['#ffe9a8','#a6dba0'],tree:['#f7d794','#6fb38a'],dusk:['#3b2b57','#b0645e'],gate:['#2a1618','#e0782b'],wild:['#232a4a','#8a6070'],dawn:['#ffd9b3','#9cc7a6']};
const MOOD={eden:'eden',tree:'eden',dusk:'dusk',wild:'dusk',gate:'gate',dawn:'dawn'};
function tr(x,y,s,c){return `<g class="sway" style="animation-delay:${x%3}s"><rect x="${x-3*s}" y="${y-30*s}" width="${6*s}" height="${30*s}" fill="#6b4a2b"/><circle cx="${x}" cy="${y-42*s}" r="${24*s}" fill="${c}"/><circle cx="${x-14*s}" cy="${y-32*s}" r="${16*s}" fill="${c}"/><circle cx="${x+14*s}" cy="${y-32*s}" r="${16*s}" fill="${c}"/></g>`}
function fig(k,clo,op){
 const K=k.toUpperCase(),x=K=='A'?125:275,eve=K=='E';
 const tone=eve?'#d9a273':'#c98f5f',hair=eve?'#5a2f1a':'#3b2616';
 let s=`<g class="bob" style="animation-delay:${eve?1.3:0}s" opacity="${op}">`;
 if(eve)s+=`<ellipse cx="${x}" cy="150" rx="21" ry="38" fill="${hair}"/>`;
 s+=`<path d="M${x-19} 215 Q${x-22} 150 ${x} 143 Q${x+22} 150 ${x+19} 215Z" fill="${tone}"/><circle cx="${x}" cy="125" r="14" fill="${tone}"/><path d="M${x-15} 125 Q${x} 96 ${x+15} 125 Q${x} 113 ${x-15} 125Z" fill="${hair}"/><circle cx="${x-5}" cy="127" r="1.5" fill="#2b1a0e"/><circle cx="${x+5}" cy="127" r="1.5" fill="#2b1a0e"/>`;
 if(clo==0)s+=`<path d="M${x-19} 182 L${x+19} 182 L${x+16} 206 L${x-16} 206Z" fill="#4f9a58" opacity=".92"/>`;
 else if(clo==1)s+=`<path d="M${x-20} 175 L${x+20} 175 L${x+17} 208 L${x-17} 208Z" fill="#3f7d43" stroke="#2c5a30"/>`;
 else s+=`<path d="M${x-20} 152 L${x+20} 152 L${x+21} 215 L${x-21} 215Z" fill="#8a5a3a"/>`;
 return s+'</g>';
}
function scene(bg,ch,clo){
 const p=P[bg],dark=['dusk','gate','wild'].includes(bg),leaf=dark?'#3f4a35':'#5aa860';
 let s=`<svg viewBox="0 -60 400 300" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="fg"><stop offset="0" stop-color="#ffb347" stop-opacity=".9"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient></defs><rect y="-60" width="400" height="300" fill="url(#sk)"/>`;
 if(dark)for(let i=0;i<34;i++)s+=`<circle class="tw" style="animation-delay:${i%5*.6}s" cx="${(i*83)%400}" cy="${(i*47)%130-50}" r="${i%3?.8:1.4}" fill="#fff" opacity=".8"/>`;
 else s+=`<g class="drift" fill="#fff" opacity=".7"><ellipse cx="70" cy="-10" rx="38" ry="9"/><ellipse cx="95" cy="-16" rx="22" ry="8"/><ellipse cx="250" cy="20" rx="44" ry="10"/><ellipse cx="275" cy="13" rx="24" ry="8"/></g>`;
 s+=`<circle class="pulse" cx="310" cy="62" r="70" fill="url(#gl)" opacity=".5"/><circle cx="310" cy="62" r="26" fill="${dark?'#f2c9a0':'#fff6cf'}"/>`;
 s+=`<path d="M0 170 Q90 120 200 165 T400 150 L400 240 L0 240Z" fill="${leaf}" opacity=".7"/><path d="M0 195 Q120 165 240 190 T400 180 L400 240 L0 240Z" fill="${leaf}"/>`;
 if(bg=='eden'||bg=='dawn')s+=`<path d="M300 240 Q250 205 330 190 T400 185 L400 200 Q340 205 330 215 T340 240Z" fill="#7cc4e0" opacity=".8"/>`;
 if(bg=='eden'||bg=='dusk'||bg=='dawn')s+=tr(35,200,1.1,leaf)+tr(375,205,1,leaf);
 if(bg=='tree'||bg=='dusk'){
  s+=`<g class="sway"><rect x="190" y="95" width="20" height="120" fill="#6b4a2b"/><circle cx="200" cy="70" r="52" fill="${leaf}"/><circle cx="160" cy="95" r="32" fill="${leaf}"/><circle cx="240" cy="95" r="32" fill="${leaf}"/></g>`;
  if(bg=='tree')s+=`<circle class="pulse" cx="200" cy="85" r="30" fill="url(#gl)"/>`+[[185,70],[215,64],[200,95],[170,92],[232,90]].map(f=>`<circle cx="${f[0]}" cy="${f[1]}" r="6" fill="#d8322b"/><circle cx="${f[0]-2}" cy="${f[1]-2}" r="1.8" fill="#fff" opacity=".6"/>`).join('');
 }
 if(bg=='gate')s+=`<circle class="pulse" cx="200" cy="140" r="90" fill="url(#fg)"/><rect x="164" y="70" width="14" height="145" fill="#3a2a22"/><rect x="222" y="70" width="14" height="145" fill="#3a2a22"/><path d="M164 72 Q200 30 236 72" fill="none" stroke="#3a2a22" stroke-width="12"/><g class="pulse"><path d="M200 60 L190 110 L210 130 L190 170 L210 215" fill="none" stroke="#ffd36b" stroke-width="5" stroke-linejoin="round"/><path d="M200 60 L190 110 L210 130 L190 170 L210 215" fill="none" stroke="#fff6cf" stroke-width="1.6"/></g>`;
 if(bg=='wild')s+=`<path d="M0 215 Q100 190 200 205 T400 200" fill="none" stroke="#5a3d2b" stroke-width="3"/>`+[60,150,250,340].map(x=>`<path d="M${x} 215 l-8 -22 m8 22 l2 -26 m-2 26 l10 -18" stroke="#3a2a22" stroke-width="2" fill="none"/>`).join('');
 if(ch.includes('G'))s+=`<polygon class="pulse" points="200,-60 130,215 270,215" fill="url(#gl)" opacity=".8"/>`;
 for(const c of ch){if(c=='G')continue;
  if(c=='S')s+=`<g class="sway"><path d="M214 214 Q172 204 208 178 Q240 156 204 132 Q178 112 206 92" fill="none" stroke="#5b7a2e" stroke-width="11" stroke-linecap="round"/><circle cx="208" cy="90" r="9" fill="#6a8c36"/><circle cx="212" cy="88" r="1.8" fill="#111"/><path d="M216 92 l9 2 m-9 -2 l8 5" stroke="#c0392b" stroke-width="1.2"/></g>`;
  else if(c=='F')s+=`<circle cx="257" cy="172" r="7" fill="#d8322b"/><path d="M257 165 q5 -6 9 -3" stroke="#3f7d43" stroke-width="2" fill="none"/>`;
  else s+=fig(c,clo,c==c.toLowerCase()?.45:1);
 }
 return s+'</svg>';
}
const N={
title:{title:1,bg:'eden',c:['A','E'],t:'Walk through the garden with Adam and Eve and choose how their story unfolds. The main path follows Genesis; some endings imagine what might have been. Sound on is recommended.'},
start:{bg:'eden',c:['A','E'],who:'Narrator',nar:1,t:'In the beginning, God planted a garden in Eden and set there the man He had formed from the dust. From the man’s side He made a woman, and she was called Eve. They were without shame, and the garden was theirs.',n:'g1'},
g1:{bg:'eden',c:['A','E'],who:'Narrator',nar:1,t:'Every tree was given to them for food, save one. In the middle of the garden stood the tree of the knowledge of good and evil.',n:'g2'},
g2:{bg:'tree',c:['A','E','G'],who:'God',t:'“Of every tree of the garden you may freely eat. But of the tree of the knowledge of good and evil you shall not eat, for in the day you eat of it you shall surely die.”',n:'g3'},
g3:{bg:'eden',c:['A','E'],who:'Eve',t:'“Adam, the light rests on everything here. Why do you think He gave us only one command?”',as:'Adam',ch:[{t:'“Because He loves us. His word is enough.”',f:{res:1},n:'s1'},{t:'“I wonder what is so special about that tree.”',f:{pride:1},n:'s1'}]},
s1:{bg:'tree',c:['E','S'],who:'Serpent',t:'“Did God really say, ‘You shall not eat of any tree of the garden’?”',n:'s2'},
s2:{bg:'tree',c:['E','S'],who:'Narrator',nar:1,t:'The serpent has twisted His words. How will Eve answer?',as:'Eve',ch:[{t:'“We may eat from every tree but one. God said, ‘You shall not eat it, nor touch it, lest you die.’”',f:{res:1},n:'s3'},{t:'“Why would He keep anything good from us?”',f:{pride:1},n:'s3'}]},
s3:{bg:'tree',c:['E','S'],who:'Serpent',t:'“You will not surely die. God knows that when you eat of it your eyes will be opened, and you will be like God, knowing good and evil.”',as:'Eve',ch:[{t:'“I will not listen. Be silent, serpent.”',f:{res:1},n:'refuse'},{t:'Gaze at the fruit. It is so beautiful.',f:{pride:1},n:'s4'}]},
refuse:{bg:'tree',c:['E','A'],who:'Narrator',nar:1,t:s=>s.res>=3?'Eve turned away, and the serpent’s words lost their hold. Adam’s hand found hers.':'Eve turned away, but the whisper clung to her, and she looked back.',n:s=>s.res>=3?'endKept':'s4'},
s4:{bg:'tree',c:['E','S'],who:'Narrator',nar:1,t:'The woman saw that the tree was good for food, a delight to the eyes, and desirable to make one wise.',as:'Eve',ch:[{t:'Reach out and take the fruit.',f:{pride:1},n:'eat'},{t:'Run to Adam and cling to him.',f:{res:1},n:s=>s.res>=4?'endKept':'eat'}]},
eat:{bg:'tree',c:['E','A','F'],who:'Narrator',nar:1,t:'She took of its fruit and ate. Then she held it out to her husband, who was beside her.',n:'eat2'},
eat2:{bg:'tree',c:['E','A','F'],who:'Eve',t:'“Adam… eat. Please.”',as:'Adam',ch:[{t:'Eat with her.',n:'opened'},{t:'Eat, so she does not face this alone.',f:{love:1},n:'opened'}]},
opened:{bg:'dusk',c:['A','E'],clo:1,who:'Narrator',nar:1,t:'Then the eyes of both were opened, and they knew that they were naked. Shame entered the garden for the first time, and they sewed fig leaves together.',n:'regret'},
regret:{bg:'dusk',c:['A','E'],clo:1,who:'Eve',t:'“What have we done?”',n:'hide'},
hide:{bg:'dusk',c:['a','e','G'],clo:1,who:'Narrator',nar:1,t:'They heard the sound of the LORD God walking in the garden in the cool of the day, and they hid among the trees.',n:'ask'},
ask:{bg:'dusk',c:['A','E','G'],clo:1,who:'God',t:'“Where are you? Have you eaten of the tree I commanded you not to eat?”',as:'Adam',ch:[{t:'“The woman You gave me, she gave me fruit, and I ate.”',f:{blame:1},n:'askE'},{t:'“I ate. The fault is mine.”',f:{conf:1},n:'askE'}]},
askE:{bg:'dusk',c:['A','E','G'],clo:1,who:'God',t:'“Woman, what is this you have done?”',as:'Eve',ch:[{t:'“The serpent deceived me, and I ate.”',f:{blame:1},n:'curse'},{t:'“I was deceived, yet I chose. I ate. Forgive me.”',f:{conf:1},n:'curse'}]},
curse:{bg:'dusk',c:['G'],who:'God',t:'“Because you have done this, cursed are you. I will put enmity between you and the woman, between your offspring and hers. He shall bruise your head, and you shall bruise his heel.”',n:'toil'},
toil:{bg:'dusk',c:['A','E','G'],clo:1,who:'God',t:'“Eve, your sorrow in bearing children will be great. Adam, you will toil in the ground, until you return to the dust from which you were taken.”',n:'garb'},
garb:{bg:'dusk',c:['A','E','G'],clo:2,who:'Narrator',nar:1,t:'Adam called his wife Eve, because she would be the mother of all the living. And the LORD God made garments of skins for them, and clothed them.',n:'gate'},
gate:{bg:'gate',c:['A','E'],clo:2,who:'Narrator',nar:1,t:'Then He sent them out of Eden. At the east of the garden He placed cherubim and a flaming sword that turned every way, to guard the way to the tree of life.',n:s=>s.conf>=2?'endGrace':(s.conf==1||s.love>0)?'endTogether':'endEast'},
endKept:{end:1,tag:'Alternate ending, beyond the text of Genesis',title:'The Garden Kept',bg:'eden',c:['A','E','G'],t:'Eve turned from the tree and Adam took her hand. When evening came they heard the LORD walking in the garden, and they did not hide. Some stories are told by what we choose not to do.'},
endEast:{end:1,title:'East of Eden',bg:'wild',c:['A','E'],clo:2,t:'They walked out apart, each holding the other to blame. Yet the garments of skin on their shoulders were a mercy neither had earned, and the world ahead was wide, and cold, and theirs.'},
endGrace:{end:1,title:'Garments of Grace',bg:'dawn',c:['A','E'],clo:2,t:'They did not hide the truth, and the truth did not destroy them. They left carrying a promise: one of Eve’s children would crush the serpent’s head. Adam knew his wife, and she bore a son.'},
endTogether:{end:1,title:'Hand in Hand',bg:'dawn',c:['A','E'],clo:2,t:'Whatever they had lost, they had not lost each other. At the edge of the garden Adam reached for Eve’s hand, and together they stepped into the unknown.'}
};
const ENDS=['endKept','endEast','endGrace','endTogether'];
let S,found=[],cur,T,typing=false,full='',after=null,tel=null;
const $=id=>document.getElementById(id),res=v=>typeof v=='function'?v(S):v;
/* audio */
let ac,master,pads=[],arpT,on=true,mood='';
const M={eden:[130.8,196,261.6,329.6,392],dusk:[110,164.8,220,261.6,329.6],gate:[73.4,110,146.8,174.6,220],dawn:[87.3,130.8,174.6,220,261.6]};
const SC={eden:[523,587,659,784,880],dusk:[440,523,587,659,784],gate:[293,349,440,523],dawn:[349,392,440,523,659]};
function audio(){if(ac){ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=on?.5:0;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;master.connect(lp);lp.connect(ac.destination);ac.resume();setMood(MOOD[cur.bg])}catch(e){ac=null}}
function note(f,v){if(!ac||ac.state!='running')return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.6,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+2.2);o.connect(g);g.connect(master);o.start(t);o.stop(t+2.3)}
function setMood(m){if(!ac||m==mood)return;mood=m;const t=ac.currentTime;pads.forEach(p=>{p.g.gain.setTargetAtTime(0,t,1.2);setTimeout(()=>{try{p.o.stop();p.o2.stop()}catch(e){}},7000)});
 pads=M[m].map((f,i)=>{const g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(.16,t,2);const o=ac.createOscillator(),o2=ac.createOscillator();o.type='sine';o2.type='triangle';o.frequency.value=f*2;o2.frequency.value=f*2.008;o.connect(g);o2.connect(g);g.connect(master);o.start();o2.start();return{o,o2,g}});
 clearInterval(arpT);arpT=setInterval(()=>note(SC[m][Math.random()*SC[m].length|0]),2300)}
/* particles */
function particles(){const f=$('fx');f.innerHTML='';for(let i=0;i<16;i++){const e=document.createElement('i');e.className='p';const st=e.style;st.left=Math.random()*100+'%';st.setProperty('--s',(2+Math.random()*4)+'px');st.setProperty('--d',(7+Math.random()*8)+'s');st.setProperty('--dl',(-Math.random()*12)+'s');st.setProperty('--x',(Math.random()*80-40)+'px');f.appendChild(e)}}
/* flow */
function start(){S={res:0,pride:0,love:0,blame:0,conf:0};go('title')}
function go(id){
 cur=N[id];cur.id=id;
 if(cur.end&&!found.includes(id))found.push(id);
 const m=MOOD[cur.bg];$('scene').dataset.mood=m;
 $('art').innerHTML=scene(cur.bg,cur.c,cur.clo||0);
 setMood(m);
 $('found').textContent='Endings '+found.length+'/'+ENDS.length;
 const b=$('body'),p=$('panel');b.innerHTML='';p.className='';p.scrollTop=0;
 const el=(t,c,x,par)=>{const e=document.createElement(t);if(c)e.className=c;e.textContent=x||'';(par||b).appendChild(e);return e};
 const text=res(cur.t);
 if(cur.title||cur.end){
  if(cur.title){el('h1','','EDEN');el('div','tag','Adam and Eve · Genesis 2–3')}
  else{if(cur.tag)el('div','tag',cur.tag);el('h1','',cur.title);h=b.lastChild;h.style.fontSize='1.6rem'}
  tel=el('div','',text);tel.id='txt';
  if(cur.end)el('div','tag','Ending '+found.length+' of '+ENDS.length+' found').style.marginTop='8px';
  const bt=el('button','b c',cur.title?'Begin':'Play again');bt.onclick=()=>{note(660,.5);if(cur.title){audio();go('start')}else start()};
  p.className='ch';typing=false;return;
 }
 const w=el('div','sp-'+cur.who,cur.who);w.id='who';
 tel=el('div',cur.nar?'narr':'',' ');tel.id='txt';
 full=text;
 after=()=>{
  if(cur.ch){p.className='ch';if(cur.as)el('div','as','Choose as '+cur.as);
   cur.ch.forEach((c,i)=>{const bt=el('button','b',c.t);bt.style.animationDelay=i*.12+'s';bt.onclick=()=>choose(c)})}
  else el('div','go','Continue ▸');
 };
 type();
}
function type(){let i=0;typing=true;clearInterval(T);T=setInterval(()=>{i+=1;tel.textContent=full.slice(0,i);if(i>=full.length)finish()},22)}
function finish(){clearInterval(T);tel.textContent=full;if(typing){typing=false;after&&after()}}
function choose(c){note(587,.5);for(const k in c.f)S[k]+=c.f[k];go(res(c.n))}
function advance(){if(!cur||cur.title||cur.end)return;if(typing){finish();return}if(!cur.ch)go(res(cur.n))}
$('panel').addEventListener('click',e=>{if(e.target.tagName!='BUTTON')advance()});
$('art').addEventListener('click',advance);
$('snd').onclick=()=>{on=!on;$('snd').style.opacity=on?1:.45;if(ac){ac.resume();master.gain.setTargetAtTime(on?.5:0,ac.currentTime,.2)}};
$('rst').onclick=start;
document.addEventListener('keydown',e=>{
 if((e.key=='Enter'||e.key==' ')&&document.activeElement.tagName!='BUTTON'){e.preventDefault();advance()}
 const n=parseInt(e.key);if(n&&cur&&cur.ch&&!typing&&cur.ch[n-1])choose(cur.ch[n-1]);
});
document.addEventListener('pointerdown',()=>{if(ac&&ac.state!='running')ac.resume()});
particles();start();

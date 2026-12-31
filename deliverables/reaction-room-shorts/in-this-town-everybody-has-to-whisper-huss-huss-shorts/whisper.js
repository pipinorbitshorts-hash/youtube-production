import VO from './whisper.vo.json';
import {THREE,m,sph,cyl,makeWorld,poop,finish,clamp,lerp,ease} from './lib.js';
import {cast,street,spots} from './kit.js';
const Wd=makeWorld(VO,{gap:.45}),{S,look,starts:T,durs:D,snd,dur}=Wd;const s=Math.sin;
street(S,0);
const{me,town,mayor,all}=cast(S,{shirt:'#7ae582',hair:'#a0481f'});
const p=poop(S,.9),bal=new THREE.Group();S.add(bal);const b=sph(.75,m('#ff4d6d',{roughness:.2}),[0,0,0],bal);b.scale.y=1.2;cyl(.025,.025,1.4,m('#ffffff'),[0,-1.6,0],bal);
snd(.3,'pop',.5);snd(T[1]+D[1]*.6,'rise',.5,1);snd(T[5]+D[5]*.7,'squeak',.7);snd(T[6],'alert',.5);snd(T[7]+.1,'rise',.6,1.4);snd(T[8]+.1,'step',.6);snd(T[8]+.5,'step2',.6);snd(T[8]+.9,'step',.6);snd(T[9]+D[9]*.55,'snap',1);snd(T[9]+D[9]*.55,'bigthud',.6);snd(T[10]+D[10]*.6,'rise',.5,1);
const meta={speed:0.98,title:"In This Town, Everybody Has to Whisper 🎈 huss huss #Shorts",channel:'Reaction Room Shorts',description:"Talk loud and a balloon takes your voice. Then Grace stepped in something. An original animated blocky story. Could you whisper all day?",tags:['inthistown','huss','story','funny','whisper','shorts'],thumbAt:.6,thumbText:'*NO*\nYELLING'};
finish(Wd,VO,meta,[{style:'playful',t0:0,t1:dur,g:.35}],({i,u,lt,t})=>{
  all.forEach(a=>a.g.visible=false);p.visible=bal.visible=false;
  const crowd=(face='flat')=>town.forEach((a,k)=>a.set(spots[k][0],0,spots[k][1],{pose:'idle',t:t*.6+k*.4,face}));
  const balloon=(x,y,z,k=1)=>{bal.visible=true;bal.position.set(x+s(t*2)*.15,y,z);bal.scale.setScalar(k)};
  if(i===0){crowd();look([u*1.5-.7,3,12-u*2],[0,1.7,0])}
  else if(i===1){crowd('shock');town[1].set(0,0,-.2,{pose:'cheer',t,face:'happy'});const q=clamp((u-.4)*1.7);balloon(0,2.6+q*3,.2,.3+Math.min(q*3,1)*.7);look([0,3.5,12],[0,2.6+q,0])}
  else if(i===2){me.set(0,0,1,{pose:'cheer',t,face:'happy'});look([0,2.5,8-u*2],[0,1.8,1])}
  else if(i===3){me.set(-.8,0,1,{ry:.6,pose:'walk',t:t*.6,face:'flat'});town[0].set(1,0,1,{ry:-.6,pose:'idle',t,face:'flat'});look([0,2.6,9],[0,1.5,1])}
  else if(i===4){me.set(0,0,1.2,{pose:'idle',t,face:'grit'});look([0,2.3,6-u],[0,2,1])}
  else if(i===5){const q=clamp(u*1.4);me.set(lerp(-2,0,q),0,1.2,{ry:q<1?.8:0,pose:q<1?'walk':'idle',t,face:q<1?'flat':'shock'});p.visible=true;p.position.set(.2,0,1.5);p.scale.set(.9,q<1?.9:.45,.9);look([0,3,8.5],[0,1.1,1])}
  else if(i===6){me.set(0,0,1.2,{pose:'cheer',t:t*3,face:'shock'});p.visible=true;p.position.set(.2,0,1.5);p.scale.set(1,.45,1);look([s(t*50)*.1,2.4,5],[0,2.1,1.2])}
  else if(i===7){me.set(-.6,0,1.2,{pose:'idle',t,face:'shock'});balloon(.5,2.6+ease.in(u)*4.5,1.2);look([0,3,10],[0,2.2+u*3,1])}
  else if(i===8){const x=lerp(-3,2,u);me.set(x,0,1.5,{ry:1.3,pose:'walk',t:t*2,face:'grit'});balloon(x+1.6,4.2,1.2);look([x,3.5,12],[x+.5,2.5,0])}
  else if(i===9){mayor.set(.8,0,1,{pose:'idle',t,face:u>.55?'shock':'flat'});if(u<.55)balloon(lerp(-2,.2,u/.55),3,1);look([0,2.8,8.5],[0,2,1])}
  else if(i===10){mayor.set(0,0,1.2,{pose:'cheer',t:t*3,face:'shock'});const q=clamp((u-.55)*2.2);if(q>0)balloon(.9,2.5+q*4,1.2);look([0,3,9],[0,2.3+q,1])}
  else{crowd('happy');me.set(0,0,1.6,{pose:'idle',t,face:'happy'});mayor.set(1.7,0,1.2,{pose:'tired',t,face:'grit'});look([0,3,12-u*2],[0,1.7,0])}
});

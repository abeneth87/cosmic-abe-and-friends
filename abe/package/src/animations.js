/**
 * Abe: Prince of Cosmos — procedural animation library
 * ----------------------------------------------------
 * Every animation is a function  fn(pose, phase, settings)  that fills a pose for
 * a phase in [0,1). Nothing here touches three.js objects: the controller in
 * abe-character.js turns poses into bone rotations.
 *
 * POSE FORMAT (all angles in radians, Euler order XYZ, relative to the rest pose
 * where the character stands straight, arms hanging, facing +Z, Y up):
 *   pose.root            [x,y,z] offset of the Hips from rest (metres)
 *   pose.<Joint>         [x,y,z] rotation of that joint (see JOINTS)
 *   pose.LeftFingers / RightFingers   finger curl, 0 = open, ~1.4 = fist
 *
 * SIGN CHEAT-SHEET
 *   UpLeg.x < 0  leg swings forward          Leg.x > 0     knee bends
 *   Arm.z  > 0  left arm raises sideways    Arm.z  < 0    right arm raises sideways
 *   Arm.x  < 0  arm swings forward / up     ForeArm.x < 0 elbow bends (hand forward)
 *   Spine.x > 0 lean forward                Head.y > 0    look to the character's left
 *   Hips.y      turn the whole body          root[1] < 0   lower the hips
 *
 * settings: { amp: intensity multiplier (1 = normal), arm: extra arm spacing (radians) }
 */
const PI = Math.PI;

export const JOINTS = ['Hips','Spine','Spine1','Neck','Head','LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot'];

// ---------- pose helpers (use these when writing new animations)
export function newPose(){ const p={ root:[0,0,0], LeftFingers:0, RightFingers:0 }; for (const j of JOINTS) p[j]=[0,0,0]; return p; }
export function add(p,j,x=0,y=0,z=0){ const a=p[j]; a[0]=(a[0]||0)+x; a[1]=(a[1]||0)+y; a[2]=(a[2]||0)+z; }
export function armsRest(p,s,extra=0){
  const o=0.13+s.arm+extra;
  add(p,'LeftArm',0.03,0,o); add(p,'RightArm',0.03,0,-o);
  add(p,'LeftForeArm',-0.18); add(p,'RightForeArm',-0.18);
  p.LeftFingers+=0.35; p.RightFingers+=0.35;
}
export function crouch(p,dy){ if (dy<=0) return; const L=0.59; const h=Math.acos(Math.max(0.2,Math.min(1,(L-dy)/L)));
  for (const s of ['Left','Right']){ add(p,s+'UpLeg',-h); add(p,s+'Leg',2*h); add(p,s+'Foot',-h); } p.root[1]-=dy; }
export function plant(p,dx,roll=0){ const b=-dx/0.6; for (const s of ['Left','Right']){ add(p,s+'UpLeg',0,0,b-roll); add(p,s+'Foot',0,0,-b); } p.root[0]+=dx; add(p,'Hips',0,0,roll); }
export const sm = u => u*u*(3-2*u);
export function keyed(p, ph, keys, base={}){
  let i=0; while (i<keys.length-2 && ph>=keys[i+1][0]) i++;
  const [t0,k0]=keys[i], [t1,k1]=keys[i+1];
  const u = sm(Math.max(0,Math.min(1,(ph-t0)/((t1-t0)||1))));
  const names = new Set([...Object.keys(base),...Object.keys(k0),...Object.keys(k1)]);
  const get = (k,n) => k[n]!==undefined ? k[n] : base[n];
  let cr=0;
  for (const n of names){
    const a=get(k0,n), b=get(k1,n);
    if (typeof (a??b) === 'number'){ const v=(a??0)+((b??0)-(a??0))*u; if (n==='crouch') cr=v; else p[n]+=v; }
    else { const A=a||[], B=b||[], t=p[n]; for (let c=0;c<3;c++) t[c]=(t[c]||0)+(A[c]??0)+((B[c]??0)-(A[c]??0))*u; }
  }
  crouch(p,cr);
}


// ---------- the library
export const ANIMATIONS = [
 { id:'tpose', name:'T-Pose', cat:'Reference', dur:2, thumb:0, desc:'Neutral bind pose for rigging and retargeting.',
   fn(p){ p.LeftArm=[0,0,PI/2-0.03]; p.RightArm=[0,0,-PI/2+0.03]; p.LeftFingers=p.RightFingers=0.05; } },
 { id:'idle', name:'Breathing Idle', cat:'Idle', dur:4, thumb:.25, desc:'Relaxed standing loop with soft breathing and weight shift.',
   fn(p,ph,s){ const w=ph*2*PI, b=Math.sin(w), A=s.amp; armsRest(p,s,0.025*b*A);
     add(p,'Spine',0.025*b*A); add(p,'Spine1',0.02*b*A); add(p,'Neck',-0.02*b*A);
     add(p,'Head',0.03*Math.sin(w+1)*A, 0.07*Math.sin(w)*A, 0.03*Math.sin(2*w)*A);
     const sw=0.014*Math.sin(w)*A; plant(p,sw, 0.015*Math.sin(w)*A); add(p,'Spine',0,0,-0.025*Math.sin(w)*A);
     p.root[1]-=0.004*(1+b)*A; } },
 { id:'happy', name:'Happy Idle', cat:'Idle', dur:2, thumb:.25, desc:'Bouncy, cheerful idle with a head bob.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp, bo=(1-Math.cos(2*w))/2; armsRest(p,s,0.05);
     crouch(p,0.028*bo*A); plant(p,0.03*Math.sin(w)*A, 0.05*Math.sin(w)*A);
     add(p,'Spine',0,0.05*Math.sin(w)*A,-0.09*Math.sin(w)*A); add(p,'Head',-0.06*bo*A,0,0.12*Math.sin(w)*A);
     add(p,'LeftArm',0.18*Math.sin(w)*A); add(p,'RightArm',-0.18*Math.sin(w)*A); p.LeftFingers+=0.25; p.RightFingers+=0.25; } },
 { id:'wave', name:'Waving', cat:'Gesture', dur:1.4, thumb:.25, desc:'Friendly hello wave, just like the character sheet.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp; armsRest(p,s);
     p.RightArm=[-0.25,0,-1.15-s.arm*0.3]; p.RightForeArm=[0,0,-1.85+0.4*Math.sin(w)*A]; p.RightHand=[0,-PI/2,0.1*Math.sin(w+0.6)*A]; p.RightFingers=0.04;
     add(p,'Spine',0,0.08,0.04*Math.sin(w)*A); add(p,'Head',0.02,-0.1,-0.09+0.04*Math.sin(w)*A); plant(p,0.012*Math.sin(w)*A); } },
 { id:'walk', name:'Walking', cat:'Locomotion', dur:1.1, dist:0.85, thumb:.25, desc:'Casual kid walk cycle. Toggle “In place” to keep him centred.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp, sw=Math.sin(w), cw=Math.cos(w), st=0.38*A;
     add(p,'LeftUpLeg',-st*sw); add(p,'RightUpLeg',st*sw);
     add(p,'LeftLeg',0.08+0.8*A*Math.pow(Math.max(0,cw),1.5)); add(p,'RightLeg',0.08+0.8*A*Math.pow(Math.max(0,-cw),1.5));
     p.LeftFoot[0]=-(p.LeftUpLeg[0]+p.LeftLeg[0])*0.8; p.RightFoot[0]=-(p.RightUpLeg[0]+p.RightLeg[0])*0.8;
     p.root[1]-=0.036*A*(1-Math.cos(2*w))/2;
     armsRest(p,s); add(p,'LeftArm',0.42*A*sw); add(p,'RightArm',-0.42*A*sw);
     add(p,'LeftForeArm',-0.25*A*Math.max(0,-sw)); add(p,'RightForeArm',-0.25*A*Math.max(0,sw));
     add(p,'Spine',0.04,0.07*sw*A); add(p,'Hips',0,-0.07*sw*A,0.03*cw*A); add(p,'Head',-0.02,-0.04*sw*A); } },
 { id:'run', name:'Running', cat:'Locomotion', dur:0.68, dist:1.55, thumb:.22, desc:'Energetic run with pumping arms and a forward lean.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp, sw=Math.sin(w), st=0.78*A;
     add(p,'LeftUpLeg',-0.15-st*sw); add(p,'RightUpLeg',-0.15+st*sw);
     add(p,'LeftLeg',0.35+1.5*A*Math.pow(Math.max(0,Math.cos(w-7*PI/4)),2));
     add(p,'RightLeg',0.35+1.5*A*Math.pow(Math.max(0,Math.cos(w-3*PI/4)),2));
     p.LeftFoot[0]=-(p.LeftUpLeg[0]+p.LeftLeg[0])*0.55; p.RightFoot[0]=-(p.RightUpLeg[0]+p.RightLeg[0])*0.55;
     p.root[1]+=-0.06+0.065*A*Math.abs(sw);
     add(p,'Spine',0.2*A+0.03*Math.sin(2*w),0.12*sw*A); add(p,'Head',-0.15*A);
     add(p,'LeftArm',0.75*A*sw,0,0.16+s.arm*0.5); add(p,'RightArm',-0.75*A*sw,0,-0.16-s.arm*0.5);
     add(p,'LeftForeArm',-1.45); add(p,'RightForeArm',-1.45); p.LeftFingers=p.RightFingers=1.3; } },
 { id:'jump', name:'Jump', cat:'Locomotion', dur:1.6, thumb:.5, desc:'Crouch, launch, tuck and land.',
   fn(p,ph,s){ armsRest(p,s); const A=s.amp;
     keyed(p,ph,[
       [0,{}],
       [0.22,{crouch:0.16*A, Spine:[0.35*A], Head:[-0.25*A], LeftArm:[0.9*A,0,0.1], RightArm:[0.9*A,0,-0.1]}],
       [0.32,{root:[0,0.06*A,0], LeftArm:[-2.6*A,0,0.25], RightArm:[-2.6*A,0,-0.25], Spine:[-0.1], LeftFoot:[0.5],RightFoot:[0.5]}],
       [0.5,{root:[0,0.34*A,0], LeftUpLeg:[-0.9*A],RightUpLeg:[-0.9*A],LeftLeg:[1.5*A],RightLeg:[1.5*A],LeftFoot:[0.2],RightFoot:[0.2],LeftArm:[-2.4*A,0,0.6],RightArm:[-2.4*A,0,-0.6],Spine:[0.1]}],
       [0.66,{root:[0,0.05*A,0], LeftFoot:[0.3],RightFoot:[0.3], LeftArm:[-1.0*A,0,0.5],RightArm:[-1.0*A,0,-0.5]}],
       [0.76,{crouch:0.13*A, Spine:[0.3*A], LeftArm:[-0.4*A,0,0.35],RightArm:[-0.4*A,0,-0.35]}],
       [1,{}]]); } },
 { id:'jacks', name:'Jumping Jacks', cat:'Sports', dur:0.9, thumb:.5, desc:'Classic warm-up exercise.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp, c=(1-Math.cos(w))/2;
     const o=0.13+s.arm+2.75*c*A; p.LeftArm=[0,0,o]; p.RightArm=[0,0,-o]; p.LeftForeArm=[-0.12]; p.RightForeArm=[-0.12];
     p.LeftFingers=p.RightFingers=0.15; const sp=0.24*c*A;
     add(p,'LeftUpLeg',0,0,sp); add(p,'RightUpLeg',0,0,-sp); add(p,'LeftFoot',0,0,-sp); add(p,'RightFoot',0,0,sp);
     p.root[1]+= -0.6*(1-Math.cos(sp)) + 0.06*A*Math.abs(Math.sin(w)); crouch(p,0.025*(1-Math.abs(Math.sin(w)))*A);
     add(p,'Head',-0.05*c); } },
 { id:'dance', name:'Hip Hop Bounce', cat:'Dance', dur:1.0, thumb:.25, desc:'On-beat bounce with shoulder rolls and arm pumps.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp, b=(1+Math.cos(2*w))/2, sw=Math.sin(w);
     crouch(p,(0.03+0.05*b)*A); plant(p,0.045*sw*A,0.06*sw*A);
     add(p,'Spine',0.08,0.15*sw*A,0); add(p,'Spine1',0,0.05*sw*A,-0.12*sw*A); add(p,'Head',(0.12*b-0.04)*A,-0.1*sw*A,0.1*sw*A);
     add(p,'LeftArm',-0.3-0.55*Math.max(0,sw)*A+0.25*b*A,0,0.35+s.arm*0.5); add(p,'RightArm',-0.3-0.55*Math.max(0,-sw)*A+0.25*b*A,0,-0.35-s.arm*0.5);
     add(p,'LeftForeArm',-1.6); add(p,'RightForeArm',-1.6); p.LeftFingers=p.RightFingers=1.3; } },
 { id:'cheer', name:'Cheering', cat:'Gesture', dur:1.2, thumb:.25, desc:'Arms up victory celebration with little hops.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp, up=2.55+0.18*Math.sin(2*w)*A;
     p.LeftArm=[-0.2,0,up]; p.RightArm=[-0.2,0,-up]; p.LeftForeArm=[-0.25]; p.RightForeArm=[-0.25]; p.LeftFingers=p.RightFingers=1.4;
     p.root[1]+=0.05*A*Math.abs(Math.sin(w)); crouch(p,0.04*(1-Math.abs(Math.sin(w)))*A);
     add(p,'Spine',-0.12); add(p,'Head',-0.2+0.05*Math.sin(2*w)*A,0,0.1*Math.sin(w)*A); } },
 { id:'clap', name:'Clapping', cat:'Gesture', dur:0.55, thumb:0, desc:'Enthusiastic applause.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp, c=sm(Math.pow((1+Math.cos(w))/2,1.6));
     const z=0.15-0.86*c*Math.min(1,A+0.2);
     p.LeftArm=[-0.85,0,z]; p.RightArm=[-0.85,0,-z]; p.LeftForeArm=[-1.25]; p.RightForeArm=[-1.25];
     p.LeftFingers=p.RightFingers=0.08; crouch(p,0.012*c*A); add(p,'Head',0.06*c*A); add(p,'Spine',0.03); } },
 { id:'look', name:'Looking Around', cat:'Idle', dur:5, thumb:.25, desc:'Curious glance left and right.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp, y=Math.sin(w)*A; armsRest(p,s);
     add(p,'Head',-0.08*Math.cos(2*w)*A,0.55*y,0.06*y); add(p,'Neck',0,0.25*y); add(p,'Spine1',0,0.1*y); plant(p,0.015*Math.sin(w)*A); } },
 { id:'pitch', name:'Baseball Pitch', cat:'Sports', dur:2.4, prop:'ball', propUntil:0.56, thumb:.45, desc:'Wind-up, stride and fastball release.',
   fn(p,ph,s){ armsRest(p,s); p.RightFingers=1.0;
     keyed(p,ph,[
       [0,{}],
       [0.12,{Hips:[0,-0.5,0], LeftArm:[-0.9,0,-0.55-0.13], RightArm:[-0.9,0,0.55+0.13], LeftForeArm:[-1.25], RightForeArm:[-1.25], Head:[0,0.5,0]}],
       [0.3,{Hips:[0,-1.3,0], LeftUpLeg:[-1.3,0,0], LeftLeg:[1.6], LeftFoot:[0.2], RightLeg:[0.15], Spine:[0,-0.1,0], Head:[0,1.15,0], LeftArm:[-0.9,0,-0.68], RightArm:[-0.9,0,0.68], LeftForeArm:[-1.25], RightForeArm:[-1.25]}],
       [0.45,{Hips:[0,-1.2,0], root:[0,0,0.12], crouch:0.06, LeftUpLeg:[0,0,0.75], LeftLeg:[0.3], LeftFoot:[0,0,-0.75], RightUpLeg:[0,0,-0.2], RightLeg:[0.4], LeftArm:[0,0,1.4], LeftForeArm:[-0.4], RightArm:[0.3,0,-1.5], RightForeArm:[0,0,-1.5], RightHand:[0,-1.2,0], Head:[0,1.2,0]}],
       [0.55,{Hips:[0,-0.2,0], root:[0,-0.04,0.2], Spine:[0.35,0.2,0], RightArm:[-1.9,0,-0.6], RightForeArm:[-0.3], LeftArm:[0.4,0,0.6], LeftForeArm:[-1.2], LeftUpLeg:[-0.5,0,0.3], LeftLeg:[0.4], RightUpLeg:[0.3], RightLeg:[0.4], RightFoot:[0.5], Head:[-0.2,0.2,0]}],
       [0.7,{Hips:[0.15,0.4,0], root:[0,-0.06,0.25], Spine:[0.55,0.25,0], RightArm:[-0.8,0,0.6], RightForeArm:[-0.4], LeftArm:[0.3,0,0.4], LeftForeArm:[-1.4], LeftUpLeg:[-0.6], LeftLeg:[0.5], RightUpLeg:[0.6], RightLeg:[1.2], Head:[-0.35]}],
       [0.86,{root:[0,0,0.2]}],
       [1,{}]]); } },
 { id:'swing', name:'Baseball Swing', cat:'Sports', dur:2.2, prop:'bat', thumb:.3, desc:'Batting stance, load and full home-run swing.',
   fn(p,ph,s){ const st={ Hips:[0,-0.9,0], Head:[0,0.85,0], crouch:0.05, LeftArm:[-0.9,0,-0.62], RightArm:[-0.9,0,0.62], LeftForeArm:[-1.35], RightForeArm:[-1.35],
       LeftUpLeg:[0,0,0.25], RightUpLeg:[0,0,-0.25], LeftFoot:[0,0,-0.25], RightFoot:[0,0,0.25], Spine:[0.1,-0.2,0], LeftFingers:1.4, RightFingers:1.4 };
     keyed(p,ph,[
       [0,{}],
       [0.3,{Hips:[0,-1.05,0], Spine:[0.1,-0.45,0], Head:[0,1.1,0], LeftUpLeg:[-0.5,0,0.2], LeftLeg:[0.8]}],
       [0.45,{Hips:[0,0.2,0], Spine:[0.15,0.5,0], Spine1:[0,0.3,0], LeftArm:[-1.2,0,-0.5], RightArm:[-1.2,0,0.5], LeftForeArm:[-0.25], RightForeArm:[-0.25], Head:[0.2,-0.9,0]}],
       [0.58,{Hips:[0,0.7,0], Spine:[0.1,0.7,0], Spine1:[0,0.4,0], LeftArm:[-1.6,0,-0.2], RightArm:[-1.6,0,0.6], LeftForeArm:[-1.6], RightForeArm:[-1.5], Head:[0,-1.2,0], RightFoot:[0.4,0,0.25]}],
       [0.8,{Hips:[0,0.7,0], Spine:[0.1,0.7,0], Spine1:[0,0.4,0], LeftArm:[-1.6,0,-0.2], RightArm:[-1.6,0,0.6], LeftForeArm:[-1.6], RightForeArm:[-1.5], Head:[0,-1.1,0], RightFoot:[0.4,0,0.25]}],
       [1,{}]], st); } },
 { id:'sit', name:'Sitting Idle', cat:'Idle', dur:4, thumb:.3, desc:'Sitting on the floor, hugging his knees.',
   fn(p,ph,s){ const w=ph*2*PI, A=s.amp; p.root[1]-=0.5;
     p.LeftUpLeg=[-2.3,0,0.25]; p.RightUpLeg=[-2.3,0,-0.25]; p.LeftLeg=[2.3]; p.RightLeg=[2.3]; p.LeftFoot=[0,0,-0.25]; p.RightFoot=[0,0,0.25];
     p.LeftArm=[-1.05,0,0.25+s.arm*0.3]; p.RightArm=[-1.05,0,-0.25-s.arm*0.3]; p.LeftForeArm=[-0.5]; p.RightForeArm=[-0.5]; p.LeftFingers=p.RightFingers=0.6;
     add(p,'Spine',0.18+0.025*Math.sin(w)*A); add(p,'Head',-0.12+0.04*Math.sin(w)*A,0.15*Math.sin(w)*A,0.05*Math.sin(2*w)*A); } },
 { id:'bow', name:'Bow', cat:'Gesture', dur:3, thumb:.5, desc:'Polite bow, holds, and rises.',
   fn(p,ph,s){ armsRest(p,s); const A=s.amp;
     const down={Hips:[0.35*A], LeftUpLeg:[-0.35*A], RightUpLeg:[-0.35*A], Spine:[0.4*A], Spine1:[0.15*A], Neck:[0.1*A], Head:[0.1*A], LeftArm:[-0.8*A,0,-0.06], RightArm:[-0.8*A,0,0.06], root:[0,0,-0.04*A]};
     keyed(p,ph,[[0,{}],[0.2,{}],[0.45,down],[0.7,down],[0.9,{}],[1,{}]]); } },
];

// One-shot animations play once (then hold or go to `next`); the rest loop.
for (const a of ANIMATIONS) {
  a.loop = !['jump','pitch','swing','bow'].includes(a.id);
  a.metersPerSecond = a.dist ? a.dist / a.dur : 0;   // forward speed the animation was authored for
}
export const CATEGORIES = ['Idle','Locomotion','Gesture','Dance','Sports','Reference'];
export const getAnimation = id => ANIMATIONS.find(a => a.id === id);

import{roles}from'./roles.js';
export function createNPCs(T,s){
 const palette=[0xe0b05d,0x497d72,0x9b6252,0x39465c,0xc6a3a0,0x668b9b];
 const actors=roles.map((r,i)=>{const g=new T.Group(),shirt=new T.MeshStandardMaterial({color:palette[i%palette.length]}),skin=new T.MeshStandardMaterial({color:0x9b6848});
  const torso=new T.Mesh(new T.CapsuleGeometry(.38,.7,4,8),shirt);torso.position.y=.8;torso.castShadow=true;g.add(torso);
  const head=new T.Mesh(new T.SphereGeometry(.25,10,8),skin);head.position.y=1.55;g.add(head);
  const angle=i*Math.PI/5;g.position.set(Math.cos(angle)*9,0,Math.sin(angle)*9);s.add(g);return{g,role:r,phase:i};
 });
 return{actors,nearest(pos){let best=null,d=Infinity;for(const a of actors){const n=a.g.position.distanceTo(pos);if(n<d){d=n;best=a}}return d<4.5?best:null},
 update(dt,pos,calm){for(const a of actors){const t=performance.now()*.0003;a.g.position.x+=Math.sin(a.phase+t)*dt*.18;a.g.position.z+=Math.cos(a.phase+t)*dt*.18;a.g.userData.calm=!!calm&&a.g.position.distanceTo(pos)<14}}
 };
}
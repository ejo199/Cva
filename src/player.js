import{createVehicle}from'./vehicle.js';
export class Player{
 constructor(T,s){
  this.T=T;this.group=new T.Group();const clothes=new T.MeshStandardMaterial({color:0x263b55}),skin=new T.MeshStandardMaterial({color:0x9b6848}),dark=new T.MeshStandardMaterial({color:0x24252a});
  const body=new T.Mesh(new T.CapsuleGeometry(.48,.8,5,10),clothes);body.position.y=1;body.castShadow=true;this.group.add(body);
  const head=new T.Mesh(new T.SphereGeometry(.32,14,12),skin);head.position.y=1.85;this.group.add(head);
  const cap=new T.Mesh(new T.CylinderGeometry(.34,.34,.12,12),dark);cap.position.y=2.15;this.group.add(cap);s.add(this.group);
  this.car=createVehicle(T,s);this.car.group.position.set(4,0,5);this.car.group.visible=true;this.money=500;this.flowActive=false;this.driving=false;this.enterWasDown=false;this.speed=0;
 }
 getTarget(){return this.driving?this.car.group:this.group}
 toggleVehicle(){if(!this.driving&&this.group.position.distanceTo(this.car.group.position)<8){this.driving=true;this.group.visible=false;this.speed=0}else if(this.driving){this.driving=false;this.group.visible=true;this.group.position.copy(this.car.group.position);this.group.position.x+=2.5;this.group.position.y=0;this.speed=0}}
 update(dt,i){
  if(i.enter&&!this.enterWasDown)this.toggleVehicle();this.enterWasDown=!!i.enter;
  const x=(i.right?1:0)-(i.left?1:0),z=(i.down?1:0)-(i.up?1:0);
  if(this.driving){
   if(z!==0)this.speed=Math.max(-9,Math.min(24,this.speed+z*19*dt));else this.speed*=Math.pow(.92,dt*60);
   this.car.group.rotation.y-=x*dt*(.9+Math.abs(this.speed)*.035)*Math.sign(this.speed||1);
   const dir=new this.T.Vector3(Math.sin(this.car.group.rotation.y),0,Math.cos(this.car.group.rotation.y));
   this.car.group.position.addScaledVector(dir,this.speed*dt);
   this.car.group.position.x=Math.max(-150,Math.min(150,this.car.group.position.x));this.car.group.position.z=Math.max(-150,Math.min(150,this.car.group.position.z));
   this.car.group.position.y=0;
  }else{
   const v=new this.T.Vector3(x,0,z);if(v.lengthSq()>0){v.normalize();this.group.position.addScaledVector(v,6.5*dt);this.group.rotation.y=Math.atan2(v.x,v.z)}
   this.group.position.x=Math.max(-150,Math.min(150,this.group.position.x));this.group.position.z=Math.max(-150,Math.min(150,this.group.position.z));
  }
 }
}
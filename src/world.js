export function createWorld(T,s){
  const mat=(color,roughness=1)=>new T.MeshStandardMaterial({color,roughness});
  const groundGeo=new T.PlaneGeometry(320,320,64,64),a=groundGeo.attributes.position;
  for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);a.setZ(i,Math.sin(x*.025)*.65+Math.cos(y*.03)*.55)}
  groundGeo.computeVertexNormals();const ground=new T.Mesh(groundGeo,mat(0xb8a078));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;s.add(ground);
  const roadMat=mat(0x34383a),sideMat=mat(0x9b927f),lineMat=mat(0xe4d7a7),white=mat(0xe8e1cf),glass=new T.MeshStandardMaterial({color:0x7ca6ad,metalness:.25,roughness:.25});
  const road=(x,z,w,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,.12,d),roadMat);m.position.set(x,.04,z);m.receiveShadow=true;s.add(m);const sw=new T.Mesh(new T.BoxGeometry(w,.16,d+2.2),sideMat);sw.position.set(x,.01,z);s.add(sw);};
  for(let k=-4;k<=4;k++){road(k*32,0,8,320);road(0,k*32,320,8)}
  for(let k=-4;k<=4;k++){for(let n=-8;n<=8;n++){if((k+n)%2===0){const dash=new T.Mesh(new T.BoxGeometry(.16,.025,2.4),lineMat);dash.position.set(k*32,.12,n*12);s.add(dash)}else{const dash=new T.Mesh(new T.BoxGeometry(2.4,.025,.16),lineMat);dash.position.set(n*12,.12,k*32);s.add(dash)}}}
  const palette=[0xe5b77d,0xd8c49a,0xc8795c,0x9cb5a2,0xe0d6bb,0xb9a1a0,0x8eabb2];
  let seed=12345;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  for(let gx=-4;gx<=4;gx++)for(let gz=-4;gz<=4;gz++){
    for(let side of [-1,1]){const x=gx*32+side*(8+rand()*4),z=gz*32+(rand()-.5)*18;if(Math.abs(x)>145||Math.abs(z)>145)continue;
      const w=7+rand()*8,d=7+rand()*8,h=5+rand()*12,color=palette[Math.floor(rand()*palette.length)];
      const house=new T.Group(),body=new T.Mesh(new T.BoxGeometry(w,h,d),mat(color));body.position.y=h/2;body.castShadow=true;body.receiveShadow=true;house.add(body);
      const roof=new T.Mesh(new T.BoxGeometry(w+.35,.35,d+.35),mat(0x66554a));roof.position.y=h+.15;house.add(roof);
      for(let floor=1;floor<h-1;floor+=2.7)for(let wx=-w/2+1;wx<w/2-0.5;wx+=2.4){const win=new T.Mesh(new T.BoxGeometry(.95,1.15,.09),glass);win.position.set(wx,floor+.8,d/2+.055);house.add(win);const sill=new T.Mesh(new T.BoxGeometry(1.15,.12,.22),mat(0xeee0c8));sill.position.set(wx,floor+.18,d/2+.1);house.add(sill)}
      const door=new T.Mesh(new T.BoxGeometry(1.1,2.2,.12),mat(0x573c2d));door.position.set(0,1.1,d/2+.08);house.add(door);house.position.set(x,0,z);s.add(house);
    }
  }
  // Plaza central and a recognizable Cuban waterfront promenade.
  const plaza=new T.Mesh(new T.CylinderGeometry(12,12,.18,32),mat(0xb5a78d));plaza.position.set(0,.13,0);s.add(plaza);
  const fountain=new T.Mesh(new T.CylinderGeometry(2.7,3.1,1.1,20),mat(0x8b9c9a));fountain.position.set(0,.7,0);s.add(fountain);
  const water=new T.Mesh(new T.CylinderGeometry(2.35,2.35,.12,24),mat(0x4c9aa7,.3));water.position.set(0,1.28,0);s.add(water);
  const sea=new T.Mesh(new T.PlaneGeometry(100,42),new T.MeshStandardMaterial({color:0x277b91,roughness:.45}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-.12,-132);s.add(sea);
  for(let i=0;i<14;i++){const x=-48+i*7;const trunk=new T.Mesh(new T.CylinderGeometry(.22,.38,5,7),mat(0x79563a));trunk.position.set(x,2.5,-104);s.add(trunk);for(let j=0;j<6;j++){const leaf=new T.Mesh(new T.ConeGeometry(.45,5,6),mat(0x28764c));leaf.position.set(x+Math.cos(j*Math.PI/3)*1.1,5,-104+Math.sin(j*Math.PI/3)*1.1);leaf.rotation.z=Math.PI/2;s.add(leaf)}}
  return{update(dt,t){water.material.opacity=.8+Math.sin(t*1.2)*.1}};
}
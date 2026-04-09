export const PARTICLE_COUNT = 15000

export let targetPositions = new Float32Array(PARTICLE_COUNT*3)

export function setShape(type){

for(let i=0;i<PARTICLE_COUNT;i++){

let x,y,z

const t=Math.random()*Math.PI*2

const u=Math.random()*Math.PI

if(type==="heart"){

const a=Math.random()*Math.PI*2

x=0.15*(16*Math.pow(Math.sin(a),3))

y=0.15*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))

z=(Math.random()-0.5)*0.5

}

else if(type==="saturn"){

const r=2.5+Math.random()*0.5

x=Math.cos(t)*r
y=(Math.random()-0.5)*0.1
z=Math.sin(t)*r

}

else{

x=Math.cos(t)*Math.sin(u)*2
y=Math.cos(u)*2
z=Math.sin(t)*Math.sin(u)*2

}

targetPositions[i*3]=x
targetPositions[i*3+1]=y
targetPositions[i*3+2]=z

}

}
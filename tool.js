function palette(data,width,height){
 const buckets=new Map(),edges=[]
 let previous
 for(let y=0;y<height;y++){
  let changes=0
  for(let x=0;x<width;x++){
   const i=4*(y*width+x)
   if(data[i+3]<128)continue
   const key=(data[i]>>4)*256+(data[i+1]>>4)*16+(data[i+2]>>4)
   if(!buckets.has(key))buckets.set(key,[0,0,0,0])
   const b=buckets.get(key)
   b[3]++
   for(let c=0;c<3;c++)b[c]+=data[i+c]
   if(y&&Math.abs(data[i]-data[i-width*4])+Math.abs(data[i+1]-data[i-width*4+1])+Math.abs(data[i+2]-data[i-width*4+2])>95)changes++
  }
  if(changes>width*.35&&y!==previous+1)edges.push(y)
  if(changes>width*.35)previous=y
 }
 const colors=[...buckets.values()].sort((a,b)=>b[3]-a[3]).slice(0,8).map(b=>({
  hex:'#'+b.slice(0,3).map(v=>Math.round(v/b[3]).toString(16).padStart(2,'0')).join(''),
  coverage:(100*b[3]/width/height).toFixed(1)+'%'}))
 return {colors,edges}
}
const tool={
 sample:'Generated three-band screenshot',
 async run(text,files){
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
  let width=600,height=400
  if(files.length){
   if(!/^image\/(png|jpeg|webp)$/.test(files[0].type))throw Error('Select a PNG, JPEG or WebP image.')
   const image=await createImageBitmap(files[0])
   width=image.width;height=image.height
   const scale=Math.min(1,1000/Math.max(width,height))
   canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale))
   ctx.drawImage(image,0,0,canvas.width,canvas.height);image.close()
  }else{
   canvas.width=width;canvas.height=height
   for(const [y,color] of [[0,'#15244c'],[80,'#f6f4ee'],[310,'#fb734c']]){
    ctx.fillStyle=color;ctx.fillRect(0,y,width,height-y)
   }
  }
  const result=palette(ctx.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height)
  return {width,height,colors:result.colors,horizontalEdgesPx:result.edges.map(y=>Math.round(y*height/canvas.height)),
   css:result.colors.map((c,i)=>'--color-'+(i+1)+': '+c.hex+';').join('\n')}
 }
}

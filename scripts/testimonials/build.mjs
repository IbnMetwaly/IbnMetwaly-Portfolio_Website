import sharp from 'sharp'
import {createHash} from 'node:crypto'
import {mkdir,readFile} from 'node:fs/promises'

const assets=JSON.parse(await readFile(new URL('sources.json',import.meta.url),'utf8'))
const dir='dist/testimonials'
await mkdir(dir,{recursive:true})
// Rectangles are [top, bottom, left, right] percentages of the reviewed original.
// Never ship a changed original, unmasked pixels under an overlay, or EXIF metadata.
async function prepare({file,sha256,masks},index){
  const response=await fetch('https://yvuaka9diyhj4flq.public.blob.vercel-storage.com/Testimonials/'+file,{signal:AbortSignal.timeout(18000)})
  if(!response.ok)throw new Error('Source unavailable '+(index+1))
  const input=Buffer.from(await response.arrayBuffer())
  if(createHash('sha256').update(input).digest('hex')!==sha256)throw new Error('New review required for '+(index+1))
  const source=sharp(input)
  const {width,height}=await source.metadata()
  const layers=masks.map(([top,bottom,left=0,right=100])=>{
    const x=Math.floor(width*left/100),y=Math.floor(height*top/100)
    return {left:x,top:y,input:{create:{width:Math.ceil(width*right/100)-x,height:Math.ceil(height*bottom/100)-y,channels:3,background:'#e5e9e9'}}}
  })
  await source.composite(layers).webp({quality:92}).toFile(dir+'/'+(index+1)+'.webp')
}
for(let i=0;i<assets.length;i+=5){
  await Promise.all(assets.slice(i,i+5).map((item,j)=>item && prepare(item,i+j)))
}
console.log('Verified and prepared testimonials:',assets.filter(Boolean).length)

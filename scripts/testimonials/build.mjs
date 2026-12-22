import sharp from 'sharp'
import {createHash} from 'node:crypto'
import {mkdir,readFile,writeFile} from 'node:fs/promises'

const assets=JSON.parse(await readFile(new URL('sources.json',import.meta.url),'utf8'))
const site=JSON.parse(await readFile(new URL('../../src/data/site-content.json',import.meta.url),'utf8'))
const used=new Set(site.testimonials.filter(m=>m.enabled).map(m=>m.image))
const dir='dist/testimonials'
await mkdir(dir,{recursive:true})
// Publish verified originals in production and on the original review branch.
const originalImages=process.env.VERCEL_ENV==='production' ||
  (process.env.VERCEL_ENV==='preview' && process.env.VERCEL_GIT_COMMIT_REF==='preview/two-page-portfolio')
// Rectangles are [top, bottom, left, right] percentages of the reviewed original.
// Verify each source before generating either version.
async function prepare({file,sha256,masks},index){
  const response=await fetch('https://yvuaka9diyhj4flq.public.blob.vercel-storage.com/Testimonials/'+file,{signal:AbortSignal.timeout(18000)})
  if(!response.ok)throw new Error('Source unavailable '+(index+1))
  const input=Buffer.from(await response.arrayBuffer())
  if(createHash('sha256').update(input).digest('hex')!==sha256)throw new Error('New review required for '+(index+1))
  const source=sharp(input)
  if(originalImages){
    const output=await source.webp({lossless:true}).toBuffer()
    const [before,after]=await Promise.all([input,output].map(data=>sharp(data).toColourspace('srgb').ensureAlpha().raw().toBuffer()))
    if(!before.equals(after))throw new Error('Pixel mismatch for '+(index+1))
    await writeFile(dir+'/'+(index+1)+'.webp',output)
    return
  }
  const {width,height}=await source.metadata()
  const layers=masks.map(([top,bottom,left=0,right=100])=>{
    const x=Math.floor(width*left/100),y=Math.floor(height*top/100)
    return {left:x,top:y,input:{create:{width:Math.ceil(width*right/100)-x,height:Math.ceil(height*bottom/100)-y,channels:3,background:'#e5e9e9'}}}
  })
  await source.composite(layers).webp({quality:92}).toFile(dir+'/'+(index+1)+'.webp')
}
for(let i=0;i<assets.length;i+=5){
  await Promise.all(assets.slice(i,i+5).map((item,j)=>item && used.has('/testimonials/'+(i+j+1)+'.webp') && prepare(item,i+j)))
}
console.log(originalImages?'Verified original testimonial pixels:':'Verified and prepared testimonials:',assets.filter((item,i)=>item && used.has('/testimonials/'+(i+1)+'.webp')).length)

import {createHash} from 'node:crypto'
import {mkdir,writeFile} from 'node:fs/promises'

// Only protected preview builds may materialize the private CV files.
if(process.env.VERCEL_ENV==='preview'){
  const token=process.env.VERCEL_OIDC_TOKEN
  if(!token)throw Error('Preview identity required')
  const hashes=["c26421527cc813bb6b26a48af28136bf7f917de8","c1de1f839a7f9228c744086f435e79fbddd47036"]
  await mkdir('dist/cv',{recursive:true})
  for(const [index,lang] of ['en','ar'].entries()){
    const path='CV/2026/Khalid-Metwaly-'+lang+'-'+hashes[index].slice(0,10)+'.pdf'
    const res=await fetch('https://vvwo2kjf0zc3jvem.private.blob.vercel-storage.com/'+path,{
      headers:{Authorization:'Bearer '+token},redirect:'error'
    })
    if(!res.ok)throw Error('Private CV request failed '+res.status)
    const bytes=Buffer.from(await res.arrayBuffer())
    if(createHash('sha1').update(bytes).digest('hex')!==hashes[index])throw Error('Unexpected PDF')
    await writeFile('dist/cv/'+lang+'.pdf',bytes)
    if(lang==='en')await writeFile('dist/Khalid_Metwaly_CV.pdf',bytes)
    console.log('Verified private CV',lang,bytes.length)
  }
}

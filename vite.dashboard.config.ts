import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  plugins:[
    react(),
    {
      name:'local-testimonial-preview',
      configureServer(server){
        server.middlewares.use((req,res,next)=>{
          const match=req.url?.match(/^\/testimonials\/(\d+)\.webp(?:\?.*)?$/);
          if(!match)return next();
          const file=resolve('dist','testimonials',match[1]+'.webp');
          if(!existsSync(file))return next();
          res.setHeader('Content-Type','image/webp');
          res.end(readFileSync(file));
        });
      }
    }
  ],
  server:{host:'127.0.0.1',port:5174,strictPort:true,hmr:false}
});

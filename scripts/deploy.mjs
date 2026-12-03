import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {extname,join} from 'node:path';
const account=process.env.CLOUDFLARE_ACCOUNT_ID, token=process.env.CLOUDFLARE_API_TOKEN;
if(!account||!token)throw new Error('Cloudflare deployment credentials missing');
const worker='qr-card-tando',base='https://api.cloudflare.com/client/v4/accounts/'+account;
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp','.vcf':'text/vcard; charset=utf-8'};
async function api(path,method,body,auth=token){const headers={Authorization:'Bearer '+auth};if(body&&!(body instanceof FormData)){headers['Content-Type']='application/json';body=JSON.stringify(body)}const res=await fetch(base+path,{method,headers,body});const json=await res.json();if(!res.ok||json.success===false)throw new Error(method+' '+path+' failed ('+res.status+'): '+JSON.stringify(json.errors??[]));return json.result}
const files=new Map(),manifest={};
async function walk(dir,relative=''){for(const entry of await readdir(dir,{withFileTypes:true})){const name=relative+'/'+entry.name,path=join(dir,entry.name);if(entry.isDirectory())await walk(path,name);else if(entry.isFile()&&entry.name!=='_headers'){const bytes=await readFile(path),ext=extname(name);if(!mime[ext])throw new Error('Unsupported asset: '+name);const encoded=bytes.toString('base64'),hash=createHash('sha256').update(encoded+ext.slice(1)).digest('hex').slice(0,32);manifest[name]={hash,size:bytes.length};files.set(hash,{encoded,type:mime[ext]})}}}
await walk('public');
const session=await api('/workers/scripts/'+worker+'/assets-upload-session','POST',{manifest});let completion=(session.buckets??[]).length===0?session.jwt:undefined;
for(const bucket of session.buckets??[]){const body=new FormData();for(const hash of bucket){const f=files.get(hash);if(!f)throw new Error('Unknown asset hash');body.append(hash,new Blob([f.encoded],{type:f.type}),hash)}const result=await api('/workers/assets/upload?base64=true','POST',body,session.jwt);if(result?.jwt)completion=result.jwt}
if(!completion)throw new Error('No asset completion token');
const form=new FormData();form.append('metadata',new Blob([JSON.stringify({compatibility_date:'2026-11-30',assets:{jwt:completion,config:{html_handling:'auto-trailing-slash',_headers:await readFile('public/_headers','utf8')}}})],{type:'application/json'}));
const route='/workers/scripts/'+worker+'/subdomain';
await api(route,'POST',{enabled:true,previews_enabled:false});
async function verifyRoute(){const state=await api(route,'GET');if(state.enabled!==true||state.previews_enabled!==false)throw new Error('Production-only routing not confirmed')}
await verifyRoute();
await api('/workers/scripts/'+worker,'PUT',form);
await verifyRoute();
console.log('Production deployment complete: https://qr-card-tando.tando-release-vn.workers.dev/');

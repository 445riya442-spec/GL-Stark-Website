import http from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
const root=path.dirname(fileURLToPath(import.meta.url));
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml",".txt":"text/plain; charset=utf-8"};
const port=Number(process.env.PORT||3000);
http.createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,"http://localhost");
    const relative=decodeURIComponent(url.pathname)==="/"?"/index.html":decodeURIComponent(url.pathname);
    const file=path.resolve(root,"."+relative);
    if(!file.startsWith(root+path.sep)||!types[path.extname(file)]||!["GET","HEAD"].includes(req.method)){res.writeHead(404).end();return;}
    const data=await readFile(file);
    res.writeHead(200,{"Content-Type":types[path.extname(file)]});
    res.end(req.method==="HEAD"?undefined:data);
  }catch{res.writeHead(404).end("Not found");}
}).listen(port,"127.0.0.1",()=>console.log("Open http://127.0.0.1:"+port));


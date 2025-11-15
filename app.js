const fs = require("fs");
const http = require("http");

const server = http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/html"});
    const htmlContent = fs.readFileSync(__dirname+"/index.html");
    res.end(htmlContent);
})


server.listen(2000,()=>{
    console.log("Server listen at port 2000");
    
})
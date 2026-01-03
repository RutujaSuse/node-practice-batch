const fs = require('fs');
const http = require('http');

http.createServer((request,response)=>{
    response.writeHead(200,{'Content-Type':'text/html'});
    response.write("<h1>Hello Node Js");
    response.end();
}).listen(1200);
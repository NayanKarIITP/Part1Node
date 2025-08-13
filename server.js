const http = require("node:http");

const server = http.createServer(function(req,res){
    if(req.url==="/getRequestDta"){
        res.end("There is no secret data")
    }
    res.end("Hello from Node.js server!");
});

server.listen(2222);

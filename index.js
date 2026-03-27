const http = require('http');
const app = require('./src/config/express.config');

const PORT = 3111;
const HOST = "localhost";

const server = http.createServer(app);

server.listen(PORT, HOST, (err)=>{
    if(!err){
        console.log("Your server is ruunning at PORT: ", PORT);
        console.log("Enter Ctrl+C to discontinue server");
    }
})
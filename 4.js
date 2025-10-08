const http = require("http");

http.createServer((req, res) => {
    if (req.url == "/")
    {
        res.write("Hello Node.js");
    } 
    else {
        res.write("404 error page not found");
    }
    res.end();
}).listen(3000);

console.log("Server is running");

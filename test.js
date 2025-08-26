const http = require('http');   // Import the HTTP module

const hostname = '127.0.0.1';   // Define hostname (localhost)
const port = 3000;              // Define port number

// Create an HTTP server
const server = http.createServer((req, res) => {
  res.statusCode = 200;                         // Set response status
  res.setHeader('Content-Type', 'text/plain');  // Set response header
  res.end('Hello World xxxxxxxxxxxxx how are u mubeena');                       // Send response body
});

// Start the server
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

require("dotenv").config();

const http = require("http");
const app = require("./app");

const port = Number(process.env.PORT || 8080);

const server = http.createServer(app);

server.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${port}`);
});

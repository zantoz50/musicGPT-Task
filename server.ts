// import { createServer } from "http";
// import { parse } from "url";
// import next from "next";
// import { Server } from "socket.io";

// const dev = process.env.NODE_ENV !== "production";
// const app = next({ dev });
// const handle = app.getRequestHandler();

// app.prepare().then(() => {
//   const server = createServer((req, res) => {
//     const parsedUrl = parse(req.url!, true);
//     handle(req, res, parsedUrl);
//   });

//   const io = new Server(server);

//   io.on("connection", (socket) => {
//     socket.on("start-generation", async () => {
//       for (let i = 1; i <= 10; i++) {
//         await new Promise((r) => setTimeout(r, 500));
//         socket.emit("generation-progress", {
//           progress: i * 10,
//           message: `Generating step ${i}/10`,
//         });
//       }
//       socket.emit("generation-complete");
//     });
//   });

//   server.listen(3000, () => {
//     console.log("> Ready on http://localhost:3000");
//   });
// });

import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { attachWSServer } from "./server/ws.server";

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => {
    handle(req, res, parse(req.url!, true));
  });

  attachWSServer(server);

  server.listen(3000, () => {
    console.log("> Ready on http://localhost:3000");
  });
});

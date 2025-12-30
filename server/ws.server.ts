import { sleep } from "@/utils/sleep";
import { Server } from "socket.io";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function attachWSServer(httpServer: any) {
  const io = new Server(httpServer);

  io.on("connection", (socket) => {
    socket.on("START_GENERATION", async ({ id }) => {
      try {
        for (let p = 10; p <= 90; p += 10) {
          await sleep(400);
          socket.emit("WS_EVENT", {
            type: "GENERATION_PROGRESS",
            id,
            progress: p,
          });
        }

        await sleep(600);
        socket.emit("WS_EVENT", {
          type: "GENERATION_COMPLETE",
          id,
        });
      } catch {
        socket.emit("WS_EVENT", {
          type: "GENERATION_FAILED",
          id,
          error: "Network Failed",
        });
      }
    });
  });
}

// Web Worker for managing generation data and dummy data
// const DUMMY_GENERATIONS = [
//   {
//     id: "dummy-1",
//     prompt: "Crimson Echoes",
//     description: "Create a pop-rock song about old times, nostalgic opera theme style, guitar solo like slash",
//     status: "completed",
//     progress: 100,
//     createdAt: Date.now() - 86400000, // 1 day ago
//     thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop",
//   },
//   {
//     id: "dummy-2",
//     prompt: "Don't look back in anger, Sally",
//     description: "An emotional ballad with piano and strings",
//     status: "completed",
//     progress: 100,
//     createdAt: Date.now() - 172800000, // 2 days ago
//     thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop",
//   },
//   {
//     id: "dummy-3",
//     prompt: "Midnight Dreams",
//     description: "Jazz fusion with electronic elements",
//     status: "completed",
//     progress: 100,
//     createdAt: Date.now() - 259200000, // 3 days ago
//     thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop",
//   },
// ];

let activeGenerations = new Map();

// Listen for messages from main thread
self.addEventListener("message", (event) => {
  const { type, payload } = event.data;

  switch (type) {
    case "GET_DUMMY_DATA":
      self.postMessage({
        type: "DUMMY_DATA",
        payload: DUMMY_GENERATIONS,
      });
      break;

    case "START_GENERATION":
      const { id, prompt } = payload;
      startGeneration(id, prompt);
      break;

    case "STOP_GENERATION":
      const { id: stopId } = payload;
      if (activeGenerations.has(stopId)) {
        clearInterval(activeGenerations.get(stopId));
        activeGenerations.delete(stopId);
      }
      break;

    case "GET_GENERATIONS":
      self.postMessage({
        type: "GENERATIONS_UPDATE",
        payload: Array.from(activeGenerations.keys()),
      });
      break;

    case "GENERATION_INVALID":
      // Immediately mark as invalid
      self.postMessage({
        type: "GENERATION_INVALID",
        payload: {
          id: payload.id,
          prompt: payload.prompt,
          status: "invalid",
        },
      });
      break;

    case "GENERATION_ERROR":
      // Immediately mark as error
      self.postMessage({
        type: "GENERATION_ERROR",
        payload: {
          id: payload.id,
          prompt: payload.prompt,
          status: "error",
          error: payload.error || "Error occurred",
        },
      });
      break;
  

  }
});

function startGeneration(id, prompt) {
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5; // Random increment between 5-20

    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      activeGenerations.delete(id);

      // Send completion
      self.postMessage({
        type: "GENERATION_COMPLETE",
        payload: {
          id,
          prompt,
          progress: 100,
          status: "completed",
        },
      });
    } else {
      // Send progress update
      self.postMessage({
        type: "GENERATION_PROGRESS",
        payload: {
          id,
          progress: Math.min(progress, 99),
          status: "generating",
        },
      });
    }
  }, 400); // Update every 400ms

  activeGenerations.set(id, interval);
}




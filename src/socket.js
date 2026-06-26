import io from "socket.io-client";

// Provide a safe stub so components can call socket.emit/on/off
// even if the real connection isn't established yet (prevents runtime crashes).
let socket = {
  emit: (...args) => console.warn("socket.emit called but socket not connected", ...args),
  on: () => {},
  off: () => {},
  connected: false,
};

const connectSocket = (user_id) => {
  try {
    const realSocket = io("https://api.chat.codingmonk.in/", {
      query: `user_id=${user_id}`,
    });

    // copy realSocket methods onto exported socket variable
    socket = realSocket;
  } catch (err) {
    console.warn("connectSocket failed:", err);
  }
};

export { socket, connectSocket };

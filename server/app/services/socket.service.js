const { Server } = require("socket.io");
let io;

function socketSetup(server) {
  io = new Server(server);
  io.on("connection", (socket) => {

    socket.on("register", (userId) => {
      socket.join(userId.toString());
    });
  });
}

function emitToUser(userId, eventName, payload) {
  io.to(userId.toString()).emit(eventName, payload);
}

function getIO() {
  return io;
}

module.exports = {
  socketSetup,
  getIO,
  emitToUser,
};

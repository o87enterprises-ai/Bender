const Message = require('../models/Message');

module.exports = (io, socket) => {
  socket.on('send-message', async (data) => {
    const { to, content } = data;
    const message = new Message({ from: socket.userId, to, content });
    await message.save();
    io.to(to).emit('receive-message', message);
  });
};

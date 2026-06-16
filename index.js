const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

const users = {};

io.on('connection', (socket) => {
    socket.on('new-user', (username) => {
        users[socket.id] = username;
        io.emit('chat-message', { name: 'System', message: `${username} online aa gaya he!` });
    });

    socket.on('send-chat-message', (message) => {
        io.emit('chat-message', { name: users[socket.id], message: message });
    });

    socket.on('disconnect', () => {
        if (users[socket.id]) {
            io.emit('chat-message', { name: 'System', message: `${users[socket.id]} offline chala gaya.` });
            delete users[socket.id];
        }
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`Server chal raha he port: ${PORT}`);
});

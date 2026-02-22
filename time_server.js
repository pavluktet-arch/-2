const net = require('net')
const f = n => (n < 10 ? '0' : '') + n

const server = net.createServer(socket => {
  const d = new Date()
  const s = d.getFullYear() + '-' + f(d.getMonth() + 1) + '-' + f(d.getDate()) + ' ' + f(d.getHours()) + ':' + f(d.getMinutes()) + '\n'
  socket.end(s)
})
server.listen(Number(process.argv[2]))
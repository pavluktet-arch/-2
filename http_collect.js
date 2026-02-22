const http = require('http')
http.get(process.argv[2], (res) => {
  let s = ''
  res.setEncoding('utf8')
  res.on('data', data => s += data)
  res.on('end', () => {
    console.log(s.length)
    console.log(s)
  })
})
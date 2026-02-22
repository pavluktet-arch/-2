const http = require('http')
const results = []
let count = 0

function g(i) {
  http.get(process.argv[2 + i], (res) => {
    let s = ''
    res.setEncoding('utf8')
    res.on('data', d => s += d)
    res.on('end', () => {
      results[i] = s
      count++
      if (count === 3) results.forEach(r => console.log(r))
    })
  })
}

for (let i = 0; i < 3; i++) g(i)
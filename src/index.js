const express = require('express')
const app = express()
const port = 3001

app.use(express.json())

app.get('/', (request, response) => {
  res.json({message: "Acessou o endpoint /"})
})

app.get('/users', (request, response) => {
  console.log(request.query)
  response.json(request.query)
})

app.delete('/users/:id', (request, response) => {
    console.log(request.params)
    response.json({message: "Rota/users método DELETE"})
})

app.put('/users/:id', (request, response) => {
    console.log(request.params)
    response.json(request.body)
    response.json({message: "Rota/users método PUT"})
})

app.post('/users', (request, response) => {
    console.log(request.body)
    response.json(request.body)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
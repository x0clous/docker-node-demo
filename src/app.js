import express from 'express'

const app = express()
const PORT = 3000

app.use(express.json())

app.get('/', (_req, res) => {
    res.json({
        ok:true,
        message: 'Hello world from Docker + Node + Express 💻'
    })
})

app.get('/saludo', (_req, res) => {
    res.json({
        ok:true,
        message: 'Route greeting working well 🫰🏻'
    })
})

app.listen(PORT, '0.0.0.0',() => {
    console.log(`Server running on http://0.0.0.0:${PORT}`)
})
const express = require('express')
const app = express()
const port = process.env.PORT ?? 3000

const { Movie } = require("./models")


app.get("/", async (req, res) => {
    try {
        const movies = await Movie.findAll()
        res.status(200).json(movies)
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })        
    }
})

app.listen(port, () => {
    console.log(`Ayo ngetest ${port} kali`)
})
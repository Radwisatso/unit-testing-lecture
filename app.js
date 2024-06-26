const express = require('express')
const app = express()

const { Movie } = require("./models")

app.use(express.urlencoded({ extended: false }))
app.use(express.json())

app.get("/movies", async (req, res) => {
    try {
        const movies = await Movie.findAll()
        res.status(200).json(movies)
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
    }
})

app.post("/movie", async (req, res) => {
    try {
        const { title, synopsis, genre } = req.body
        const newMovie = await Movie.create({
            title,
            synopsis,
            genre
        })
        res.status(201).json(newMovie)
    } catch (error) {
        console.log(error)
        if (error.name === 'SequelizeValidationError') {
            res.status(400).json({
                message: error.errors.map(el => el.message)
            })
            return
        }
        res.status(500).json({
            message: "Internal server error"
        }) 
    }
})

module.exports = app
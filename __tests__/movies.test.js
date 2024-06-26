const { test, expect, describe, beforeAll, beforeEach, afterAll, afterEach } = require("@jest/globals")
const request = require('supertest');
const app = require("../app");
const { sequelize } = require("../models");
const queryInterface = sequelize.getQueryInterface();

const fs = require('fs').promises


beforeAll(async () => {
    const data = JSON.parse(await fs.readFile("./data/movies.json", "utf-8"))
    const selectedData = data.map(el => {
        delete el.id
        return el
    })
    await queryInterface.bulkInsert('Movies', selectedData)

})

afterAll(async () => {
    await queryInterface.bulkDelete('Movies', null, {
        cascade: true,
        truncate: true,
        restartIdentity: true
    })
})

describe("POST /movie", () => {
    test('add movie (POST /movies)', async () => {
        let data = {
            "title": "Unfaithfully Yours",
            "synopsis": "Postinfectious acute necrotizing hemorrhagic encephalopathy",
            "genre": "Romance",
        }
        let response = await request(app).post('/movie').send(data)
        // console.log(response.body, 'ini body')
        expect(response.status).toBe(201)
        expect(response.body).toHaveProperty('title', 'Unfaithfully Yours')
        expect(response.body).toHaveProperty('synopsis', 'Postinfectious acute necrotizing hemorrhagic encephalopathy')
        expect(response.body).toHaveProperty('genre', 'Romance')
        // expect(response.body).toEqual(expect.objectContaining({
        //     "id": expect.any(Number),
        //     "title": 'Unfaithfully Yours',
        //     "synopsis": "Postinfectious acute necrotizing hemorrhagic encephalopathy",
        //     "genre": "Romance",
        //     "createdAt": expect.any(String),
        //     "updatedAt": expect.any(String)
        // }))
    })

    test('status 400 if title not included', async () => {
        let data = {
            "title": "",
            "synopsis": "Postinfectious acute necrotizing hemorrhagic encephalopathy",
            "genre": "Romance",
        }
        let response = await request(app).post('/movie').send(data)
        expect(response.status).toBe(400)
        // console.log(response.body)
        expect(response.body).toHaveProperty('message', expect.arrayContaining(['Title cant be empty']))
    })
})

describe('GET /movies', () => {
    test('get all movies', async () => {
        let response = await request(app).get('/movies')
        expect(response.status).toBe(200)
        // expect(response.body).toHaveLength(1)
    })
})
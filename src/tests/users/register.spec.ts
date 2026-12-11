 

import request from 'supertest'
import app from '../../app.js'
import type { DataSource } from 'typeorm'
import { AppDataSource } from '../../data-source.js'
import { truncateTables } from '../utils/index.js'
import { User } from '../../entities/User.js'

import {
    describe,
    it,
    expect,
    beforeAll,
    beforeEach,
    afterAll,
} from '@jest/globals'

describe('POST /auth/register', () => {
    let connection: DataSource

    beforeAll(async () => {
        connection = await AppDataSource.initialize()
    })

    beforeEach(async () => {
        await truncateTables(connection)
    })

    afterAll(async () => {
        if (connection?.isInitialized) {
            await connection.destroy()
        }
    })

    describe('Given all fields', () => {
        it('should persist the user in the database', async () => {
            const userData = {
                firstName: 'Rakesh',
                lastName: 'K',
                age: 21,
                email: 'rakesh@mern.space',
                password: 'secret',
            }

            const response = await request(app)
                .post('/auth/register')
                .send(userData)

            expect(response.status).toBe(201)

            const userRepository = connection.getRepository(User)
            const users = await userRepository.find()

            expect(users).toHaveLength(1)

            const savedUser = users[0]

            expect(savedUser).toBeDefined()

            if (!savedUser) {
                throw new Error('User was not saved in the database')
            }

            expect(savedUser.firstName).toBe(userData.firstName)
            expect(savedUser.lastName).toBe(userData.lastName)
            expect(savedUser.age).toBe(userData.age)
            expect(savedUser.email).toBe(userData.email)
            expect(savedUser.password).toBe(userData.password)
        })
    })

    describe('Fields are missing', () => {
        it('should return 400 when required fields are missing', async () => {
            const response = await request(app).post('/auth/register').send({
                firstName: 'Rakesh',
            })

            expect(response.status).toBe(400)
        })
    })
})

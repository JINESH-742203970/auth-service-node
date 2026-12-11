/* eslint-disable @typescript-eslint/no-unused-vars */
import express, {
    type NextFunction,
    type Request,
    type Response,
} from 'express'
import logger from './config/logger.js'
import 'reflect-metadata'
import createHttpError, { HttpError } from 'http-errors'
const app = express()
// app.get('/', async (req, res,next) => {
//     const err=createHttpError(401,'You can not access the route');
//     next(err);
//     // throw err;
//     // res.send('Welcome to auth service');
// })
app.get('/', (req, res) => {
    res.send('Welcome to author code')
})

//Global Error handler should be come at the end of all the middleware so it can catch error
//Global Error handler we will use to make all error consistent so we can handle error on frontend properly
app.use((err: HttpError, req: Request, res: Response, next: NextFunction) => {
    logger.error(err.message)
    const statusCode = err.statusCode || 500
    res.status(statusCode).json({
        errors: [
            {
                type: err.name,
                msg: err.message,
                path: '',
                location: '',
            },
        ],
    })
})
export default app

//next we use call middleware from other midddleware
//if we pass any value inside next than it's considered error

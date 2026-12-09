/* eslint-disable no-console */
 
import { Config } from './config/index.js'
import app from './app.js'
import logger from './config/logger.js'

const startServer = () => {
    const PORT = Config.PORT
    try {
         
        app.listen(PORT, () => {
            logger.warn('testing warning')
            logger.error('error ')
            logger.info('Server Listening on port', { port: PORT })
        })
    } catch (err) {
        console.error(err)
        process.exit(1)
    }
}

startServer()

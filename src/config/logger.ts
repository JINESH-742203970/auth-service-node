import winston from 'winston'
const logger = winston.createLogger({
    level: 'info',
    defaultMeta: {
        serviceName: 'auth-service',
    },
    transports: [
        new winston.transports.File({
            level: 'info',
            dirname: 'logs',
            filename: 'app.log',
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
            // silent:Config.NODE_ENV==="Test"
        }),
        new winston.transports.File({
            level: 'error',
            dirname: 'logs',
            filename: 'error.log',
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
        }),
        new winston.transports.Console({
            level: 'info',
            // format:winston.format.json()
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
        }),
    ],
})
export default logger

// {errors:0,warn:1,info:2,http:3,verbose:4,debug:5.silly:6}
//priority from highest to lowest

//by default silent:flase(it will log)
//silent:true(it will not log)

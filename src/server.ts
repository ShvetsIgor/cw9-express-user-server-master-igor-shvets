import express, {Response, Request, NextFunction} from 'express';
import {apiRouter} from "./routers/apiRouter.js";
import {myLogger} from "./utils/logger.js";
import {HttpError} from "./errorHandler/HttpError.js";

export const launchServer = () => {
    const app = express();
    app.listen(3055, () => {
        console.log("Server runs at http://localhost:3055")
    })

    //============ MiddleWare миддлВар ===================

    app.use(express.json());                                                                    //замена парсинга бади с чанками (все под капотом теперь)

    //================== Routers =========================
                                                                                                // http://localhost:3000/api/users/2/Tom
                                                                                                // app.use('/api/users/:id/:userName', apiRouter) - в раутинге используем так
                                                                                                // req.params - объект, в котором содержатся значения
                                                                                                // const { id, userName } = req.params - деструктуризация объекта - в контроллере так

                                                                                                // http://localhost:3000/api/users?id=3&userName=Tom
                                                                                                // app.use('/api/users', apiRouter) - в раутинге используем
                                                                                                //const { id, userName } = req.query  - в контроллере так

    app.use('/api', apiRouter);

    app.use((req, res) => {
        myLogger.log("Wrong request. Page not found")
        res.status(404).send("Page not found")
    })

    //error Handler
    app.use((err: Error, req: Request, res: Response, next: NextFunction)=> {

        if (err instanceof HttpError) {
            res.status(err.status).send(err.message);
        }
        else if (err instanceof Error) {
            res.status(400).send('Uncorrected error ' + err.message)
        }
        else  {
            res.status(500).send('Unknown Server Error ' + err);
        }
    })
}
import express from "express";
import cors from 'cors';
import morgan from 'morgan';
import { dirname } from "path";
import { fileURLToPath } from "url";
import './dbConfig.js'

// se crea objeto SERVIDOR
export default class Server {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3000;
        this.middlewares()
    }

    //metodos
    middlewares() {
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(morgan('dev'))

        //archivo estático /public/index.html
        const __dirname = dirname(fileURLToPath(import.meta.url));
        // console.log(__dirname+'../../public')
        this.app.use(express.static(__dirname + '/../../public'))
    }

    listen() {
        this.app.listen(this.port, () => console.info(`El servidor se está ejecutando en el puerto: http://localhost:${this.port}/`))
    }
}
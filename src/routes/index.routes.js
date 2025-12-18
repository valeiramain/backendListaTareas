//sólo informacion de las rutas de la BD
//enrutador, para diseñar las propias rutas
import { Router } from "express";
import tareasRoutes from "./tareas.routes.js";

//objeto router con todos los metodos de Router
const router = Router()

//directorio de todas las rutas
//contruir la ruta: http://localhost:3000/api/tareas/test
router.use('/tareas',tareasRoutes)

export default router;


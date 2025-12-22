//sólo informacion de las rutas de la BD
//enrutador, para diseñar las propias rutas
import { Router } from "express";

// importo "router" de tareas.routes.js y le pongo el nombre que quiero
import tareasRoutes from "./tareas.routes.js";

//objeto router con todos los metodos de Router
const router = Router()

//directorio de todas las rutas
//contruir la ruta con la forma:  http://localhost:3000/api/tareas/test
router.use('/tareas',tareasRoutes)

export default router;


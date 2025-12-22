import { Router } from "express";
import { prueba } from "../controllers/tareas.controllers.js";
import { crearTarea } from "../controllers/tareas.controllers.js";

const router = Router()

//aqui diseñamos las rutas para trabajar con las tareas. GET, POST, PUT O PATCH, DELETE

//Ruta de test, metodo GET
// router.route('/test').get(prueba)

// ruta: test (ES DE PRUEBA, DEBE BORRARSE DESPUES DE PROBAR)
router.route("/test").get(prueba)

// ruta para dar de ALTA una tarea. POST
router.route("/").post(crearTarea)

export default router;
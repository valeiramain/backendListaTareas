import { Router } from "express";
import { borrarTarea, prueba } from "../controllers/tareas.controllers.js";
import { crearTarea } from "../controllers/tareas.controllers.js";
import { listarTareas } from "../controllers/tareas.controllers.js";
import { obtenerTareaId } from "../controllers/tareas.controllers.js";
import {editarTarea} from "../controllers/tareas.controllers.js";


const router = Router()

//aqui diseñamos las rutas para trabajar con las tareas. GET, POST, PUT O PATCH, DELETE


// ruta: test (ES DE PRUEBA, DEBE BORRARSE DESPUES DE PROBAR)
router.route("/test").get(prueba)

// ruta para dar de ALTA una tarea: POST y para listar tareas: GET
router.route("/").post(crearTarea).get(listarTareas)

// ruta para listar, editar y borrar por ID
router.route("/:id").get(obtenerTareaId).put(editarTarea).delete(borrarTarea)
export default router;


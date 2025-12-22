import { Router } from "express";
import { prueba } from "../controllers/tareas.controllers.js";

const router = Router()

//aqui diseñamos las rutas para trabajar con las tareas. GET, POST, PUT O PATCH, DELETE

//Ruta de test, metodo GET
// router.route('/test').get(prueba)

// ruta: test
router.route("/test").get((req,res)=>{
    console.log('consulta de prueba')
    res.send('Esto es un ejemplo de respuesta desde el backend')
})


export default router;
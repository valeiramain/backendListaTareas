import { Router } from "express";

const router = Router()

//aqui diseñamos las rutas para trabajar con las tareas. GET, POST, PUT O PATCH, DELETE

//Ruta de test, metodo GET
router.route('/test').get((req,res)=>{
    console.log('consulta de prueba')
    res.send('Esto es una prueba desde el backend')
})

export default router;
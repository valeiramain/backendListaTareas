import Tarea from "../models/tarea.js";


export const prueba = (req,res)=>{
    // lógica a realizar
    console.log('consulta de prueba')
    res.send('Esto es un ejemplo de respuesta desde el backend')
}

export const crearTarea = async (req,res)=>{
    try{
        //en 'req' vienen los datos de la tarea
        console.log(req.body)

        const tareaNueva = new Tarea(req.body)
        //guarda en BD
        await tareaNueva.save()
        res.status(201).json({mensaje:"La tarea fue creada correctamente."})
    }catch(error){
        console.error(error)
        //500 es error interno en el backend
        res.status(500).json({mensaje:"Ocurrió un error al intentar crear una tarea."})
    }
}

// const editarTarea =(req,res)=>{
    
// }

// const borrarTarea =(req,res)=>{
    
// }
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

export const listarTareas = async (req,res) =>{
    try{
        const tareas = await Tarea.find()
        res.status(200).json(tareas)
    } catch(error){
        console.error(error)
        res.status(500).json({mensaje: 'cocurrió un error al intentar listar las tareas'})
    }
}

// GER POR ID
export const obtenerTareaId = async (req,res)=>{
    try{
        const tareaBuscada = await Tarea.findById(req.params.id)
        if (!tareaBuscada){
            return res.status(404).json({mensaje:"No se encontró la tarea con el ID enviado"})
        }
        res.status(200).json(tareaBuscada)
    }catch(error){
        console.error(error)
        res.status(500).json({mensaje:"Ocurrió un error al intentar listar una tarea por ID"})
    }
}

//EDITAR/UPDATE POR ID

export const editarTarea = async (req,res) =>{
    try{
        const tareaBuscada = await Tarea.findById(req.params.id)
        if (!tareaBuscada){
            return res.status(404).json({mensaje:"No se encontró la tarea con el ID enviado"})
        }

        await Tarea.updateOne({_id: req.params.id},req.body)
        res.status(200).json({mensaje:"La tarea fue actualizada correctamente."})

    }catch(error){
        console.error(error)
        res.status(500).json({mensaje:"Ocurrió un error al intentar actualizar la tarea del ID enviado"})
    }
}

// borrar por ID

export const borrarTarea = async (req,res) =>{
    try{

        const tareaBarrada = await Tarea.findByIdAndDelete(req.params.id)
        if (!tareaBarrada){
            return res.status(404).json({mensaje:'No se encontró la tarea con el ID enviado'})
        }
        res.status(200).json({mensaje:'Tarea Borrada correctamente'})
    }catch(error){
        console.error(error)
        res.status(500).json({mensaje:'Ocurrió un error al intentar borrar la ptarea por ID'})
    }
}
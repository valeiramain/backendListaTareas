import mongoose, { Schema } from 'mongoose'

const tareaSchema = new Schema(
    {
        tarea: {
            type: String,
            minLength: 5,
            maxLength: 50,
            required: true,
            unique: true
        },
    },
    {
        timestamps: true
    }
);


// el nombre del modelo va en SINGULAR. Mongo adiciona la colección tarea's'. agrega la 's'
const Tarea = mongoose.model('tarea', tareaSchema)

export default Tarea;

import { Persona } from '../models/Persona.js'
import { 
    addPersona,
    addPersonaAt,
    getPersona,
    getPersonas,
    removePersonaAt,
    updatePersonaAt } from '../database/basededatos.js'

    const controlador = {
        funGet : (req, res) => {
            res.status(200).json({'msg' : 'Gestión del vector', 'valores' : getPersonas()})
        },
        funGetAt : (req, res) => {
            let indice = parseInt(req.params.id,10)
            res.status(200).json({'pos' : parseInt(req.params.id,10), 'persona' : getPersona(indice)})
        },
        funPostAt : (req, res) => {
            let nuevaPersona = new Persona(req.body.nombre, req.body.edad)

            addPersonaAt(nuevaPersona, req.params.id)
            res.status(201).json({'msg' : 'Elemento insertado', 'valores' : getPersonas()});
        },
        funPost : (req, res) => {
            let nuevaPersona = new Persona(req.body.nombre, req.body.edad)

            addPersona(nuevaPersona)
            res.status(201).json({'msg' : 'Elemento insertado', 'valores' : getPersonas()});
        },
        funDelete : (req, res) => {
            let indice = parseInt(req.params.id,10)

            removePersonaAt(indice);
            res.status(200).json({'msg' : 'Elemento borrado', 'valores' : getPersonas()});
        },
        funPut : (req, res) => {
            let indice = parseInt(req.params.id,10)
            let nuevaPersona = new Persona(req.body.nombre, req.body.edad)
            
            updatePersonaAt(indice, nuevaPersona);
            res.status(200).json({'msg' : 'Elemento modificado', 'valores' : getPersona(indice)})
        }
}

export default controlador
// export {
//     funGet,
//     funGetAt,
//     funPost,
//     funPostAt,
//     funDelete,
//     funPut
// }
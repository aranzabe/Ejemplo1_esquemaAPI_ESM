import { Router } from 'express';
export const router = Router();
import controlador from  '../controllers/controlador.js'
import { enLimite } from '../middlewares/middleware.js'


router.get('/',controlador.funGet);
//Comentar las dos siguientes líneas para probar las subrrutas de /acceso
router.get('/:id', enLimite, controlador.funGetAt);
router.post('/',controlador.funPost);
router.post('/:id',controlador.funPostAt);
router.delete('/:id', enLimite, controlador.funDelete);
router.put('/:id',  enLimite, controlador.funPut);

// router.route('/acceso') 
//     .get(mids.ejemploParaRutas, (req, res) => { 
//         res.status(200).json({'msg':'Acceso con get!!'});
//     })
//     .post(mids.ejemploParaRutas, (req, res) => {
//         res.status(202).json({'msg':'Acceso con post!!'});
//     });

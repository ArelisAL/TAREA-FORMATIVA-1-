import { Router } from 'express';
import { 
    getAllEquipos, 
    getEquipoById, 
    createEquipo 
} from "../controller/EquiposController.js";

const router = Router();

router.get('/equipos', getAllEquipos);
router.get('/equipos/:id', getEquipoById);
router.post('/equipos', createEquipo);

export default router;
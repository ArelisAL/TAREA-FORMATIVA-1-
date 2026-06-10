import {Router} from 'express'
import { Equipos } from '../db/models/Equipos.js';
import { 
    getAllEquipos,
    getEquipoById,
     createnuevoEquipo 
    } from '../controller/EquiposController.js';

const router = Router();
router.get('/equipos', getAllEquipos);
router.get('/equipos/:id', getEquipoById);
router.post('/equipos', createnuevoEquipo);

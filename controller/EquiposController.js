import {Equipos} from '../db/models/Equipos.js';

export const getAllEquipos = async (req, res) => {
    try {
        const equipos = await Equipos.findAll();
        res.json(equipos);
    }
    catch (error) {
        res.status(500).json({ error: 'Error al obtener los equipos' });
    }
};

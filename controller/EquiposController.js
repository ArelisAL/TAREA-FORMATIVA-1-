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
export const getEquipoById = async (req, res) => {
    try {
        const { id } = req.params;
        const equipo = await Equipos.findByPk(id);
        if (equipo) {
            res.json(equipo);
        } else {
            res.status(404).json({ error: 'Equipo no encontrado' });
        }   
    }
    catch (error) {
        res.status(500).json({ error: 'Error al obtener el equipo' });
    }
};
export const createnuevoEquipo = async (req, res) => {
    try {
        const { nombre, ciudad, pais, estadio, fundacion } = req.body;
        const nuevoEquipo = await Equipos.create({ nombre, ciudad, pais, estadio, fundacion });
        res.status(201).json(nuevoEquipo);
    }
    catch (error) {
        res.status(500).json({ error: 'Error al crear el equipo' });
    }
};
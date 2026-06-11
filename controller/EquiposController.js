import { Equipo } from '../model/EquiposModel.js';

// COMMIT 1: Método para traer todos los equipos
export const getAllEquipos = async (req, res) => { 
    try {
        const equipos = await Equipo.findAll();
        res.json(equipos);
    } catch (error) {
        console.error('Error al obtener equipos: ', error);
        return res.status(500).json({ error: 'Error al obtener los equipos' });
    }
};

// COMMIT 2: Método para obtener un equipo por ID
export const getEquipoById = async (req, res) => {
    try {
        const { id } = req.params;
        const equipo = await Equipo.findByPk(id);
        if (!equipo) {
            return res.status(404).json({ error: 'Equipo no encontrado' });
        }
        res.json(equipo);
    } catch (error) {
        console.error('Error al obtener equipo: ', error);
        return res.status(500).json({ error: 'Error al obtener el equipo' });
    }
};

// COMMIT 3: Método para registrar/crear un nuevo equipo
export const createEquipo = async (req, res) => {
    try {
        const { nombre, ciudad, pais, estadio, anioFundacion } = req.body;
        
        // Validación manual de campos para mitigar errores de datos vacíos
        if (!nombre || !ciudad || !pais || !estadio || !anioFundacion) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }

        const newEquipo = await Equipo.create({ nombre, ciudad, pais, estadio, anioFundacion });
        res.status(201).json(newEquipo);
    } catch (error) {
        console.error('Error al crear equipo: ', error);
        return res.status(500).json({ error: 'Error al crear el equipo' });
    }
};
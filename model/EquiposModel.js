import {dataTypes, Model} from 'sequelize';
import {sequelize} from '../db/conexion.js';   

export const EquiposModel = sequelize.define('equipos', {
    id: {
        type: dataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: dataTypes.STRING,
        allowNull: false
    },
    ciudad: {
        type: dataTypes.STRING,
        allowNull: false
    },
    pais: {
        type: dataTypes.STRING,
        allowNull: false
    },
    estadio: {
        type: dataTypes.STRING,
        allowNull: false
    },
    fundacion: {
        type: dataTypes.INTEGER,
        allowNull: false
    }

});

import { Sequelize } from 'sequelize';
import { 
    DB_HOST, 
    DB_DATABASE, 
    DB_USERNAME, 
    DB_PASSWORD 
} from '../config/config.js';

export const sequelize = new Sequelize(
    DB_DATABASE, 
    DB_USERNAME, 
    DB_PASSWORD, 
    {
        host: DB_HOST,
        dialect: 'mysql', // Aquí puedes usar la variable DB_CONNECTION si prefieres
        port: 3306
    }
);
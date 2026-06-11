import express from 'express';
import { sequelize } from './db/conexion.js';
import equiposRouter from './router/EquiposRouter.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api', equiposRouter);

const main = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ force: true });
        console.log('All models were synchronized successfully.');
        console.log('Connection has been established successfully.');
        
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}`);
        });
    } catch (error) {
        console.error(`Error ${error}`);
    }
};

main();
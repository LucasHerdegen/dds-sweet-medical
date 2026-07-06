import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { connectToDatabase } from './config/database.js';
import { globalErrorHandler } from './middlewares/globalErrorHandler.js';
import router from './routes/router.js';

const app = express();
app.use(express.json());
app.use(
	cors({
		origin: process.env.ALLOWED_ORIGINS
			? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim())
			: true
	})
);

app.use(router);

const swaggerOptions = {
	definition: {
		openapi: '3.0.0',
		info: {
			title: 'Sweet Medical API',
			version: '1.0.0',
			description: 'Documentación de la API de reserva de turnos médicos'
		},
		servers: [{ url: `http://localhost:${process.env.SERVER_PORT}` }]
	},
	apis: ['./controllers/**/*.js', './routes/**/*.js', './zod-schemas/**/*.js']
};

const swaggerDocs = swaggerJSDoc(swaggerOptions);

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

const PORT = process.env.PORT || process.env.SERVER_PORT || 3000;

app.get('/health', (req, res) =>
{
	res.status(200).json({
		status: 'UP',
		timeStamp: new Date().toString(),
		port: PORT
	});
});

await connectToDatabase();

app.use(globalErrorHandler);

app.listen(PORT, () =>
{
	console.log(`Backend escuchando en puerto ${PORT}`);
	console.log(`Documentación disponible en http://${process.env.HOST}:${PORT}/swagger`);
});

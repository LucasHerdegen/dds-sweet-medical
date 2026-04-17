import "dotenv/config";
import express from "express";
import cors from "cors";
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGINS
      ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim())
      : true,
  })
);

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Sweet Medical API',
      version: '1.0.0',
      description: 'Documentación de la API de reserva de turnos médicos',
    },
    servers: [{ url: `http://localhost:${process.env.SERVER_PORT}` }],
  },
  apis: [], // ojo, por ahora vacio pero despues cuando se agreguen controllers hay que meterlos
};

const swaggerDocs = swaggerJSDoc(swaggerOptions);

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.get('/hello', (req, res) => {
  res.json({ message: 'hello world' });
});

const PORT = process.env.SERVER_PORT;

app.get("/health", (req, res) => {
  res.status(200).json({
    status: 'UP',
    timeStamp: new Date().toString(),
    port: PORT
  });
});

app.listen(PORT, () => {
  console.log(`Backend escuchando en puerto ${PORT}`);
  console.log(`Documentación disponible en http://localhost:${PORT}/swagger`);
});
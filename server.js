// File: backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

// Servidor HTTP
const app = express();

// Configuraciones al servdor http
app.use(bodyParser.json());
app.use(cors());

// Conexion a la base de datos MongoDB
///mongodb://localhost:27017/SistemaClinicaPediatrica
//mongodb://DAMA:27017/SistemaClinicaPediatrica
//mongoose.connect("mongodb://localhost:27017/SistemaClinicaPediatrica")
mongoose.connect(process.env.MONGODB_URI, 
    { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(() => console.log("Conectado a MongoDB"))
.catch(err => console.error("Error al conectar a MongoDB:", err));

// Rutas de la API
// Rutas de autenticacion
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Rutas de pacientes
const pacienteRoutes = require('./routes/paciente');
app.use('/api/pacientes', pacienteRoutes);

// Puerto para back
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
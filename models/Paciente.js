const mongoose = require('mongoose');
const PacienteSchema = new mongoose.Schema({
    nombre: {
        type: String, required: true
    }
});

module.exports = mongoose.model('Paciente', PacienteSchema);


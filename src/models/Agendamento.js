const mongoose = require('mongoose');

const AgendamentoSchema = new mongoose.Schema({
    tutor: {
        type: String,
        required: true
    },
    pet: {
        type: String,
        required: true
    },
    mensagem: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const Agendamento = mongoose.model('Agendamento', AgendamentoSchema);

module.exports = Agendamento;
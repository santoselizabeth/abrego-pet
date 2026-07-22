const express = require('express');
const router = express.Router();

const Agendamento = require('../models/Agendamento');

router.post('/', async (req, res) => {
    try {
        const { tutor, pet, mensagem } = req.body;

        // Validação preventiva no servidor
        if (!tutor || !pet || !mensagem) {
            return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios.' });
        }

        const novoAgendamento = await Agendamento.create({ tutor, pet, mensagem });
        res.status(201).json(novoAgendamento);
    } catch (error) {
        res.status(400).json({ mensagem: 'Erro ao criar agendamento', erro: error.message });
    }
});


router.get('/', async (req, res) => {
    try {
        const agendamentos = await Agendamento.find();
        res.status(200).json(agendamentos);
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar agendamentos', erro: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deletar = await Agendamento.findByIdAndDelete(req.params.id);
        
        if (!deletar) {
            return res.status(404).json({ mensagem: 'Agendamento não encontrado' });
        }

        res.status(200).json({ mensagem: 'Agendamento removido com sucesso!', deletar });
    } catch (error) {
        res.status(400).json({ mensagem: 'Erro ao deletar agendamento', erro: error.message });
    }
});

module.exports = router;
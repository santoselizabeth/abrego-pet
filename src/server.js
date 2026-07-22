const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const conectarDB = require('./config/db');
const rotasAgendamentos = require('./routes/agendamentos');

const app = express();

app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:5500', 'https://seu-site.vercel.app']
}));
app.use(express.json());

app.use('/agendamentos', rotasAgendamentos);

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
    await conectarDB();
    
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT} 🚀`);
    });
};

iniciarServidor();
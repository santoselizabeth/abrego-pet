const mongoose = require('mongoose'); 
const conectarDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI); 
        console.log('MongoDB Conectado com sucesso! 🚀')
    } catch(error){
        console.error('Erro ao conectar ao MongoDB', error);
        process.exit(1);
    }
}

module.exports = conectarDB;
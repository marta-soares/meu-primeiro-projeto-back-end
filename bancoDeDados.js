const mongoose = require('mongoose') // require atribui o pacote para a constante
require('dotenv').config()

async function conectaBancoDeDados() {
    try{
        console.log('Conexao com o banco de Dados iniciou')

        await mongoose.connect(process.env.MONGO_URL)
    
        console.log("Conexao com o banco de Dados feita com sucesso!")
    } catch(erro) {
        console.log(erro)
    }
}

module.exports = conectaBancoDeDados
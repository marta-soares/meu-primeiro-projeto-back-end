const express = require("express")

const router = express.Router() // defini a rota

const app = express()
const porta = 3333

const mulheres = [   // defini uma lista
    {   
        nome: 'Simara Conceicao',
        imagem: 'https://github.com/simaraconceicao.png',
        minibio: 'Desenvolvedora e instrutora'
    },
    {   
        nome: 'Iana Chan',
        imagem: 'https://github.com/3JCXBqP.png',
        minibio: 'Fundadora do PrograMaria'
    },
    {   
        nome: 'Nina da Hora',
        imagem: 'https://github.com/3FKpFaz.png',
        minibio: 'Hacker antirracista'
    }
]

function mostraMulheres(request, response) {
    response.json(mulheres)
}

function mostraPorta() {
    console.log("Servidor criado e rodando na porta ", porta)
}

app.use(router.get('/mulheres', mostraMulheres))
app.listen(porta, mostraPorta)
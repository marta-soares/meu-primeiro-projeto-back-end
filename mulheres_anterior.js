const express = require("express") // aqui estou iniciando o express

const router = express.Router() // defini a rota
const { v4: uuidv4 } = require('uuid')

const conectaBancoDeDados = require('./bancoDeDados') // ligando ao arquivo banco de dados
conectaBancoDeDados() // chamando a função que conecta o banco de dados

const app = express() // aqui estou iniciando o app
app.use(express.json())
const porta = 3333 // aqui estou criando a porta

// aqui estou criando lista inicial de mulheres
const mulheres = [   // defini uma lista
    {   
        id: '1',
        nome: 'Simara Conceicao',
        imagem: 'https://github.com/simaraconceicao.png',
        minibio: 'Desenvolvedora e instrutora',
    },
    {   
        id: '2',
        nome: 'Iana Chan',
        imagem: 'https://github.com/3JCXBqP.png',
        minibio: 'Fundadora do PrograMaria',
    },
    {   
        id: '3',
        nome: 'Nina da Hora',
        imagem: 'https://github.com/3FKpFaz.png',
        minibio: 'Hacker antirracista',
    }
    
]

// GET
function mostraMulheres(request, response) {
    response.json(mulheres)
}

// POST
function criaMulher(request, response) {
    const novaMulher = {
        id: uuidv4(),
        nome: request.body.nome,
        imagem: request.body.imagem,
        minibio: request.body.minibio
    }

    mulheres.push(novaMulher) // receba, empurrando a nova mulher para a lista de mulheres

    response.json(mulheres)
}

// PATCH
function corrigeMulher(request, response) {
    function encontraMulher(mulher) {
        if (mulher.id === request.params.id) {
            return mulher
        }
    }

    const mulherEncontrada = mulheres.find(encontraMulher)

    if (request.body.nome) {
        mulherEncontrada.nome = request.body.nome
    }

    if (request.body.minibio) {
        mulherEncontrada.minibio = request.body.minibio
    }

    if (request.body.imagem) {
        mulherEncontrada.imagem = request.body.imagem
    }

    response.json(mulheres)
}

 // DELETE
 function deletaMulher(request, response) {
     function todasMenosEla(mulher) {
        if (mulher.id !== request.params.id) {
            return mulher
        }
     }

     const mulheresQueFicaram = mulheres.filter(todasMenosEla)

      response.json(mulheresQueFicaram)
}

// PORTA 
function mostraPorta() {
    console.log("Servidor criado e rodando na porta ", porta)
}

app.use(router.get('/mulheres', mostraMulheres)) // configurei rota GET /mulheres
app.use(router.post('/mulheres', criaMulher)) // configurei rota POST /mulheres
app.use(router.patch('/mulheres/:id', corrigeMulher)) // configurei rota PATCH /mulheres/:id
app.use(router.delete('/mulheres/:id', deletaMulher)) // configurei rota DELETE /mulheres/:id
app.listen(porta, mostraPorta) // servidor ouvindo a porta
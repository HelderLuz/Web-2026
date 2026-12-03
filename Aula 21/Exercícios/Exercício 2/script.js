const form = document.querySelector('form')
form.addEventListener('submit', async (e) => {
    e.preventDefault()

    const cep = document.querySelector('#cep').value
    const dados = await buscarCEP(cep)

    if (dados)
        criarCard(dados)
})

async function buscarCEP(cep) {
    const mensagem = document.querySelector('#erro')
    mensagem.style.display = 'none'
    const url = `https://viacep.com.br/ws/${cep}/json/`

    try {
        const resposta = await fetch(url)
        
        if (resposta.ok) {
            return await resposta.json()
        }
    }catch(erro) {
        mensagem.style.display = 'block'
    }

    return null
}

function criarCard(dados) {
    const divResultado = document.querySelector('#resultado')

    const card = document.createElement('div')
    const pCidade = document.createElement('p')
    const pBairro = document.createElement('p')
    const pLogradouro = document.createElement('p')

    pCidade.textContent = `Cidade ${dados.localidade}`
    pBairro.textContent = `Bairro: ${dados.bairro}`
    pLogradouro.textContent = `Logradouro: ${dados.logradouro}`

    card.append(pCidade, pBairro, pLogradouro)

    divResultado.append(card)
}
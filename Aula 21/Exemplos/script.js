async function getDados() {
  const url = 'https://jsonplaceholder.typicode.com/todos'

  const resposta = await fetch(url)
  const dados = await resposta.json()

  return dados
}

function adicionarLinha(nota) {
    const tbody = document.querySelector('tbody')

    const linha = document.createElement('tr')
    const tdUserID = document.createElement('td')
    const tdID = document.createElement('td')
    const tdTitulo = document.createElement('td')
    const tdCompletado = document.createElement('td')

    tdUserID.textContent = nota.userId
    tdID.textContent = nota.id
    tdTitulo.textContent = nota.title
    tdCompletado.textContent = Boolean(nota.completed) ? '✔️' : '❌'

    linha.append(tdUserID, tdID, tdTitulo, tdCompletado)
    tbody.append(linha)
}

document.addEventListener('DOMContentLoaded', async () => {
    const dados = await getDados()
    .catch((erro) => {
        console.error('Erro buscando dados:', erro)
    })
    
    dados.forEach(dado => {
        adicionarLinha(dado)
    });
})
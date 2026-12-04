function criarLinha(animal) {
  const { tipo, nome, idade, peso, cor } = animal

  const tbody = document.querySelector('tbody')

  const linha = document.createElement('tr')
  const tdTipo = document.createElement('td')
  const tdNome = document.createElement('td')
  const tdIdade = document.createElement('td')
  const tdPeso = document.createElement('td')
  const tdCor = document.createElement('td')
  const tdEditar = document.createElement('td')
  const tdRemover = document.createElement('td')
  const spanCor = document.createElement('span')

  tdTipo.textContent = tipo
  tdNome.textContent = nome
  tdIdade.textContent = idade
  tdPeso.textContent = peso
  tdCor.appendChild(spanCor)
  spanCor.style.backgroundColor = cor

  const btnEditar = document.createElement('button')
  btnEditar.textContent = 'Editar'
  tdEditar.appendChild(btnEditar)

  const btnRemover = document.createElement('button')
  btnRemover.textContent = 'Remover'
  tdRemover.appendChild(btnRemover)

  linha.append(tdTipo, tdNome, tdIdade, tdPeso, tdCor, tdEditar, tdRemover)
  tbody.appendChild(linha)
}

function atualizarLinha(animal, numeroLinha) {
  const tbody = document.querySelector('tbody')
  const linha = tbody.querySelectorAll('tr')[numeroLinha]

  linha.cells[0].textContent = animal.tipo
  linha.cells[1].textContent = animal.nome
  linha.cells[2].textContent = animal.idade
  linha.cells[3].textContent = animal.peso
  linha.cells[4].querySelector('span').style.backgroundColor = animal.cor
}

export { criarLinha, atualizarLinha }
function recuperar() {
  if (!localStorage.getItem('animais')) 
    return []
     
  try {
    return JSON.parse(localStorage.getItem('animais'))
  } catch (error) {
    console.error('Erro ao recuperar os animais do localStorage:', error)
  }
}

function gravar(animal) {
  const animais = recuperar()

  animais.push(animal)
  salvarDados(animais)
}

function editar(index, animal) {
  const animais = recuperar()

  if (index >= 0 && index < animais.length) {
    animais[index] = animal 

    salvarDados(animais)
  } else {
    console.error('Índice inválido para edição:', index)
  }
}

function remover(index) {
  const animais = recuperar()

  if (index >= 0 && index < animais.length) {
    animais.splice(index, 1)

    salvarDados(animais)
  } else {
    console.error('Índice inválido para remoção:', index)
  }
}

function salvarDados(animais) {
  try {
    localStorage.setItem('animais', JSON.stringify(animais))
  } catch (e) {
    console.error('Erro ao salvar dados:', e)
  }
}

export { gravar, recuperar, editar, remover }
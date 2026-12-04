import { gravar, recuperar, editar, remover } from './armazenamento.js'
import { criarLinha, atualizarLinha } from './tabela.js'

var numeroLinha = 0

const form = document.querySelector('form')
form.addEventListener('submit', (e) => {
  e.preventDefault()

  const formData = new FormData(form)
  const animal = Object.fromEntries(formData.entries())

  criarLinha(animal)
  gravar(animal)
})

document.addEventListener('DOMContentLoaded', () => {
  const animais = recuperar()
  animais.forEach(animal => criarLinha(animal))
})

const table = document.querySelector('table')
table.addEventListener('click', (e) => {
  if (e.target.tagName !== 'BUTTON') 
    return

  const linha = e.target.closest('tr')

  if (e.target.textContent === 'Remover') {
    remover(linha.rowIndex - 1)
    linha.remove()
  }

  if (e.target.textContent === 'Editar') {
    const animais = recuperar()
    const animal = animais[linha.rowIndex - 1]

    const form = document.querySelector('form')
    form.elements['tipo'].value = animal.tipo
    form.elements['nome'].value = animal.nome
    form.elements['idade'].value = animal.idade
    form.elements['peso'].value = animal.peso
    form.elements['cor'].value = animal.cor

    numeroLinha = linha.rowIndex - 1

    const divEdicao = document.querySelector('#edicao')
    const btnAdicionar = document.querySelector('form button[type="submit"]')
    divEdicao.style.display = 'flex'
    btnAdicionar.style.display = 'none'
  }
})


const btnAtualizar = document.querySelector('#atualizar')
btnAtualizar.addEventListener('click', (e) => {
  e.preventDefault()

  const formData = new FormData(form)
  const animal = Object.fromEntries(formData.entries())
  editar(numeroLinha, animal)
  atualizarLinha(animal, numeroLinha)
})

const btnCancelar = document.querySelector('#cancelar')
btnCancelar.addEventListener('click', (e) => {
  e.preventDefault()

  const divEdicao = document.querySelector('#edicao')
  const btnAdicionar = document.querySelector('form button[type="submit"]')
  form.reset()
  numeroLinha = 0
  divEdicao.style.display = 'none'
  btnAdicionar.style.display = 'block'
})
const form = document.querySelector('form')
form.addEventListener('submit', (e) => {
    e.preventDefault()

    const formData = new FormData(form)
    const livro = Object.fromEntries(formData.entries())
    adicionarLivro(livro)
    armazenarLivro(livro)
})

function adicionarLivro(livro) {
    const tbody = document.querySelector('tbody')

    const linha = document.createElement('tr')
    const tdTitulo = document.createElement('td')
    const tdAutor = document.createElement('td')
    const tdAno = document.createElement('td')
    const tdGenero = document.createElement('td')
    const tdPaginas = document.createElement('td')

    tdTitulo.textContent = livro.titulo
    tdAutor.textContent = livro.autor
    tdAno.textContent = livro.ano
    tdGenero.textContent = livro.genero
    tdPaginas.textContent = livro.paginas

    linha.append(tdTitulo, tdAutor, tdAno, tdGenero, tdPaginas)
    tbody.append(linha)
}

function armazenarLivro(livro) {
    let livros = []
    if (localStorage.getItem('livros'))
        livros = JSON.parse(localStorage.getItem('livros'))
    livros.push(livro)
    localStorage.setItem('livros', JSON.stringify(livros))
}

document.addEventListener('DOMContentLoaded', (e) => {
    if (localStorage.getItem('livros')) {
        let livros = JSON.parse(localStorage.getItem('livros'))

        for (const livro of livros) {
            adicionarLivro(livro)
        }
    }
})
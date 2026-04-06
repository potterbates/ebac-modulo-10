export class Categoria {
    #nome
    #valor
    constructor(nome) {
        this.#nome = nome
        this.#valor = 0
    }

    get nome() {
        return this.#nome
    }

    get valor() {
        return this.#valor
    }

    adicionarValor(valor) {
    this.#valor += Number(valor);
}

}

export class listaGastosPorCategoria {
    #categorias
    constructor(...categorias) {
        this.#categorias = categorias
    }

    get categorias() {
        return this.#categorias
    }

    obterCategoriaPorNome(nome) {
    return this.#categorias.find((categoria) => categoria.nome == nome)
}

    obterTotal() {
        return this.#categorias.reduce((total, categoria) => total + categoria.valor, 0)
    }
}




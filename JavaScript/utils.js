const obterElemento = (id) => document.getElementById(id)

export const valorNegativo = (valor) => valor < 0

export const atualizarInterface = (gastosPorCategoria) => {

    const categorias = gastosPorCategoria.categorias

    categorias.forEach(({nome, valor}) => {
        const elemento = obterElemento(nome);
        elemento.textContent = `${nome}: R$ ${valor.toFixed(2).replace(".", ",")}`;
    });

    const elementoTotal = obterElemento("total");
    elementoTotal.textContent = `Total: R$ ${gastosPorCategoria.obterTotal().toFixed(2).replace(".", ",")}`;
}

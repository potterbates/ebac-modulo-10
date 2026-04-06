import { Categoria, listaGastosPorCategoria } from "./classes.js";
import { valorNegativo, atualizarInterface } from "./utils.js";


//POO
const gastosPorCategoria = new listaGastosPorCategoria(
    new Categoria("Alimentação"),
    new Categoria("Academia"),
    new Categoria("Lazer"),
    new Categoria("Outros")
);

const formulario = document.getElementById("form");
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const valorInformado = formulario.elements.valor.value;
    const categoriaInformada = formulario.elements.categoria.value;

    if (valorNegativo(valorInformado)) {
        console.log("Por favor, insira um valor válido para o gasto.");
        return;
    }

    const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);
    categoria.adicionarValor(valorInformado);

    atualizarInterface(gastosPorCategoria)
    formulario.reset();
});
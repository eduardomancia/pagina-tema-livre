const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

// Lê um campo, converte para número e valida os limites
function lerNumero(id, nome, maximo) {
  const texto = document.getElementById(id).value.trim();
  if (texto === "") throw new Error("Preencha o campo " + nome);
  const numero = Number(texto);
  if (numero < 1 || numero > maximo) {
    throw new Error(nome + ": use um valor de 1 a " + maximo);
  }
  return numero;
}

// Executa quando o formulário é enviado
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não recarrega a página
  try {
    const series = lerNumero("series", "Séries", 10);
    const repeticoes = lerNumero("repeticoes", "Repetições", 50);
    const carga = lerNumero("carga", "Carga", 500);
    if (!Number.isInteger(series) || !Number.isInteger(repeticoes)) {
      throw new Error("Séries e repetições devem ser números inteiros");
    }
    resultado.textContent = "Volume total: " + series * repeticoes * carga + " kg";
  } catch (erro) {
    resultado.textContent = erro.message; // mostra o erro na página
  }
});
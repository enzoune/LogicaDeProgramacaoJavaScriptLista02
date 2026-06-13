function exercicio05() {
    let diagonalMaior, diagonalMenor, area;

    alert("Área do Losango");

    diagonalMaior = parseFloat(prompt("Digite o valor da diagonal maior: "));
    diagonalMenor = parseFloat(prompt("Digite o valor da diagonal menor: "));

    area = diagonalMaior * diagonalMenor / 2;

    alert(`A área do losango é: ${area.toFixed(2)}m²`);
}
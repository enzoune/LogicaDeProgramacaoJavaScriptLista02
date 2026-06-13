function exercicio08() {
    let base, altura, area;

    alert("Área do Paralelograma");

    base = parseFloat(prompt("Digite o valor da base: "));
    altura = parseFloat(prompt("Digite o valor da altura: "));

    area = base * altura;

    alert(`A área do paralelograma é: ${area.toFixed(2)}m²`);
}
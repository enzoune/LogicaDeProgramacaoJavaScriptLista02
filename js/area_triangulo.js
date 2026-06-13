function exercicio02() {
    let base, altura, area;

    alert("Área do Triângulo");

    base = parseFloat(prompt("Digite o valor da base: "));
    altura = parseFloat(prompt("Digite o valor da altura: "));

    area = base * altura / 2;

    alert(`A área do triângulo é: ${area.toFixed(2)}m²`);
}
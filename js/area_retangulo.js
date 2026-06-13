function exercicio01() {
    let base, altura, area;

    alert("Área do Retângulo");

    base = parseFloat(prompt("Digite o valor da base: "));
    altura = parseFloat(prompt("Digite o valor da altura: "));

    area = base * altura;

    alert(`A área do retângulo é: ${area.toFixed(2)}`);
}

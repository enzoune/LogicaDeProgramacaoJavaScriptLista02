function exercicio03() {
    let raio, area;

    alert("Área do Círculo");

    raio = parseFloat(prompt("Digite o valor do raio: "));

    area = 3.14 * raio ** 2;

    alert(`A área do círculo é: ${area.toFixed(2)}m²`);
}

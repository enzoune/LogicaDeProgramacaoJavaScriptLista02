function exercicio07() {
    let lado, area;

    alert("Área do Hexágono");

    lado = parseFloat(prompt("Digite o valor do lado: "));

    area = 6 * (lado ** 2) * 1.73205 / 4;

    alert(`A área do hexágono é: ${area.toFixed(2)}m²`);
}
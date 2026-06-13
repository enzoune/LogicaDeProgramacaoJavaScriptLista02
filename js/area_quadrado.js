function exercicio04() {
    let lado, area;

    alert("Área do Quadrado");

    lado = parseFloat(prompt("Digite o valor do lado: "));

    area = lado ** 2;

    alert(`A área do quadrado é: ${area.toFixed(2)}m²`);
}
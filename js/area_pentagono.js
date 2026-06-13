function exercicio06() {
    let lado, apotema, area;

    alert("Área do Pentágono");

    lado = parseFloat(prompt("Digite o valor do lado: "));
    apotema = parseFloat(prompt("Digite o valor da apótema: "));

    area = 5*lado*apotema/2;

    alert(`A área do pentágono é: ${area.toFixed(2)}m²`);
}
function calcular() {
    const valor = parseFloat(document.getElementById('valor').value);
    const meses = parseInt(document.getElementById('meses').value);
    const juros = parseFloat(document.getElementById('juros').value);

    if (isNaN(valor) || isNaN(meses) || isNaN(juros)) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    if (meses < 1 || meses > 36) {
        alert("A quantidade de parcelas deve ser de 1 a 36.");
        return;
    }

    const taxaDecimal = juros / 100;

    const cima = taxaDecimal * Math.pow(1 + taxaDecimal, meses);
    const baixo = Math.pow(1 + taxaDecimal, meses) - 1;
    const valorParcela = valor * (cima / baixo);
    const valorTotal = valorParcela * meses;

    document.getElementById('total').innerText = "R$ " + valorTotal.toFixed(2);
    document.getElementById('parcela').innerText = "R$ " + valorParcela.toFixed(2);

    const tabela = document.getElementById('tabela');
    tabela.innerHTML = "";

    let saldoRestante = valorTotal;

    for (let i = 1; i <= meses; i++) {
        saldoRestante = saldoRestante - valorParcela;
        
        if (saldoRestante < 0) {
            saldoRestante = 0;
        }

        const novaLinha = document.createElement('tr');
        novaLinha.innerHTML = `
            <td>${i}ª Parcela</td>
            <td>R$ ${valorParcela.toFixed(2)}</td>
            <td>R$ ${saldoRestante.toFixed(2)}</td>
        `;
        tabela.appendChild(novaLinha);
    }

    document.getElementById('resultado').classList.remove('escondido');
}
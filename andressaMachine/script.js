function converterNumero() {
    let n = Number(input_decimal.value);

    if (isNaN(n)) {
        resultado.innerHTML = "Valor inválido";
        return;
    }

    resultado.innerHTML = `
        Binário: ${n.toString(2)} <br>
        Octal: ${n.toString(8)} <br>
        Hexadecimal: ${n.toString(16)}
    `;
}

function converterAscii() {

        div_output.innerHTML = '';

        var caractere = input_ascii.value;
        var decimal = caractere.charCodeAt();

        div_output.style.display = 'block';

        div_output.innerHTML += "<b>Decimal: </b>" + decimal + '<br>';
        div_output.innerHTML += "<b>Binário: </b>" + decimal.toString(2) + '<br>';
        div_output.innerHTML += "<b>Hexadecimal: </b>" + decimal.toString(16) + '<br>';
    }
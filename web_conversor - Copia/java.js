function convert(){
    var de = document.getElementById('moedas').value;
    var para = document.getElementById('moeda').value;
    var quantia = document.querySelector('input[name="quantias"]').value;
    quantia = parseFloat(quantia);
    var resultado;
    if (isNaN(quantia)) {
        document.getElementById('result').textContent = "Por favor, insira um valor válido.";
        return;
    }
    if(de == 'Euro' && para == 'Dolar'){
       resultado = quantia * 1.09;
       document.querySelector('input[name="resultado"]').value = resultado.toFixed(2);
    }
    else if(de == 'Dolar' && para == 'Real'){
        resultado = quantia * 5;
        document.querySelector('input[name="resultado"]').value = resultado.toFixed(2);
    }
    else if(de == 'Dolar' && para == 'Euro'){
        resultado = quantia / 1.09;
        document.querySelector('input[name="resultado"]').value = resultado.toFixed(2);
    }
    else if(de == 'Euro' && para == 'Real'){
        resultado = quantia * 5.5;
        document.querySelector('input[name="resultado"]').value = resultado.toFixed(2);
    }
    else if(de == 'Real' && para == 'Euro'){
        resultado = quantia / 5.5;
        document.querySelector('input[name="resultado"]').value = resultado.toFixed(2);
    }
    else if(de == 'Real' && para == 'Dolar'){
        resultado = quantia / 5;
        document.querySelector('input[name="resultado"]').value = resultado.toFixed(2);
    }
    else{
        resultado = quantia;
        document.querySelector('input[name="resultado"]').value = resultado.toFixed(2);
    }
}
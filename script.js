let sala = [
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0]
];

function reservar(linha, coluna, cadeira){
    // verifica se à cadeira livre
    if(sala[linha][coluna]==0){
        // muda a matriz para ocupado
        sala[linha][coluna]==1
        // muda a cor da cadeira para vermelho
        cadeira.style.backgroundColor="red"

        document.getElementById("mensagem").innerText=
        "Cadeira reservada com sucesso";
    }else{
        document.getElementById("mensagem").innerText=
        "Essa cadeira já está ocupada";
    }
}
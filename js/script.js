const minhasImagens = [
    "./img/Gemini_Generated_Image_69jl9069jl9069jl.png",
    "./img/Gemini_Generated_Image_fzthcofzthcofzth.png",
    "./img/Gemini_Generated_Image_9ow6v69ow6v69ow6.png"
];

let indice = 0;

function mudarImagem(direcao) {
    const imagem = document.getElementById('foto-principal2');
    
    // Calcula o novo índice
    indice = indice + direcao;

    // Se for menor que 0, vai para a última
    if (indice < 0) {
        indice = minhasImagens.length - 1;
    } 
    // Se for maior que a lista, volta para a primeira
    else if (indice >= minhasImagens.length) {
        indice = 0;
    }

    imagem.src = minhasImagens[indice];
}





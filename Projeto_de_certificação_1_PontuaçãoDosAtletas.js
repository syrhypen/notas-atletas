// Aluno: Lucas Gabriel da Silva Cruz
let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];
function calcularMediaAtletas(lista) {
    for (let i = 0; i < lista.length; i++) {
        let atleta = lista[i];

        // ordenar notas crescente para eliminar a nota[0] e nota[4]
        let notasOrdenadas = atleta.notas.slice().sort(function(a, b){return b - a});
        //console.log(notasOrdenadas)
        // remover menor e maior, vai de de notas Ordenadas, começando em [1] e terminado no [3], [eliminado valorX valorX valorX eliminado]
        
        let notasValidas = notasOrdenadas.slice(1, 4);
        //console.log(notasValidas)

        // somar notas
        let soma = 0;
        notasValidas.forEach(function(nota){
            soma = soma + nota;
        });
        //console.log(soma)

        // calcular média
        let media = soma / notasValidas.length;
        //console.log(media)

        // começa pelo primeiro
        let notasExibicao = atleta.notas.slice()

        console.log(`Atleta: ${atleta.nome}`);
        console.log(`Notas Obtidas: ${notasExibicao}`);
        console.log(`Média Válida: ${media}\n`);
    }
}
//executa a função
calcularMediaAtletas(atletas);
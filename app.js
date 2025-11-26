alert('Boas vindas ao jogo do numero secreto');
let numeroMaximo = parseInt(Math.random() * 100 + 1);
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log (numeroSecreto);
let chute;
let tentativas = 1;

//função enquanto chute nao for igual ao n.s  
while (chute != numeroSecreto) {
  chute = prompt(`escolha um numero de 1 a ${numeroMaximo}`);
  //console.log e usada mais para o proprio desevolvedor
  //se o numeroSecreto for igual ao chute
  if (numeroSecreto == chute ) {
      break;
  } else {
      if ( numeroSecreto > chute) {
        alert(`o numero secreto e maior que ${chute}`);
      } else {
        alert(`o numero secreto e menor que ${chute}`);
      }
      tentativas = tentativas + 1;
      //para atribuir 1, pode usar ++
    tentativas++
  }
}

let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Isso ai! você descobriu o numero secreto ${numeroSecreto} com ${tentativas} ${palavraTentativas}`);


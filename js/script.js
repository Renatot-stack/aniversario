let velasAcesas = 0

const musica = document.getElementById('musica')

document.querySelectorAll('.chama').forEach(chama => {
  chama.addEventListener('click', () => {
    const vela = chama.parentElement;

    vela.classList.remove('acesa');
    vela.classList.add('apagando');

    chama.style.pointerEvents = 'none';
    chama.style.opacity = '0';
    chama.style.cursor = 'default'

    chama.classList.add('animar-apagar-chama'); 
    chama.style.pointerEvents = 'none';

    velasAcesas += 1
    velaApagada()
  });
});

document.querySelectorAll('.chama-v').forEach(chama => {
  chama.addEventListener('click', () => {
    const v = document.getElementById('v')

    v.classList.remove('opacidar')
    void v.offsetWidth;
    v.classList.add('opacidar');
    chama.style.pointerEvents = 'none';
    setTimeout(() => {chama.style.pointerEvents = 'auto';}, 5000);
  })
})

let popup = document.getElementById('pop-up')
function abrirPopUp(){
  if(!popup.open){
    popup.showModal()
  }
  popup.classList.remove('escurecer')
  void popup.offsetWidth;
  popup.classList.add('clarear')
}
function fecharPopUp(){
  if (velasAcesas === 13) {
    const video = document.getElementById('player');
    if (video) {
      video.pause();
    }
  }
  popup.classList.remove('clarear')
  popup.classList.add('escurecer')
  popup.addEventListener('animationend', function handler() {
    popup.close();
    popup.classList.remove('escurecer');
    popup.removeEventListener('animationend', handler);
  })
}
function velaApagada(){
  if(velasAcesas === 1){
    text.innerHTML = 'Aí vem bastante coisa... Espero que goste!'
    abrirPopUp()
  }
  if(velasAcesas === 2){
    text.innerHTML = abril161
    abrirPopUp()
  }
  if(velasAcesas === 3){
    text.innerHTML = poemaMeu
    abrirPopUp()
  }
  if(velasAcesas === 4){
    text.innerHTML = abril162
    abrirPopUp()
  }
  if(velasAcesas === 5){
    text.innerHTML = poemaDeBia
    abrirPopUp()
  }
  if(velasAcesas === 6){
    text.innerHTML = abril163
    abrirPopUp()
  }
  if(velasAcesas === 7){
    text.innerHTML = `Não sei se você reparou, mas "Feliz aniversário!" contando os\ncaracteres (tendo o espaço por exceção), são 17... a idade que você já tem.`
    abrirPopUp()
  }
  if(velasAcesas === 8){
    text.innerHTML = `<p>Eu trabalhei nesse site com coisas que ainda não tenho domínio, foi bastante difícil...</p>
    <video src='media/videos/desenhando o n.mkv' autoplay loop id="n-desenhando"></video>`
    abrirPopUp()
  }
  if(velasAcesas === 9){
    text.innerHTML = `Eu queria de fato cumprir com todas as minhas promessas, começando pelo dia 16.`
    abrirPopUp()
  }
  if(velasAcesas === 10){
    text.innerHTML = 'Eu penso em te dar presentes, dois começam com "g" e dois com "c".'
    abrirPopUp()
  }
  if(velasAcesas === 11){
    text.innerHTML = `<p>Uma linda flor para uma linda mulher ❤️</p>
    <div class='container-girassol'><img width="500px" src="LibreSprite/imagens/girassol.png" alt="Girassol"></div>`
    abrirPopUp()
  }
  if(velasAcesas === 12){
    text.innerHTML = "E aí? O site está bem redimensionado?"
    abrirPopUp()
  }
  if(velasAcesas === 15){
    text.innerHTML = `<div class='container-video'>
    <video width='300px' id='player' controls>
      <source id='video-t' src="media/videos/Coyote Theory - This Side of Paradise (Animated Music Video).mp4" type="video/mp4">
    </video>
    <div id="lyrics"></div>
    </div>`
    configVideo()
    abrirPopUp()
  }
  if(velasAcesas === 14){
    text.innerHTML = "Espero que esteja você esteja bem, feliz também."
    abrirPopUp()
  }
  if(velasAcesas === 13){
    text.innerHTML = 'Aceita cantar comigo?'
    abrirPopUp()
  }
  if(velasAcesas === 16){
    text.innerHTML = `Eu não quero ser incômodo, mas ainda têm espaço para mim em seu coração?`
    abrirPopUp()
  }
}

const abril161 = `Em um dia de 16 de abril, chego da escola e logo tenho coisas a fazer. Começo lavando os pratos, nada eu esperava de mágico, logo chega à noite e percebo uma coisa, "Feliz aniversár..." é aniversário de alguém.`

const abril162 = `Para não ficar como atrasado, logo mando o meu desejo de feliz aniversário, aí começa uma longa conversa, que passava dias de conversa, assunto vai, assunto vem, muitos temas convém.`

const abril163 = `Logo não é segredo entre nós dois a paixão que eu e você sentimos, e você sabe o que aconteceu, muitas coisas aconteceram...`

const poemaDeBia = `<div>Eu não sei como te dizer
Mas você já deve saber
Que eu amo demais você.

Não há palavras para te descrever
Eu só quero te dizer
Que não dá pra viver sem te ter.

Eu te amo tanto
Que em todo canto,
Como seria se você
Estivesse comigo.

Você é demais pra mim
E não sei quando enfim
Vou te ter só pra mim.

Nunca vou deixar
De te dizer
Que amo demais você. ❤️.
<div>
<p>&horbar; Escritora Anônima.</p>`

const poemaMeu = `Meus dias têm sido como noites de nuvens escuras,
Onde não vejo o brilho das estrelas,
Molho os sapatos na chuva,
Onde a aflição me procura.

Seria tão bom se esse desejo,
Que tenho em meu peito,
Fosse livre de todo pejo.
A gente pode dar um jeito?

O desejo que tenho de ver o brilho de novo,
Dias claros com conforto,
Ahh... sonho com isso há bastante tempo.

Ainda almejas me ter por inteiro?
Quem quer, sempre dá um jeito.
`

let text = document.getElementById('text')

function configVideo(){
  musica.pause()
  const letra = {
    0 : '<mark>This Side of Paradise</mark><br><mark style="background-color: white; color: black; border-radius: 0;">Coyote Theory</mark>',
    37 : "Me pergunto o porquê de meu coração estar saindo pela boca",
    42 : "<mark style='background-color: white; color: black; border-radius: 0;'>Eu nunca me apaixonei,</mark> eu estive sozinho",
    49 : "É como se eu estivesse vivendo a vida enquanto durmo",
    55 : "Amor tão forte que me faz sentir tão fraco",
    60 : "Você se sente só?<mark style='background-color: white; color: black; border-radius: 0;'> (Você se sente só?)</mark>",
    64 : "Nossos dedos dançam quando eles se encontram",
    69 : "Você parece tão solitária<mark style='background-color: white; color: black; border-radius: 0;'> (Você se sente só?)</mark>",
    73 : "Eu serei o único sonho que você procura",
    77 : "Então se você se sente só, não precisa me mostrar",
    82 : "Se você está sozinha, venha ficar sozinha comigo",

    87 : "Só<mark style='background-color: white; color: black; border-radius: 0;'> (Você se sente só?)</mark>",
    90 : "Paixão está falhando enquanto nós falamos",
    95 : "Você parece tão solitária<mark style='background-color: white; color: black; border-radius: 0;'> (Você se sente só?)</mark>",
    99 : "Você é o chão que meus pés não conseguem alcançar",
    103 : "Então, se você se sente só,<mark style='background-color: white; color: black; border-radius: 0;'> querida,</mark> você é brilhante",
    108 : "Se você está sozinha, venha ficar sozinha comigo",
    113 : '',
    121 : "Sob o luar pálido",
    129: "Sonhando com uma vida de circo",
    136 : "Carrosséis e rodas gigantes",
    144 : "Eu serei seu se você for minha",

    152 : "Porque eu me sinto só, eu me sinto tão sozinho",
    156 : "Se você me abraçar, eu serei o seu único...",

    160 : "Você se sente só?<mark style='background-color: white; color: black; border-radius: 0;'> (Você se sente só?)</mark>",
    163 : "Nossos dedos dançam quando eles se encontram",
    167 : "Você parece tão solitária<mark style='background-color: white; color: black; border-radius: 0;'> (Você se sente só?)</mark>",
    171 : "Eu serei o único sonho que você procura",
    175 : "Então se você se sente só, não precisa me mostrar",
    180 : "Se você está sozinha, venha ficar sozinha comigo",
    185 : '',
    207 : "Você se sente só?",
    211 : "Paixão está falhando enquanto nós falamos",
    215 : "Você parece tão solitária",
    220 : "Você é o chão que meus pés não conseguem alcançar",
    223 : "Então, se você se sente só, querida, você é brilhante",
    227 : "Se você está sozinha, venha ficar sozinha comigo",
    232 : ''
  }

  const audio = document.getElementById("player");
  const lyricsDiv = document.getElementById("lyrics");

  // transforma em array ordenado
  const timeline = Object.entries(letra)
    .map(([time, text]) => ({
      time: parseFloat(time),
      text: text
    }))
    .sort((a, b) => a.time - b.time);

  audio.addEventListener("timeupdate", () => {
    const currentTime = audio.currentTime;

    for (let i = 0; i < timeline.length; i++) {
      const comeco = timeline[i].time;
      const fim = timeline[i + 1]?.time || Infinity;

      if (currentTime >= comeco && currentTime < fim && comeco != 0) {
        lyricsDiv.innerHTML = `<mark>${timeline[i].text}</mark>`;
        break;
      } else if (currentTime >= comeco && currentTime < fim) {
        lyricsDiv.innerHTML = timeline[i].text;
        break;
      }
    }
  });
}
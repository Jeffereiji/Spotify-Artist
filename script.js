const burgerButton = document.getElementById('burgerButton');
const navbarLinks = document.querySelector('.navbar-links ul');

// Togge burger menu
burgerButton.addEventListener('click', () => {
    navbarLinks.classList.toggle('zctive');
});
const artistas = {
  Melanie: {
    nome: "Melanie Martinez",
    descricao: "Cantora americana com estilo alternativo.",
    musica: "Training Wheels.m4a"
  },
  Billie: {
    nome: "Billie Eilish",
    descricao: "Famosa por seu estilo sombrio e músicas marcantes.",
    musica: "Chihiro Billie.m4a"
  },
  Jão: {
    nome: "Jão",
    descricao: "Cantor brasileiro de pop alternativo.",
    musica: "Acontece.m4a"
  },
  Olivia: {
    nome: "Olivia Rodrigo",
    descricao: "Cantora e atriz, conhecida pelo hit 'Drivers License'.",
    musica: "Traitor.m4a"
  },
  Cas: {
    nome: "Cigarettes After Sex",
    descricao: "Banda americana de ambient pop e dream pop.",
    musica: "Apocalypse.m4a"
  },
  Lana: {
    nome: "Lana Del Rey",
    descricao: "Ícone do indie pop com músicas melancólicas.",
    musica: "Video gms.m4a"
  },
  Bruno: {
    nome: "Bruno Mars",
    descricao: "Cantor pop e soul com grande sucesso internacional.",
    musica: "When i was your man.m4a"
  }
};

function mostrarInfo(nome) {
  const artista = artistas[nome];
  document.getElementById("nomeArtista").innerText = artista.nome;
  document.getElementById("descricaoArtista").innerText = artista.descricao;

  const player = document.getElementById("player");
  player.src = artista.musica;
  player.play();
}
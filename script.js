function playMusic() {
  const music = document.getElementById("bg-music");
  music.play();
}

const weddingDate = new Date("2026-08-22T15:40:00+03:00");

function updateTimer() {
  const now = new Date();
  const diff = weddingDate - now;

  if (diff <= 0) {
    document.getElementById("timer").innerText = "Этот день настал!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("timer").innerText =
    `${days} д ${hours} ч ${minutes} м ${seconds} с`;
}

setInterval(updateTimer, 1000);

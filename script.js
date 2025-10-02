const dino = document.getElementById("dino");
const cactus = document.getElementById("obstacle");
const sc = document.querySelector("#score");

let score = 0;

function jump() {
  if (dino.classList != "jump") {
    dino.classList.add("jump");

    setTimeout(() => {
      score++;
      sc.innerText = score;
    }, 350);

    setTimeout(() => {
      dino.classList.remove("jump");
    }, 350);
  }
}

document.addEventListener("keydown", () => {
  jump();
});

let isAlive = setInterval(() => {
  let cactusLeft = parseInt(
    window.getComputedStyle(cactus).getPropertyValue("left")
  );

  let dinoTop = parseInt(
    window.getComputedStyle(dino).getPropertyValue("top")
  );

  if (cactusLeft < 50 && cactusLeft > 0 && dinoTop >= 140) {
    alert("Game Over!");
    score = 0;
  }
}, 10);

const game = document.getElementById("game");
const levelText = document.getElementById("level");
const storyText = document.getElementById("story");

let level = 1;

let map = [];

let playerPos = 0;

const levels = [
  {
    story: "Level 1: Forest Awakening",
    map: [
      0,0,0,1,0,
      0,1,0,1,0,
      0,1,0,0,0,
      0,0,0,1,2,
      1,1,0,0,0
    ]
  },
  {
    story: "Level 2: Crystal Cave",
    map: [
      0,1,0,0,2,
      0,1,0,1,0,
      0,0,0,1,0,
      1,1,0,0,0,
      0,0,0,1,0
    ]
  }
];

// 0 = empty
// 1 = wall
// 2 = goal

function loadLevel(lvl) {
  let data = levels[lvl - 1];
  map = [...data.map];

  storyText.innerText = data.story;
  levelText.innerText = lvl;

  render();
}

function render() {
  game.innerHTML = "";

  map.forEach((cell, i) => {
    let div = document.createElement("div");
    div.classList.add("tile");

    if (cell === 1) div.classList.add("wall");
    if (cell === 2) div.classList.add("goal");

    if (i === playerPos) {
      div.classList.add("player");
      div.innerText = "P";
    }

    div.onclick = () => move(i);

    game.appendChild(div);
  });
}

function move(index) {
  if (map[index] === 1) return;

  playerPos = index;
  render();

  if (map[index] === 2) {
    alert("Level Complete!");
  }
}

function nextLevel() {
  if (level < levels.length) {
    level++;
    playerPos = 0;
    loadLevel(level);
  } else {
    alert("You finished the game!");
  }
}

loadLevel(level);
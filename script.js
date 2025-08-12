const SECRET_CODE = "12345";
const JACKPOT_COLOR = "gold";
const JACKPOT_SECTOR_INDEX = 2; 
let balance = 0;
let rotation = 0;

const wheel = document.getElementById("wheel");
const balanceDisplay = document.getElementById("balance");
const jackpotImg = document.getElementById("jackpotImg");

const colorOptions = ["red", "yellow", "black", "blue", "green", "purple", "pink"];
let sectors = [];

function generateSectors() {
  sectors = [];

  for (let i = 0; i < 5; i++) {
    if (i === JACKPOT_SECTOR_INDEX) {
      sectors.push(JACKPOT_COLOR);
    } else {
      const randomColor = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      sectors.push(randomColor);
    }
  }

  let angle = 0;
  let gradientParts = [];
  for (let i = 0; i < 5; i++) {
    const nextAngle = angle + 72;
    gradientParts.push(`${sectors[i]} ${angle}deg ${nextAngle}deg`);
    angle = nextAngle;
  }

  wheel.style.background = `conic-gradient(${gradientParts.join(", ")})`;
}

function updateBalanceDisplay() {
  balanceDisplay.textContent = balance;
}

function addBalance() {
  const input = document.getElementById("secretInput").value;
  if (input === SECRET_CODE) {
    balance += 50;
    alert("Баланс пополнен!");
    updateBalanceDisplay();
  } else {
    alert("Неверный код");
  }
}

function getSectorByAngle(angle) {
  const fixed = (angle + 360) % 360;
  const index = Math.floor(fixed / 72); 
  return sectors[index];
}

function spinWheel() {
  if (balance < 10) {
    alert("Недостаточно баллов!");
    return;
  }

  balance -= 10;
  updateBalanceDisplay();
  jackpotImg.style.display = "none";

  const spinDeg = Math.floor(3600 + Math.random() * 1000);
  rotation += spinDeg;

  wheel.style.transform = `rotate(${rotation}deg)`;

  setTimeout(() => {
    const landedAngle = 360 - (rotation % 360);
    const landedColor = getSectorByAngle(landedAngle);

    console.log("Цвет сектора:", landedColor);

    if (landedColor === JACKPOT_COLOR) {
      alert("🎉 ДЖЕКПОТ!!!");
      jackpotImg.style.display = "block";
    } else {
      alert(`Цвет: ${landedColor}. Промах 😢`);
    }
  }, 4000);
}

generateSectors();
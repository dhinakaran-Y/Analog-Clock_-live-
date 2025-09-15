const hourHand = document.querySelector("[hour-hand]");
const minuteHand = document.querySelector("[minute-hand]");
const secondHand = document.querySelector("[second-hand]");

function setClock() {
  const now = new Date();

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours();

  // Calculate rotations
  const secondsRotation = (seconds / 60) * 360;
  const minutesRotation = (minutes / 60) * 360 + (seconds / 60) * 6;
  const hoursRotation = (hours / 12) * 360 + (minutes / 60) * 30;

  // Apply via CSS variable
  secondHand.style.setProperty("--rotation", secondsRotation);
  minuteHand.style.setProperty("--rotation", minutesRotation);
  hourHand.style.setProperty("--rotation", hoursRotation);
}

setInterval(setClock, 1000);
setClock();

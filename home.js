const refuseBtn = document.getElementById("refuseBtn");
const container = document.querySelector(".home-container");

let clicks = 0;
let fallen = false;

// Each step: the button moves to another area AND leans more.
// 1st click = slight tilt + small move, 2nd = more, 3rd = even more.
// 4th click = fall down.
const STEPS = [
  "translate(100px, -50px) rotate(6deg)",   // click 1
  "translate(-100px, 60px) rotate(13deg)",  // click 2
  "translate(10px, 16px) rotate(20deg)",  // click 3
];

refuseBtn.addEventListener("click", () => {
  if (fallen) return;
  clicks++;

  if (clicks <= STEPS.length) {
    // Move + lean a little more each time, with a smooth transition
    refuseBtn.style.transform = STEPS[clicks - 1];
  } else {
    // 4th click: fall down off the screen
    fallen = true;
    refuseBtn.classList.add("fallen");
    showFunnyMessage();
  }
});

function showFunnyMessage() {
  const msg = document.createElement("p");
  msg.className = "fall-message";
  msg.innerText = "没办法，不可以拒绝 🤭";
  container.appendChild(msg);
}

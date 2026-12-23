const quiz = [
  {
    question: "第一题，我们先来个简单的\n 1. 你叫什么名字？",
    options: [
      { text: "Muay", correct: false, 
        messages: [
          "你选错了😚",
          "还不是这个答案😒",
          "NO NO NO！！😡",
          "删掉吧！🤬"
        ] 
      },
      {
        text: "李启芳", correct: false,
        messages: [
          "No，错了错了😆",
          "还错呢😬",
          "哎呀，这答案错哦！😕",
          "帮你删掉吧！😒"
        ]
      },
      {
        text: "小猪", correct: true, message: "🐷对了对了🐷"},
      {
        text: "大猪", correct: false,
        messages: [
          "不是呢😜",
          "是我啊！😠",
          "哎呀！不是啊！😡",
          "不要了！🤬"
        ]
      }
    ]
  },
  {
    question: "2. 我多大了？",
    options: [
      { text: "69岁", correct: false, 
        messages: [
          "不是哦😙",
          "我没有那么老哦🥲",
          "😐",
          "pfffff" 
        ]
      },
      {
        text: "24岁", correct: true, message: "YESSSS😎"},
      {
        text: "刚满18岁", correct: false,
        messages: [
          "哈哈哈不是啊😂",
          "再选吧☺️",
          "真的muay...🫠",
          "选其他吧😑"
        ]
      },
      {
        text: "15岁", correct: false,
        messages: [
          "哦。🤨",
          "哦。。😶",
          "喜欢小孩子哦。。。🤐",
          "😶‍🌫️😶‍🌫️😶‍🌫️"
        ]
      }
    ]
  },
  {
    question: "3. 我多高呢？",
    options: [
      {
        text: "≈1m50", correct: false,
        messages: [
          "选错了🤪",
          "不是呢😵",
          "又错了啊😵‍💫",
          "我没有你那么爱。。。😠"
        ]
      },
      {
        text: "≈1m60", correct: false,
        messages: [
          "错了错了😯",
          "再想想吧😙",
          "你是认真的吗？🤔",
          "算了算了！！🤬"
        ]
      },
      { text: "≈1m90", correct: false, 
        messages: [
          "我希望我那么高🥺",
          "你也希望对吗？😕",
          "不太ok了☹️",
          "好吧好吧！😖"
        ]
      },
      {
        text: "≈1m70", correct: true, message: "宝贝对了！🥳" }
    ]
  },
  {
    question: "4. 我们一起去过多少个地方旅游？",
    options: [
      { text: "8个", correct: false, 
        messages: [
          "不对哦😊",
          "再试试看？🤔",
          "你忘了吗？😑",
          "删掉吧！🤬" 
        ]
      },
      {
        text: "7个", correct: true, message: "对啦对啦！🥳"},
      {
        text: "6个", correct: false,
        messages: [
          "嗯…不是呢😙",
          "再想想～☺️",
          "真的假的😐",
          "完了🫠"
        ]
      },
      {
        text: "5个", correct: true,
        messages: [
          "No No😂",
          "你记错了吧😅",
          "不是这个数😒",
          "再见👋"
        ]
      }
    ]
  },
  {
    question: "5. 我们第一次约会去的是哪里？",
    options: [
      { text: "公园", correct: true, message: "对了对了！💕"},
      {
        text: "电影院", correct: false, 
        messages: [
          "不是哦😙",
          "再想想吧☺️",
          "你认真的？😑",
          "你去看电影吧😪"
        ]
      },
      {
        text: "餐厅", correct: false,
        messages: [
          "哈哈哈不是啊😂",
          "再选吧😊",
          "真的muay...🫠",
          "选其他吧😑"
        ]
      },
      {
        text: "图书馆", correct: false,
        messages: [
          "不对呢😜",
          "我哪里去图书馆啊😠",
          "哎呀！不是啊！😡",
          "不要了！🤬"
        ]
      }
    ]
  },
  {
    question: "6. 你觉得我最喜欢你的哪个部位？",
    options: [
      { text: "脸", correct: false, 
        messages: [
          "不是哦😊",
          "再猜猜？🤔",
          "不对啦😑",
          "删掉吧！🤬"
        ] 
      },
      {
        text: "屁屁", correct: false,
        messages: [
          "嗯…不是呢😙",
          "再想想～☺️",
          "你确定？😐",
          "哎呀。。。"
        ]
      },
      {
        text: "都喜欢", correct: true, message: "答对啦！😍"},
      {
        text: "头发", correct: false,
        messages: [
          "哈哈哈不是😂",
          "再选吧😊",
          "真的假的😒",
          "再见👋"
        ]
      }
    ]
  },
  {
 question: "7. 你觉得我有多好看？",
    options: [
      {
        text: "不好看", correct: false,
        messages: [
          "不可能😤",
          "你在开玩笑吧😅",
          "真的吗？😑",
          "不爱你！🤬"
        ]
      },
      {
        text: "一般般", correct: false,
        messages: [
          "不是哦😙",
          "再想想☺️",
          "你认真的？😐",
          "WTF BOY"
        ]
      },
      { text: "很好看", correct: false, 
        messages: [
          "还不够多哦😏",
          "再往上加！😆",
          "差一点～😑",
          "选最大的那个！🤬"
        ]
      },
      {
        text: "超级超级好看！", correct: true, message: "我知道的😎" }
    ]
  },
    {
    question: "8. 我们最喜欢做什么？",
    options: [
      { text: "玩开车", correct: true, message: "对对对！🥰"},
      {
        text: "逛逛", correct: false, 
        messages: [
          "也喜欢，但是不是最喜欢🤭",
          "不是呢😄",
          "啊。。你还要选🤨",
          "选其他啊🙄"
        ]
      },
      {
        text: "看电影", correct: false,
        messages: [
          "嗯，不是😄",
          "No no no🙃",
          "😠",
          "🤬"
        ]
      },
      {
        text: "吃饭", correct: false,
        messages: [
          "哈哈哈不是😂",
          "再想想吧😊",
          "真的muay...🫠",
          "บายละ👋"
        ]
      }
    ]
  },
    {
    question: "9. 我一天想你几次？",
    options: [
      {
        text: "1000000000+", correct: true, message: "答对啦！想你好多好多遍💗"},
      { text: "100次", correct: false, 
        messages: [
          "不够哦😙",
          "再往上加☺️",
          "差远了😐",
          "删掉吧！🤬"
          
        ]
      },
      
      {
        text: "10次", correct: false,
        messages: [
          "还是太少😆",
          "再多一点！☺️",
          "不对啦😒",
          "选最大的！🤬" 
        ]
      },
      {
        text: "1次", correct: false,
        messages: [
          "太少了吧😤",
          "你认真的？😑",
          "不爱你了😓",
          "真不爱你了！🤬"
        ]
      }
    ]
  },
     {
 question: "10. 我有多爱你？",
    options: [
      {
        text: "一点点", correct: false,
        messages: [
          "才不是呢😤",
          "还不是😠",
          "真的吗？😑",
          "那爱你一点点了！🤬"
        ]
      },
      {
        text: "很多", correct: false,
        messages: [
          "还不够多哦😏",
          "再往上加！😆",
          "差一点～😐",
          "真服了。。。"
        ]
      },
      { text: "超级多", correct: false, 
        messages: [
          "还可以更多哦😊",
          "再想想☺️",
          "差一点点😑",
          "选最大的那个！🤬"
        ]
      },
      {
        text: "无限多", correct: true, message: "Yess，你怎么知道我那么爱你😍🥰" }
    ]
  }
];

// ===== Easy settings =====
// Change the running character here (any emoji).
// If you use an <img>/<gif> in index.html, comment out the
// `char.textContent = CHARACTER;` line inside triggerCharacterBreak.
const CHARACTER = "🐻";

// After this many wrong answers, the character runs in and breaks the answer.
const MAX_WRONG = 3;
// ========================

let current = 0;
// Per-option wrong click counts: optionWrong[optionIndex] = how many times
// that specific wrong answer has been clicked.
let optionWrong = [];
const prevBtn = document.getElementById("prevBtn");
const restartBtn = document.getElementById("restartBtn");
const characterEl = document.getElementById("character");

/* ---------- Sounds (Web Audio API, no files needed) ---------- */
let audioCtx;

function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, dur, type = "sine", vol = 0.25) {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ctx.currentTime + start);
  gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime + start);
  osc.stop(ctx.currentTime + start + dur + 0.05);
}

function playCorrect() {
  tone(523.25, 0, 0.18, "triangle", 0.25); // C5
  tone(783.99, 0.12, 0.25, "triangle", 0.25); // G5
}

function playWrong() {
  tone(220, 0, 0.18, "square", 0.12);
  tone(180, 0.12, 0.2, "square", 0.12);
}

function playCrash() {
  tone(120, 0, 0.25, "sawtooth", 0.2);
  tone(80, 0.05, 0.3, "sawtooth", 0.18);
}

/* ---------- Quiz flow ---------- */

function updateNavButtons() {
  prevBtn.classList.toggle("hidden", current === 0);
  restartBtn.classList.add("hidden");
}

function hideCharacter() {
  characterEl.classList.remove("run", "smash");
  characterEl.style.opacity = "0";
}

function showQuestion() {
  const q = quiz[current];
  const resultBox = document.getElementById("result");
  const qText = document.getElementById("qText");

  qText.innerText = q.question;
  resultBox.innerText = "";
  resultBox.classList.remove("pop");

  optionWrong = q.options.map(() => 0); // fresh counter for each option
  hideCharacter();

  const optionsBox = document.getElementById("optionsBox");
  optionsBox.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn animate";
    btn.innerText = opt.text;
    btn.onclick = () => checkAnswer(index, btn);
    optionsBox.appendChild(btn);
  });

  qText.classList.remove("animate");
  void qText.offsetWidth;
  qText.classList.add("animate");

  updateNavButtons();
}

function checkAnswer(selectedIndex, btnEl) {
  const q = quiz[current];
  const chosen = q.options[selectedIndex];
  const resultBox = document.getElementById("result");
  const optionsBox = document.getElementById("optionsBox");

  function showMessage(text) {
    resultBox.innerText = text;
    resultBox.classList.remove("pop");
    void resultBox.offsetWidth;
    resultBox.classList.add("pop");
  }

  if (chosen.correct) {
    showMessage(chosen.message);
    playCorrect();
    Array.from(optionsBox.children).forEach(b => b.classList.add("dimmed"));

    current++;
    if (current < quiz.length) {
      const container = document.querySelector(".container");
      setTimeout(() => {
        container.classList.add("leaving");
        setTimeout(() => {
          container.classList.remove("leaving");
          showQuestion();
        }, 250);
      }, 1200);
    } else {
      // Quiz finished -> go to the separate final page (final.html)
      setTimeout(() => {
        window.location.href = "final.html";
      }, 1200);
    }
  } else {
    playWrong();
    optionWrong[selectedIndex]++;

    // Rotate through THIS option's own messages, one per click.
    const msgs = chosen.messages || [chosen.message];
    const msgIndex = Math.min(optionWrong[selectedIndex] - 1, msgs.length - 1);
    showMessage(msgs[msgIndex]);

    // Break only THIS wrong answer after it alone passes the limit.
    if (optionWrong[selectedIndex] > MAX_WRONG) {
      triggerCharacterBreak(btnEl, selectedIndex);
    } else {
      btnEl.classList.add("breaking");
      setTimeout(() => btnEl.classList.remove("breaking"), 300);
    }
  }
}

/* ---------- Running character + break ---------- */

function triggerCharacterBreak(btn) {
  const char = characterEl;
  const box = document.getElementById("optionsBox");
  const resultBox = document.getElementById("result");

  const charSize = 100; // match your GIF size in CSS
  // gap is not needed anymore because we place it on the bubble

  const bRect = btn.getBoundingClientRect();
  const cRect = box.getBoundingClientRect();

  // CENTER ON THE BUBBLE
  const x = bRect.left - cRect.left + bRect.width / 2;
  const y = bRect.top - cRect.top + bRect.height / 2 + 40;

  char.style.left = x + "px";
  char.style.top = y + "px";
  // char.textContent = CHARACTER; // keep this commented for GIF

  char.classList.remove("run", "smash");
  void char.offsetWidth;
  char.classList.add("run");

  setTimeout(() => {
    playCrash();
    char.classList.add("smash");
    btn.classList.add("broken");
    spawnShards(btn);
    resultBox.innerText = "💥💥💥💥";
    setTimeout(() => {
      btn.style.display = "none";
    }, 600);

    // reset this button's counter
    const btnIndex = Array.from(btn.parentElement.children).indexOf(btn);
    optionCounters[btnIndex] = 0;
  }, 600);
}

function spawnShards(btn) {
  const box = document.getElementById("optionsBox");
  const bRect = btn.getBoundingClientRect();
  const cRect = box.getBoundingClientRect();
  const color = getComputedStyle(btn).backgroundColor;

  const count = 6;
  for (let i = 0; i < count; i++) {
    const shard = document.createElement("div");
    shard.className = "shard";
    const size = 10 + Math.random() * 10;
    shard.style.width = size + "px";
    shard.style.height = size + "px";
    shard.style.background = color;
    shard.style.left = (bRect.left - cRect.left + bRect.width / 2 - size / 2) + "px";
    shard.style.top = (bRect.top - cRect.top + bRect.height / 2 - size / 2) + "px";

    const ang = (Math.PI * 2 * i) / count + Math.random();
    const dist = 50 + Math.random() * 50;
    shard.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    shard.style.setProperty("--dy", Math.sin(ang) * dist + "px");

    box.appendChild(shard);
    setTimeout(() => shard.remove(), 700);
  }
}

/* ---------- Navigation ---------- */

function goPrev() {
  if (current === 0) return;
  current--;
  const container = document.querySelector(".container");
  container.classList.add("leaving");
  setTimeout(() => {
    container.classList.remove("leaving");
    showQuestion();
  }, 250);
}

function restartQuiz() {
  current = 0;
  const container = document.querySelector(".container");
  container.classList.add("leaving");
  setTimeout(() => {
    container.classList.remove("leaving");
    showQuestion();
  }, 250);
}

prevBtn.addEventListener("click", goPrev);
restartBtn.addEventListener("click", restartQuiz);

showQuestion();

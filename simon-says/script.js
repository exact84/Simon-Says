// import cons from "./test.js";
// cons("Test Module working");

function newElement(tag = "div", text = "", parent = null, classes = []) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (classes.length > 0) {
    element.classList.add(...classes);
  }
  if (parent != null) {
    parent.appendChild(element);
  }
  return element;
}

document.addEventListener("DOMContentLoaded", () => {
  let isProcessing = false;
  let level = 0;
  let genSet = "";
  let templateString = "";
  let enterString = "";
  let keyCount = 0;
  let pressedIndex = 0;
  let isError = false;

  function newGame() {
    if (isProcessing) return;
    //обновить раунд, стереть текст, показать кнопку старт, скрыть правые кнопки
    round = 0;
    templateString = "";
    enterString = "";
    keyCount = 0;
    isError = false;
    txtEnter.textContent = "";
    // txtTemplate.textContent = "";
    boxMiddle.classList.remove("disabled");
    btnStart.style.display = "block";
    boxRepeat.classList.remove("disabled");
    // toggleLevels(lowLevel);
    boxRight.style.display = "none";
    lblTemplate.textContent = "Enter the sequence";
    lblTemplate.style.color = "black";
  }

  function nextRound() {
    keyCount = 0;
    round += 1;
    boxRound.textContent = "Round: " + round;
    boxRepeat.classList.remove("disabled");
    txtEnter.textContent = "";
    lblTemplate.textContent = "Enter the sequence";
    lblTemplate.style.color = "black";

    // генерируем строку
    function genString(length, charSet) {
      let result = "";
      for (let i = 0; i < length; i += 1) {
        const i = Math.floor(Math.random() * charSet.length);
        result += charSet[i];
      }
      console.log(result);
      return result;
    }

    templateString = genString(round * 2, genSet);
    // txtTemplate.textContent = templateString;
    // Симуляция ввода
    simKeyDown(templateString);
  }

  async function simKeyDown(str) {
    let index = 0;
    isProcessing = true;
    for (let ch of str) {
      await new Promise((resolve) => setTimeout(resolve, 150));
      if (nums.includes(ch)) {
        index = nums.indexOf(ch) + 1;
        btnNum[index].classList.add("keyActive");
        await new Promise((resolve) => setTimeout(resolve, 300));
        btnNum[index].classList.remove("keyActive");
      }
      if (keys.includes(ch)) {
        index = keys.indexOf(ch);
        btnKey[index].classList.add("keyActive");
        await new Promise((resolve) => setTimeout(resolve, 300));
        btnKey[index].classList.remove("keyActive");
      }
    }
    isProcessing = false;
  }

  const body = document.body;
  const main = document.createElement("main");
  main.classList.add("main");
  body.append(main);
  const header1 = document.createElement("h1");

  header1.textContent = "Simon says";
  main.append(header1);

  const boxHeader = newElement("div", "", main, ["boxHeader"]);

  const imgHeader = newElement("div", "", boxHeader);
  const img = newElement("img", "", imgHeader);
  img.src = "./img/logo.jpeg";
  img.alt = "logo";
  img.width = 200;

  const boxMiddle = newElement("div", "", boxHeader, ["middleBoxHeader"]);
  const lowLevel = newElement("div", "Easy", boxMiddle, ["level-on"]);
  const midLevel = newElement("div", "Medium", boxMiddle, ["level-off"]);
  const hiLevel = newElement("div", "Hard", boxMiddle, ["level-off"]);

  function toggleLevels(activ) {
    // console.log(activ);
    lowLevel.classList.remove("level-on");
    lowLevel.classList.add("level-off");
    midLevel.classList.remove("level-on");
    midLevel.classList.add("level-off");
    hiLevel.classList.remove("level-on");
    hiLevel.classList.add("level-off");
    activ.classList.add("level-on");
    activ.classList.remove("level-off");

    if (activ === lowLevel) {
      level = 0;
      boxNumbers.style.display = "flex";
      boxKeys.style.display = "none";
    }

    if (activ === midLevel) {
      level = 1;
      boxNumbers.style.display = "none";
      boxKeys.style.display = "flex";
    }

    if (activ === hiLevel) {
      level = 2;
      boxNumbers.style.display = "flex";
      boxKeys.style.display = "flex";
    }
  }
  lowLevel.addEventListener("click", () => toggleLevels(lowLevel));
  midLevel.addEventListener("click", () => toggleLevels(midLevel));
  hiLevel.addEventListener("click", () => toggleLevels(hiLevel));

  const boxRight = newElement("div", "", boxHeader, ["boxRight"]);
  let round = 0;
  const boxRound = newElement("div", "Round: " + round, boxRight, ["boxRound"]);

  const boxNewGame = newElement("div", "New game", boxRight, [
    "boxRepeatNewNext",
    "level-off",
  ]);
  boxNewGame.addEventListener("click", () => newGame());

  const boxRepeat = newElement("div", "Repeat the sequence", boxRight, [
    "boxRepeatNewNext",
    "level-off",
  ]);

  boxRepeat.addEventListener("click", () => {
    boxRepeat.classList.add("disabled");
    isError = false;
    enterString = "";
    keyCount = 0;
    txtEnter.textContent = "";
    lblTemplate.textContent = "Enter the sequence";
    lblTemplate.style.color = "black";
    simKeyDown(templateString);
  });

  const boxNext = newElement("div", "Next", boxRight, [
    "boxRepeatNewNext",
    "level-off",
  ]);
  boxNext.style.display = "none";
  boxNext.addEventListener("click", () => {
    nextRound();
    boxNext.style.display = "none";
    boxRepeat.style.display = "block";
  });

  const btnStart = newElement("button", "Start !", boxMiddle, [
    "btnStart",
    "btnStart:hover",
  ]);

  const lblTemplate = newElement("div", "Enter the sequence", main, ["label"]);
  // const txtTemplate = newElement("div", templateString, main, ["string"]);
  const txtEnter = newElement("div", enterString, main, ["string"]);

  btnStart.addEventListener("click", () => {
    boxMiddle.classList.add("disabled");
    btnStart.style.display = "none";
    boxRight.style.display = "flex";
    boxRepeat.style.display = "block";
    boxNext.style.display = "none";

    switch (level) {
      case 0: {
        genSet = nums;
        break;
      }
      case 1: {
        genSet = keys;
        break;
      }
      case 2: {
        genSet = nums + keys;
        break;
      }
      default:
        break;
    }
    nextRound();
  });

  // body.onkeydown = keyDown;
  let isKeyPressed = false;
  body.addEventListener("keydown", (e) => {
    if (!isKeyPressed) {
      isKeyPressed = true;
      keyDown(e.code);
    }
  });
  body.addEventListener("keyup", () => (isKeyPressed = false));
  async function keyDown(code) {
    if (isProcessing || isError) return;
    // рисуем нажатие
    if (templateString.length > keyCount) {
      // если строка не закончена
      if (nums.includes(code[5])) {
        // если нажата цифра
        if (level === 1) return;
        pressedIndex = nums.indexOf(code[5]) + 1;
        if (pressedIndex === nums.indexOf(templateString[keyCount]) + 1) {
          // нажата именно та цифра
          txtEnter.textContent += templateString[keyCount];
          keyCount += 1;
        } else {
          // ошибка
          // console.log(isError + " code=" + code, templateString[keyCount]);
          txtEnter.textContent += code[5];
          isError = true;
          lblTemplate.textContent = "Error !";
          lblTemplate.style.color = "red";
        }
        isProcessing = true;
        btnNum[pressedIndex].classList.add("keyActive");
        await new Promise((resolve) => setTimeout(resolve, 300));
        btnNum[pressedIndex].classList.remove("keyActive");
        isProcessing = false;
      }
      if (keys.includes(code[3])) {
        // если буква
        if (level === 0) return;
        pressedIndex = keys.indexOf(code[3]);
        if (pressedIndex === keys.indexOf(templateString[keyCount])) {
          // нажата именно та буква
          txtEnter.textContent += templateString[keyCount];
          keyCount += 1;
        } else {
          // ошибка
          // console.log(isError + " code=" + code, templateString[keyCount]);
          txtEnter.textContent += code[3];
          isError = true;
          lblTemplate.textContent = "Error !";
          lblTemplate.style.color = "red";
        }
        isProcessing = true;
        btnKey[pressedIndex].classList.add("keyActive");
        await new Promise((resolve) => setTimeout(resolve, 300));
        btnKey[pressedIndex].classList.remove("keyActive");
        isProcessing = false;
      }
      if (templateString.length === keyCount)
        if (round < 5) {
          boxRepeat.style.display = "none";
          boxNext.style.display = "block";
          lblTemplate.textContent = "Exellent! Press 'Next' to continue";
        } else {
          boxRepeat.classList.add("disabled");
          lblTemplate.textContent = "You Win !!!";
        }
    }
  }

  const boxKeyboard = newElement("div", "", main, ["keyboard"]);
  const boxNumbers = newElement("div", "", boxKeyboard, ["boxNumbers"]);
  const boxKeys = newElement("div", "", boxKeyboard, ["boxKeys"]);
  boxNumbers.style.display = "flex";
  boxKeys.style.display = "none";

  const btnNum = [];
  const nums = "1234567890";
  for (let i = 1; i <= 10; i += 1) {
    btnNum[i] = newElement("div", i % 10, boxNumbers, ["key"]);
  }
  const keys = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const btnKey = [];
  for (let ch of keys) {
    btnKey[keys.indexOf(ch)] = newElement("div", ch, boxKeys, ["key"]);
  }

  boxKeyboard.addEventListener("click", async (e) => {
    if (round === 0) return;
    if (e.target.classList.contains("key")) {
      let code = e.target.textContent;
      if (nums.includes(code)) code = "Digit" + code;
      if (keys.includes(code)) code = "Key" + code;
      keyDown(code);
    }
  });
});

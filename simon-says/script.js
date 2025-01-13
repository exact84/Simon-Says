import cons from "./test.js";
cons("Test Module working");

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
  function newGame() {
    //обновить раунд, стереть текст, показать кнопку старт, скрыть правые кнопки
    round = 0;
    templateString = "";
    enterString = "";
    txtEnter.textContent = "";
    txtTemplate.textContent = "";
    boxMiddle.classList.remove("disabled");
    btnStart.style.display = "block";
    boxRepeat.classList.remove("disabled");
    toggleLevels(lowLevel);
    boxRight.style.display = "none";
  }

  const body = document.body;

  const main = document.createElement("main");
  main.classList.add("main");
  body.append(main);
  const header1 = document.createElement("h1");

  header1.textContent = "Simon says";
  // header1.classList.add('');
  main.append(header1);

  const boxHeader = newElement("div", "", main, ["boxHeader"]);
  // main.append(boxHeader);

  const imgHeader = newElement("div", "", boxHeader);
  const img = newElement("img", "", imgHeader);
  img.src = "./img/logo.jpeg";
  img.alt = "logo";
  img.width = 200;

  const boxMiddle = newElement("div", "", boxHeader, ["middleBoxHeader"]);
  const lowLevel = newElement("div", "Easy", boxMiddle, ["level-on"]);
  const midLevel = newElement("div", "Medium", boxMiddle, ["level-off"]);
  const hiLevel = newElement("div", "Hard", boxMiddle, ["level-off"]);

  let level = 0;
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
  const boxRepeat = newElement("div", "Repeat the sequence", boxRight, [
    "boxRepeatNew",
    "level-off",
  ]);
  boxRepeat.addEventListener("click", () => {
    boxRepeat.classList.add("disabled");
  });

  const boxNewGame = newElement("div", "New game", boxRight, [
    "boxRepeatNew",
    "level-off",
  ]);
  boxNewGame.addEventListener("click", () => newGame());

  const btnStart = newElement("button", "Start !", boxMiddle, [
    "btnStart",
    "btnStart:hover",
  ]);

  let templateString = "";
  const lblTemplate = newElement("div", "Enter this sequence: ", main, []);
  const txtTemplate = newElement("div", templateString, main, ["string"]);

  let enterString = "";
  const txtEnter = newElement("div", enterString, main, ["string"]);

  btnStart.addEventListener("click", () => {
    boxMiddle.classList.add("disabled");
    btnStart.style.display = "none";
    round += 1;
    boxRound.textContent = "Round: " + round;
    boxRight.style.display = "flex";

    // генерируем строку
    function genString(length, charSet) {
      let result = "";
      for (let i = 0; i < length; i += 1) {
        const i = Math.floor(Math.random() * charSet.length);
        result += charSet[i];
      }
      return result;
    }
    let genSet = "";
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
    templateString = genString(round + 1, genSet);
    txtTemplate.textContent = templateString;
  });

  body.onkeydown = keyDown;
  let keyCount = 0;
  // let prefix = "";
  let isProcessing = false;
  let pressedIndex = 0;
  async function keyDown(e) {
    if (isProcessing) return;
    // рисуем нажатие
    if (templateString.length > keyCount) {
      // если строка не закончена
      if (nums.includes(e.code[5])) {
        // если нажата цифра
        if (level === 1) return;
        // console.log(keyCount, e.key);
        pressedIndex = nums.indexOf(e.code[5]) + 1;
        if (pressedIndex === nums.indexOf(templateString[keyCount]) + 1) {
          // нажата именно та цифра
          txtEnter.textContent += templateString[keyCount];
          keyCount += 1;
        } else {
          // ошибка
          console.log("e.code=" + e.code, templateString[keyCount]);
        }
        isProcessing = true;
        btnNum[pressedIndex].classList.add("keyActive");
        await new Promise((resolve) => setTimeout(resolve, 300));
        btnNum[pressedIndex].classList.remove("keyActive");
        isProcessing = false;
      }
      if (keys.includes(templateString[keyCount])) {
        // если буква
        if (level === 0) return;
        pressedIndex = keys.indexOf(e.code[3]) + 1;
        if (pressedIndex === keys.indexOf(templateString[keyCount]) + 1) {
          // нажата именно та буква
          txtEnter.textContent += templateString[keyCount];
          keyCount += 1;
        } else {
          // ошибка
          console.log("e.code=" + e.code, templateString[keyCount]);
        }
        isProcessing = true;
        btnKey[pressedIndex].classList.add("keyActive");
        await new Promise((resolve) => setTimeout(resolve, 300));
        btnKey[pressedIndex].classList.remove("keyActive");
        isProcessing = false;
      }
      // нажата не буква и не цифра
    } else {
      // победа:
      newGame();
    }
  }

  const boxKeyboard = newElement("div", "", main, ["keyboard"]);
  // boxKeyboard.style.display = "none";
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
});

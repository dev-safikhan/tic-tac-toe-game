let main = document.querySelector(".main_container");
let game = document.querySelector(".game");
let boxes = document.querySelectorAll(".box");
let btn = document.querySelector(".reset_button");
let msg_container = document.querySelector(".msg_container");
let msg = document.querySelector("#msg");
let bttn = document.querySelector("#new_btn");

let turnO = true;
count = 0;

const winningpattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;
    checkwinner();
  });
});

const reset_game = () => {
  turnO = true;
  count = 0;
  msg_container.classList.add("hide");

  for (let box of boxes) {
    box.innerText = "";
    box.disabled = false;
  }
};

const new_game = () => {
  turnO = true;
  count = 0;
  msg_container.classList.add("hide");

  for (let box of boxes) {
    box.innerText = "";
    box.disabled = false;
  }
};

const showWinner = (winner) => {
  msg.innerText = "congratulation you are the winner";
  msg_container.classList.remove("hide");
  for (box of boxes) {
    box.disabled = true;
  }
};

const checkwinner = () => {
  for (let pattern of winningpattern) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;
    if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        showWinner(pos1val);
        return true;
      }
    }
  }
};

btn.addEventListener("click", reset_game);
bttn.addEventListener("click", new_game);

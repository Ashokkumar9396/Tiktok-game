const boxs = document.querySelectorAll(".box")
const statusTxt = document.querySelector("#status")
const btnrestart = document.querySelector("#restart")

let key = "🔑"
let lock = "🔒"

const win = [
   [0, 1, 2],
   [3, 4, 5],
   [6, 7, 8],
   [0, 3, 6],
   [1, 4, 7],
   [2, 5, 8],
   [0, 4, 8],
   [2, 4, 6]
];
let options = ["", "", "", "", "", "", "", "", ""];

let currentplayer = key;
let player = "key"
let running = false;
init();

function init() {
   boxs.forEach(box => box.addEventListener('click', boxClick));
   btnrestart.addEventListener("click", restartGame)
   statusTxt.textContent = `${player} Your Turn`
   running = true;
}

function boxClick() {
   let index = this.dataset.index
   if (options[index] !== "" || !running) {
      return;
   }
   updateBox(this, index);
   checkWinner();
}

function updateBox(box, index) {
   options[index] = player;
   box.innerHTML = currentplayer

}

function changePlayer() {
   player = (player == "key") ? "lock" : "key"
   currentplayer = (currentplayer == key) ? lock : key;
   statusTxt.textContent = `${player} Your Turn`
}

function checkWinner() {
   let isWon = false;
   for (let i = 0; i < win.length; i++) {
      const condition = win[i];
      const box1 = options[condition[0]]
      const box2 = options[condition[1]]
      const box3 = options[condition[2]]

      if (box1 == "" || box2 == "" || box3 == "") {
         continue;
      }
      if (box1 == box2 && box2 == box3) {
         isWon = true;
      }
   }

   if (isWon) {
      statusTxt.textContent = `${player} Won`
   } else if (!options.includes("")) {
      statusTxt.textContent = `Game Draw...!`
      running = false;
   } else {
      changePlayer()
   }


}

function restartGame() {
 options = ["", "", "", "", "", "", "", "", ""];

 currentplayer = key;
 player = "key"
 running = true;
 boxs.forEach(box=>{
   box.innerHTML=""
 })
 statusTxt.textContent = `Game Start...!`
}

document.getElementById("mainbtn").addEventListener("click",()=>{
   
   document.getElementById("mainContainer").style.display ="flex"
   document.getElementById("firstContainer").style.display ="none"
})

document.getElementById("mainrestart").addEventListener("click",()=>{
    document.getElementById("mainContainer").style.display ="none"
   document.getElementById("firstContainer").style.display ="flex"
})
  
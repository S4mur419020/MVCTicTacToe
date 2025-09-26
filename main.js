import TTTController from "./Controller/TTTController.js";

const jatekter = document.getElementById("jatekter");
const inputX = document.getElementById("jatekosX");
const inputO = document.getElementById("jatekosO");

let controller = new TTTController(jatekter, "", "");

// névmezők figyelése
function ellenorizNevet() {
  const nevX = inputX.value.trim();
  const nevO = inputO.value.trim();

  controller.nevX = nevX;
  controller.nevO = nevO;

  // csak akkor engedélyezzük a játékot, ha mindkét név megvan
  if (nevX && nevO) {
    controller.setNevMegadva(true);
  } else {
    controller.setNevMegadva(false);
  }
}

inputX.addEventListener("input", ellenorizNevet);
inputO.addEventListener("input", ellenorizNevet);

// induláskor ellenőrizzük, hátha be van írva valami
ellenorizNevet();

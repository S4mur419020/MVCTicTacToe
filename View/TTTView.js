import TTTElemView from "./TTTElemView.js";

export default class TTTView {
  constructor(szuloElem) {
    this.szuloElem = szuloElem;
    this.elemek = [];

    this.kattintasHandler = null;
    this.resetHandler = null;

    this.allapotDiv = document.getElementById("allapotDiv");
    this.resetGomb = document.getElementById("resetGomb");

    this.#init();

    this.resetGomb.addEventListener("click", () => {
      if (this.resetHandler) {
        this.resetHandler();
      }
    });
  }

  #init() {
    this.szuloElem.innerHTML = "";
    for (let i = 0; i < 9; i++) {
      const div = document.createElement("div");
      div.classList.add("cell");
      this.szuloElem.appendChild(div);

      const elemView = new TTTElemView(div, i);
      elemView.onKattintas((index) => {
        if (this.kattintasHandler) {
          this.kattintasHandler(index);
        }
      });

      this.elemek.push(elemView);
    }
  }

  /**
   * @param {Array} lista - tábla állapot
   * @param {string} nev - üzenet vagy a következő játékos neve
   * @param {boolean} vege - vége van-e a játéknak
   */
  megjelenit(lista, nev, vege) {
    lista.forEach((ertek, i) => {
      this.elemek[i].setErtek(ertek);
    });

    if (vege) {
      // ha a controller küldött egy üzenetet (pl. "Döntetlen" vagy "Nyertes: Péter"), azt mutatjuk
      this.allapotDiv.textContent = nev || "Játék vége!";
    } else {
      this.allapotDiv.textContent = `${nev} játékos következik`;
    }
  }

  onKattintas(handler) {
    this.kattintasHandler = handler;
  }

  onReset(handler) {
    this.resetHandler = handler;
  }
}

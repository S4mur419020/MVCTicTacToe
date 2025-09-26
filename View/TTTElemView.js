export default class TTTElemView {
  constructor(elem, index) {
    this.elem = elem;
    this.index = index;
    this.kattintasHandler = null;

    this.elem.addEventListener("click", () => {
      if (this.kattintasHandler) {
        this.kattintasHandler(this.index);
      }
    });
  }

  onKattintas(handler) {
    this.kattintasHandler = handler;
  }

  setErtek(ertek) {
    this.elem.textContent = ertek === "_" ? "" : ertek;
  }
}

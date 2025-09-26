export default class TTTModell {
  #elista = ["_", "_", "_", "_", "_", "_", "_", "_", "_"];
  #szelem;

  constructor(szelem) {
    this.#szelem = szelem;
  }

  getLista() {
    return this.#elista;
  }

  getAllapot() {
    return this.#elista;
  }

  /**
   * Visszatérési érték:
   *  - "X" vagy "O"  -> nyertes
   *  - "draw"        -> döntetlen
   *  - null          -> még nincs vége
   */
  getVegeVanE() {
    const nyeroSorok = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    for (const [a,b,c] of nyeroSorok) {
      if (
        this.#elista[a] !== "_" &&
        this.#elista[a] === this.#elista[b] &&
        this.#elista[a] === this.#elista[c]
      ) {
        return this.#elista[a]; // "X" vagy "O"
      }
    }

    if (!this.#elista.includes("_")) {
      return "draw";
    }

    return null;
  }

  setAllapot(ujAllapot) {
    if (Array.isArray(ujAllapot) && ujAllapot.length === 9) {
      this.#elista = [...ujAllapot];
    } else {
      throw new Error("Az állapotnak 9 elemű tömbnek kell lennie.");
    }
  }
}

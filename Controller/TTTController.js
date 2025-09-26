import TTTModell from "../Modell/TTTModell.js";
import TTTView from "../View/TTTView.js";

export default class TTTController {
  constructor(szuloElem, nevX, nevO) {
    this.nevX = nevX;
    this.nevO = nevO;

    this.model = new TTTModell(szuloElem);
    this.view = new TTTView(szuloElem);

    this.kovetkezoJatekos = "X";
    this.nevMegadva = false; // kezdetben még nincs név

    this.reset = this.reset.bind(this);

    this.view.megjelenit(this.model.getLista(), "Adj meg neveket!", false);

    this.view.onKattintas((index) => this.kattintasKezeles(index));
    this.view.onReset(this.reset);
  }

  setNevMegadva(allapot) {
    this.nevMegadva = allapot;
    if (allapot) {
      this.view.megjelenit(this.model.getLista(), this.getAktualisJatekosNev(), false);
    } else {
      this.view.megjelenit(this.model.getLista(), "Adj meg neveket!", false);
    }
  }

  getAktualisJatekosNev() {
    return this.kovetkezoJatekos === "X" ? this.nevX : this.nevO;
  }

  kattintasKezeles(index) {
    if (!this.nevMegadva) {
      alert("Kérlek add meg mindkét játékos nevét!");
      return;
    }

    const lista = this.model.getLista();

    if (lista[index] !== "_") {
      return;
    }

    lista[index] = this.kovetkezoJatekos;
    this.model.setAllapot(lista);

    const eredmeny = this.model.getVegeVanE();

    if (eredmeny) {
      if (eredmeny === "draw") {
        this.view.megjelenit(this.model.getLista(), "Döntetlen!", true);
        alert("Játék vége! Döntetlen!");
      } else {
        const nyertesNev = eredmeny === "X" ? this.nevX : this.nevO;
        this.view.megjelenit(this.model.getLista(), `Nyertes: ${nyertesNev}`, true);
        alert(`Játék vége! Nyertes: ${nyertesNev}`);
      }
      return;
    }

    this.kovetkezoJatekos = this.kovetkezoJatekos === "X" ? "O" : "X";
    this.view.megjelenit(this.model.getLista(), this.getAktualisJatekosNev(), false);
  }

  reset() {
    this.model.setAllapot(Array(9).fill("_"));
    this.kovetkezoJatekos = "X";

    if (this.nevMegadva) {
      this.view.megjelenit(this.model.getLista(), this.getAktualisJatekosNev(), false);
    } else {
      this.view.megjelenit(this.model.getLista(), "Adj meg neveket!", false);
    }
  }
}

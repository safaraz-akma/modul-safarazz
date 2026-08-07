import { Component } from "./Component.js";

export class Footer extends Component {
  render() {
    const tahun = new Date().getFullYear();
    return `
        <hr/>
        <footer>
        <small>&copy; ${tahun} ${this.props.sekolah} — Semua hak dilindungi. </small>
        </footer>
    `;
  }
}

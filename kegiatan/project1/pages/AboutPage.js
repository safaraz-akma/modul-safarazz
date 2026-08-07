// import { Component } from "../components/Component.js";
// import { Navbar } from "../components/Navbar.js";
// import { Footer } from "../components/Footer.js";
// export class AboutPage extends Component {
// render() {
// const navbar = new Navbar({ activePage: "about", sekolah: this.props.sekolah}).render();
// const footer = new Footer({ sekolah: this.props.sekolah}).render();
// return `
// ${navbar}
// <main>
// <h1>Tentang Sekolah</h1>
// <p>SMK YADIKA Soreang berdiri sejak 500 < m , berkomitmen
// mencetak generasi yang cerdas dan berkarakter, agar menjadi indonesia emas.</p>
// </main>
// ${footer}
// `;
// }
// }
import { Component } from "./Component.js";
import { Navbar } from "./Navbar.js";
import { Footer } from "./Footer.js";
 
export class Page extends Component {
  render() {
    const navbar = new Navbar({ activePage: this.props.activePage }).render();
    const footer = new Footer().render();
    return `${navbar}${this.renderContent()}${footer}`;
  }
 
  // Sama seperti render() pada Component: WAJIB di-override oleh halaman turunannya
  renderContent() {
    throw new Error("Method renderContent() harus diimplementasikan oleh halaman turunannya!");
  }
}

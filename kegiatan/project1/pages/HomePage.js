import { Component } from "../components/Component.js";
import { Navbar } from "../components/Navbar.js";
import { Footer } from "../components/Footer.js";
export class HomePage extends Component {
render() {
const navbar = new Navbar({ activePage: "home", sekolah: this.props.sekolah}).render();
const footer = new Footer({ sekolah: this.props.sekolah}).render();
return `
${navbar}
<main>
<h1>Selamat Datang di Website Sekolah</h1>
<p>Ini adalah halaman utama dari website sekolah kami.</p>
<p>agar anak anda menjadi anak yang membanggakan</p>
</main>
${footer}
`;
}
}
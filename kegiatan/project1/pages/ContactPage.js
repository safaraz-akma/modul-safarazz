import { Component } from "../components/Component.js";
import { Navbar } from "../components/Navbar.js";
import { Footer } from "../components/Footer.js";
export class ContactPage extends Component {
render() {
const navbar = new Navbar({ activePage: "contact", sekolah: this.props.sekolah}).render();
const footer = new Footer({ sekolah: this.props.sekolah}).render();
return `
${navbar}
<main>
<h1>Hubungi Kami</h1>
<p>Email: info@smkyadikasoreang.sch.id</p>
<p>Telepon: (021) 123-4567</p>
</main>
${footer}
`;
}
}

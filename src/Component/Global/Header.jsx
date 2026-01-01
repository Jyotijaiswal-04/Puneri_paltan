import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link, NavLink } from "react-router-dom";
import classes from "../../assets/style/Header.module.css";
import logo from "../../assets/images/logo.gif";

function BasicExample() {
  const navLinks = [
    { name: "Player", href: "/player" },
    { name: "Paltan World", href: "/pltanworld" },
    { name: "PuneriTv", href: "/puneritv" },
    { name: "Gallery", href: "/gallerytv" },
    { name: "Tickets", href: "/tickets" },
    { name: "Yuva Paltan", href: "/yuvaplatan" },
  ];
  return (
    <Navbar expand="lg" className={`${classes.Navbar} fixed-top`}>
      <Container>
        <Navbar.Brand href="#home">
          <Link to="/">
            <img src={logo} alt="logo" className={classes.logo} />
          </Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="m-auto ">
            {navLinks.map((link, index) => (
              <NavLink key={index} to={link.href} className={`${classes.a} `}>
                {link.name}
              </NavLink>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;

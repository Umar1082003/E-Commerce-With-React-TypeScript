import { Badge, Container, Nav, Navbar } from "react-bootstrap";
import HeaderBasket from '@components/ecommerce/HeaderBasket/HeaderBasket'

import { NavLink } from "react-router-dom";


import style from './style.module.css'
const { headerContainer, headerLogo } = style;

function Header() {
  return (
    <header>
      <div className={headerContainer}>
        <div className={headerLogo}>
          <h1>
            <span>our</span> <Badge bg="warning">Ecom</Badge>
          </h1>
        </div>
        <HeaderBasket />
      </div>
      <Navbar
        expand="lg"
        className="bg-body-tertiary"
        bg="dark"
        data-bs-theme="dark"
      >
        <Container>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/">Home</Nav.Link>
              <Nav.Link as={NavLink} to="about">About</Nav.Link>
              <Nav.Link as={NavLink} to="categories">Category</Nav.Link>
              <Nav.Link as={NavLink} to="products">Products</Nav.Link>
            </Nav>
            <Nav>
              <Nav.Link as={NavLink} to="login">Login</Nav.Link>
              <Nav.Link as={NavLink} to="register">Register</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header;

import { Outlet } from "react-router-dom";

import { Container } from "react-bootstrap";

import { Header, Footer } from "@components/common";


import style from "./style.module.css";
const { container, wrapper } = style;

function MainLayout() {
  return (
    <Container className={container}>
      <Header />
      <div className={wrapper}>
        <Outlet />
      </div>
      <Footer />
    </Container>
  );
}

export default MainLayout;

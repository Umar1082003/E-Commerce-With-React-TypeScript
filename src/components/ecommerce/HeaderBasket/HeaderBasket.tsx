import Logo from "@assets/svg/cart.svg?react";

import style from "./style.module.css";

const { basketContainer, basketQuantity } = style;

function Basket() {
  return (
    <div className={basketContainer}>
      <Logo />
      <span className={basketQuantity}>0</span>
    </div>
  );
}

export default Basket;

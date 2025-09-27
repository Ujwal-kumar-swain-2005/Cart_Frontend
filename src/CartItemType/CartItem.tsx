import { Button } from "@mui/material";
import React from "react";
import type { CartItemType } from "../App";
import {Wrapper,ButtonsWrapper} from "./CartItem.styles";
type Props = {
  item: CartItemType;
  addToCart: (clickedItem: CartItemType) => void;
  removeFromCart: (id: number) => void;
};

const CartItem: React.FC<Props> = ({ item, addToCart, removeFromCart }) => (
  <Wrapper>
    <div>
      <h3>{item.title}</h3>
      <div className="information">
        <p>Price: ${item.price}</p>
        <p>Total: ${(item.amount * item.price).toFixed(2)}</p>
      </div>
      <ButtonsWrapper>
        <Button
          size="small"
          disableElevation
          variant="contained"
          onClick={() => removeFromCart(item.id)}
          aria-label={`Remove one ${item.title}`}
        >
          -
        </Button>
        <p>{item.amount}</p>
        <Button
          size="small"
          disableElevation
          variant="contained"
          onClick={() => addToCart(item)}
          aria-label={`Add one more ${item.title}`}
        >
          +
        </Button>
      </ButtonsWrapper>
    </div>
    <img src={item.image} alt={item.title} />
  </Wrapper>
);

export default CartItem;

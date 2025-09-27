import React from "react";
import type { CartItemType } from "../App";
import { ProductCard, AddButton } from "./ItemStyle";

type Props = {
  item: CartItemType;
  handleToCart: (item: CartItemType) => void;
};

const Item: React.FC<Props> = ({ item, handleToCart }) => (
  <ProductCard>
    <img src={item.image} alt={item.title} />
    <h3>{item.title}</h3>
    <p>${item.price.toFixed(2)}</p>
    <AddButton variant="contained" onClick={() => handleToCart(item)}>
      Add to Cart
    </AddButton>
  </ProductCard>
);

export default Item;

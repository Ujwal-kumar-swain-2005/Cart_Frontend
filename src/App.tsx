import React from "react";
import { useQuery } from "@tanstack/react-query";
import LinearProgress from "@mui/material/LinearProgress";
import { Drawer, Badge, IconButton, Button } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import styled from "styled-components";

import Item from "./Item/Item";
import Cart from "./Cart/Cart";
export type CartItemType = {
  id: number;
  category: string;
  description: string;
  image: string;
  price: number;
  title: string;
  amount: number;
};

const getProducts = async (): Promise<CartItemType[]> =>
  await (await fetch("https://fakestoreapi.com/products")).json();

const StyledDrawer = styled(Drawer)`
  .MuiDrawer-paper {
    width: 400px;
    padding: 24px;
    background: #f9fafb;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`;

const StyledIconButton = styled(IconButton)`
  position: fixed !important;
  top: 20px !important;
  right: 20px !important;
  background-color: #1976d2 !important;
  color: white !important;
  &:hover {
    background-color: #1565c0 !important;
  }
`;

const ProductGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  padding: 24px;
`;

const getTotalItems = (items: CartItemType[]) =>
  items.reduce((ack: number, item) => ack + item.amount, 0);

function App() {
  const [cartOpen, setCartOpen] = React.useState(false);
  const [cartItems, setCartItems] = React.useState<CartItemType[]>([]);

  const { data, isLoading, error } = useQuery<CartItemType[]>({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const AddItemToCart = (clickedItem: CartItemType) => {
    setCartItems((prev) => {
      const isItemInCart = prev.find((item) => item.id === clickedItem.id);

      if (isItemInCart) {
        return prev.map((item) =>
          item.id === clickedItem.id
            ? { ...item, amount: item.amount + 1 }
            : item
        );
      }
      return [...prev, { ...clickedItem, amount: 1 }];
    });
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems((prev) =>
      prev.reduce((ack: CartItemType[], item) => {
        if (item.id === id) {
          if (item.amount === 1) return ack;
          return [...ack, { ...item, amount: item.amount - 1 }];
        } else {
          return [...ack, item];
        }
      }, [])
    );
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear the cart?")) {
      setCartItems([]);
    }
  };

  if (isLoading) return <LinearProgress />;
  if (error) return <div>Something went wrong</div>;

  return (
    <>
      <StyledDrawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}>
        <Cart
          cartItems={cartItems}
          addToCart={AddItemToCart}
          removeFromCart={handleRemoveFromCart}
        />
        {cartItems.length > 0 && (
          <Button
            variant="contained"
            color="error"
            fullWidth
            onClick={handleClearCart}
            sx={{ marginTop: 2 }}
          >
            Clear Cart
          </Button>
        )}
      </StyledDrawer>

      <StyledIconButton onClick={() => setCartOpen(true)} aria-label="Open shopping cart" size="large">
        <Badge badgeContent={getTotalItems(cartItems)} color="secondary">
          <AddShoppingCartIcon />
        </Badge>
      </StyledIconButton>

      <ProductGrid>
        {data?.map((item) => (
          <Item key={item.id} item={item} handleToCart={AddItemToCart} />
        ))}
      </ProductGrid>
    </>
  );
}

export default App;

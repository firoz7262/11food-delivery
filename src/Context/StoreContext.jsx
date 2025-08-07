import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";
import "./StoreContext.css";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});

  const addToCart = (itemdId) => {
    if (!cartItems[itemdId]) {
      setCartItems((prev) => ({ ...prev, [itemdId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemdId]: prev[itemdId] + 1 }));
    }
  };

  // const removeFromCart = () => {
  //   setCartItems((prev) => ({ ...prev, [itemdId]: prev[itemdId] - 1 }));
  // };

  const removeFromCart = (itemdId) =>
    setCartItems((prev) => ({
      ...prev,
      [itemdId]: prev[itemdId] > 1 ? prev[itemdId] - 1 : undefined,
    }));

  // useEffect(() => {
  //   console.log(cartItems);
  // }, [cartItems]);

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const ContextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
  };
  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;

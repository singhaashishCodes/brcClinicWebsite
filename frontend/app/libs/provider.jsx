"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/app/libs/redux/store";
import { restoreCart } from "@/app/libs/redux/features/cart/cartSlice";

const CART_STORAGE_KEY = "brc-cart";

function isCartItem(item) {
  return (
    item !== null &&
    typeof item === "object" &&
    (typeof item.id === "string" || typeof item.id === "number") &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    typeof item.image === "string" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

export default function ReduxProvider({ children }) {
  const [store] = useState(() => makeStore());

  useEffect(() => {
    let savedCart;

    try {
      savedCart = localStorage.getItem(CART_STORAGE_KEY);
    } catch (error) {
      console.error("Unable to read the saved cart from localStorage.", error);
      return;
    }

    if (savedCart !== null) {
      try {
        const items = JSON.parse(savedCart);
        if (!Array.isArray(items) || !items.every(isCartItem)) {
          throw new Error("Saved cart data has an invalid format.");
        }
        store.dispatch(restoreCart(items));
      } catch (error) {
        console.error("Unable to restore the saved cart.", error);
        try {
          localStorage.removeItem(CART_STORAGE_KEY);
        } catch (storageError) {
          console.error("Unable to remove invalid saved cart data.", storageError);
        }
      }
    }

    return store.subscribe(() => {
      try {
        localStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify(store.getState().cart.items)
        );
      } catch (error) {
        console.error("Unable to save the cart to localStorage.", error);
      }
    });
  }, [store]);

  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
}
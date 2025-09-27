import { createContext, useReducer, useContext } from "react";

export const CartContext = createContext();

const initialState = {
  items: [],
  totalAmount: 0,
  totalCount: 0,
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = state.items.find(
        (item) => item.name === action.item.name
      );

      if (existingItem) {
        const updatedItems = state.items.map((item) =>
          item.name === action.item.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return {
          items: updatedItems,
          totalAmount: state.totalAmount + Number(action.item.price),
          totalCount: state.totalCount + 1,
        };
      }

      return {
        items: [...state.items, { ...action.item, quantity: 1 }],
        totalAmount: state.totalAmount + Number(action.item.price),
        totalCount: state.totalCount + 1,
      };
    }

    case "INCREASE_QUANTITY": {
      const updatedItems = state.items.map((item) =>
        item.name === action.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      const itemToIncrease = state.items.find(
        (item) => item.name === action.name
      );
      return {
        items: updatedItems,
        totalAmount: state.totalAmount + Number(itemToIncrease.price),
        totalCount: state.totalCount + 1,
      };
    }

    case "DECREASE_QUANTITY": {
      const itemToDecrease = state.items.find(
        (item) => item.name === action.name
      );

      const updatedItems = state.items
        .map((item) =>
          item.name === action.name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

      return {
        items: updatedItems,
        totalAmount: state.totalAmount - Number(itemToDecrease.price),
        totalCount: state.totalCount - 1,
      };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cartState, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item) => {
    dispatch({ type: "ADD_ITEM", item });
  };

  const increaseQuantity = (name) => {
    dispatch({ type: "INCREASE_QUANTITY", name });
  };

  const decreaseQuantity = (name) => {
    dispatch({ type: "DECREASE_QUANTITY", name });
  };

  const cartContext = {
    items: cartState.items,
    totalAmount: cartState.totalAmount,
    totalCount: cartState.totalCount,
    addItem,
    increaseQuantity,
    decreaseQuantity,
  };

  return (
    <CartContext.Provider value={cartContext}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

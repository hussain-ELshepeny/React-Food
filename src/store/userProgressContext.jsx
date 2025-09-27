import { createContext, useContext } from "react";
import { useState } from "react";
export const UserProgressContext = createContext();

export function UserProgressContextProvider({ children }) {
  const [showCart, setShowCart] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showSubmitMessage, setShowSubmitMessage] = useState(false);
  const userProgressCtx = {
    showCart,
    showForm,
    setShowCart,
    setShowForm,
    showSubmitMessage,
    setShowSubmitMessage,
  };

  return (
    <UserProgressContext.Provider value={userProgressCtx}>
      {children}
    </UserProgressContext.Provider>
  );
}

export function useUserProgress() {
  return useContext(UserProgressContext);
}

import Home from "./component/Home";
import { CartProvider } from "./store/cartContext";
import { UserProgressContextProvider } from "./store/userProgressContext";
function App() {
  return (
    <>
      <UserProgressContextProvider>
        <CartProvider>
          <Home />
        </CartProvider>
      </UserProgressContextProvider>
    </>
  );
}

export default App;

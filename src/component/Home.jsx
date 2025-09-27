import Header from "./Header";
import Meals from "./Meals";
import Cart from "./Cart";
import Form from "./Form";
import SubmitMessage from "./SubmitMessage";

export default function Home() {
  return (
    <>
      <Header />
      <Meals />
      <Cart />
      <Form />
      <SubmitMessage />
    </>
  );
}

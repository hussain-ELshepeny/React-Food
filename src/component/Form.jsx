import { useUserProgress } from "../store/userProgressContext";
import { useCart } from "../store/cartContext";
export default function Form() {
  const { items } = useCart();
  const { showForm, setShowForm, setShowSubmitMessage } = useUserProgress();
  if (!showForm) return null;

  function handleSubmit(event) {
    event.preventDefault();

    const fd = new FormData(event.target);
    const customerData = Object.fromEntries(fd.entries());

    fetch("http://localhost:3000/oreders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items, customerData }),
    });
    setShowSubmitMessage(true);
    setShowForm(false);
  }

  return (
    <div className="form">
      <h2>Checkout</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "9px",
        }}
      >
        <label>
          <b>Fullname</b>
        </label>
        <input
          type="text"
          name="full-name"
          style={{
            backgroundColor: "rgba(89, 93, 73, 1)",
            outline: "none",
            border: "none",
            color: "white",
            height: "30px",
            width: "240px",

            borderRadius: "3px",
          }}
          placeholder="John Doe"
        />
        <label>
          <b>E-Mail Address</b>
        </label>
        <input
          type="email"
          name="email"
          style={{
            backgroundColor: "rgba(89, 93, 73, 1)",
            outline: "none",
            border: "none",
            color: "white",
            height: "30px",
            width: "240px",
            borderRadius: "3px",
          }}
          placeholder="John-Doe@gmail.com"
        />
        <label>
          <b>Street</b>
        </label>
        <input
          type="text"
          name="street"
          style={{
            backgroundColor: "rgba(89, 93, 73, 1)",
            outline: "none",
            border: "none",
            color: "white",
            height: "30px",
            width: "240px",

            borderRadius: "3px",
          }}
          placeholder="123 street Cairo"
        />

        <div style={{ display: "flex", gap: "20px" }}>
          <div>
            <label>
              <b>Postal Code</b>
            </label>
            <input
              type="text"
              name="postal-code"
              style={{
                backgroundColor: "rgba(89, 93, 73, 1)",
                outline: "none",
                border: "none",
                color: "white",
                height: "30px",
                width: "140px",
                borderRadius: "3px",
                display: "block",
                marginTop: "9px",
              }}
              placeholder="Postal Code..."
            />
          </div>
          <div>
            <label>
              <b>City</b>
            </label>
            <input
              type="text"
              name="city"
              style={{
                backgroundColor: "rgba(89, 93, 73, 1)",
                outline: "none",
                border: "none",
                color: "white",
                height: "30px",
                width: "140px",
                borderRadius: "3px",
                display: "block",
                marginTop: "9px",
              }}
              placeholder="Cairo"
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "20px",
            marginTop: "25px",
          }}
        >
          <button
            type="button"
            onClick={() => setShowForm(false)}
            style={{
              cursor: "pointer",
              backgroundColor: "unset",
              paddingBlock: "10px",
              paddingInline: "1rem",
              width: "130px",
              outline: "none",
              border: "none",
              borderRadius: "3px",
            }}
          >
            Close
          </button>
          <button
            type="submit"
            style={{
              cursor: "pointer",
              backgroundColor: "#ffc404",
              paddingBlock: "10px",
              paddingInline: "1rem",
              width: "130px",
              outline: "none",
              border: "none",
              borderRadius: "3px",
            }}
          >
            Submit Order
          </button>
        </div>
      </form>
    </div>
  );
}

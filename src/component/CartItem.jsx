export default function CartItem({
  cartItem,
  increaseQuantity,
  decreaseQuantity,
}) {
  const buttonStyles = {
    width: "32px",
    height: "32px",
    border: "none",
    borderRadius: "6px",
    fontSize: "1.2rem",
    fontWeight: "600",
    cursor: "pointer",
    background: "#f5f5f5",
    color: "#333",
    transition: "background 0.2s, transform 0.15s",
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        {cartItem.name} - {cartItem.quantity} * ${cartItem.price}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <button
          style={buttonStyles}
          onClick={() => {
            decreaseQuantity(cartItem.name);
          }}
        >
          -
        </button>

        {cartItem.quantity}
        <button
          style={buttonStyles}
          onClick={() => {
            increaseQuantity(cartItem.name);
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}

function CartWidget() {
  return (
    <div style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
      🛒
      <span style={{
        marginLeft: "5px",
        background: "red",
        padding: "2px 6px",
        borderRadius: "50%",
        color: "white",
        fontSize: "12px"
      }}>
        3
      </span>
    </div>
  );
}

export default CartWidget;

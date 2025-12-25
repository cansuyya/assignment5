function Card({ children }) {
  const style = {
    border: "1px solid #ccc",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "8px",
  };

  return <div style={style}>{children}</div>;
}

export default Card;

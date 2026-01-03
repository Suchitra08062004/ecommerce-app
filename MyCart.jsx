function MyCart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Order Summary</h2>

      {cart.map((item, index) => (
        <div key={index}>
          <h4>{item.title}</h4>
          <p>Price: ${item.price}</p>
          <p>Quantity: 1</p>
        </div>
      ))}

      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}

export default MyCart;

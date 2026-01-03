import './Cart.css';

function Cart({ cart }) {

  const total = cart.reduce(
    (sum, product) => sum + product.price,
    0
  );

  return (
    <div className='d-flex'>

      {/* LEFT SIDE */}
      <div className='listOfProducts w-75 d-flex flex-column row-gap-3 py-3'>
        {cart.length === 0 ? (
          <h3>Your cart is empty</h3>
        ) : (
          cart.map(product => (
            <div className='productInCart d-flex' key={product.id}>
              <img src={product.thumbnail || product.images?.[0]} alt="" width="250" />
              <div className='productInCartDetails'>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <p>Quantity: 1</p>
                <p>Price: ${product.price}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className='orderSummary w-25 p-3'>
        <h2>Order Summary</h2>

        {cart.map(product => (
          <div className='d-flex mb-2' key={product.id}>
            <img
              src={product.thumbnail || product.images?.[0]}
              alt=""
              width="80"
            />
            <div className='ms-2'>
              <h6>{product.title}</h6>
              <p>${product.price}</p>
            </div>
          </div>
        ))}

        <hr />
        <h3>Total: ${total.toFixed(2)}</h3>
      </div>

    </div>
  );
}

export default Cart;

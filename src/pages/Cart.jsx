import { useEffect, useState } from "react";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("cart")) || [];

    const cartWithQty = items.map((item) => ({
      ...item,
      quantity: 1,
    }));

    setCart(cartWithQty);
  }, []);

  const increaseQty = (index) => {
    const updated = [...cart];
    updated[index].quantity += 1;
    setCart(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...cart];

    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
      setCart(updated);
    }
  };

  const removeItem = (index) => {
    const updated = cart.filter(
      (_, i) => i !== index
    );

    setCart(updated);
  };

  const totalPrice = cart.reduce(
    (total, item) =>
      total +
      Number(item.price.replace("₹", "")) *
        item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1>🛒 Shopping Cart</h1>

      {cart.length === 0 ? (
        <h2>No Items Added</h2>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              className="cart-card"
              key={index}
            >
              <img
                src={item.img}
                alt={item.name}
              />

              <div>
                <h3>{item.name}</h3>

                <p>{item.price}</p>

                <div className="qty">
                  <button
                    onClick={() =>
                      decreaseQty(index)
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQty(index)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeItem(index)
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2>
            Total: ₹{totalPrice}
          </h2>

          <button
            className="checkout-btn"
            onClick={() =>
              (window.location.href =
                "/order")
            }
          >
            Proceed To Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
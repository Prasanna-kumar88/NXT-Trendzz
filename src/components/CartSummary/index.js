import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const totalCost = cartList.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      )

      return (
        <div className="cart-summary-container">
          <h1 className="order-total">
            Order Total:{' '}
            <span className="order-total-value">Rs {totalCost}/-</span>
          </h1>

          <p className="total-items">
            {cartList.length} {cartList.length === 1 ? 'item' : 'items'} in cart
          </p>

          <button type="button" className="checkout-button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary

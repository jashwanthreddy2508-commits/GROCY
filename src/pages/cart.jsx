import { useContext } from "react";
import { Cartcontext } from "./cart-context";

function Cart() {

    const {cart,cartsize,removefromcart,isincart}=useContext(Cartcontext);

    const totalprice = cart.reduce((total, item) => total + Number(item.price), 0);
    return (
        <>
            <main className="cart-page">
                <h1>Your cart</h1>
                {cartsize === 0 ? (
                    <p className="catalog-status">Your cart is empty.</p>
                ) : (
                    <ul className="cart-items">
                        {cart.map((item) => (
                            <li className="cart-item" key={item.id}>
                                <img src={item.thumbnail} alt={item.title} />
                                <div className="cart-item-details">
                                    <h2>{item.title}</h2>
                                    <p>
                                        ${Number(item.price).toFixed(2)}
                                        {item.quantity > 1 && ` × ${item.quantity}`}
                                    </p>
                                </div>
                                <button
                                    className="cart-remove"
                                    type="button"
                                    onClick={() =>removefromcart(item.id)}
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </main>
            <div>
                <p>Total items: {cartsize}</p>
                <p>Total price: {totalprice.toFixed(2)}</p>
            </div>
        </>
    )
}

export default Cart;
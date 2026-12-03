import { useContext, useState } from "react";
import { Cartcontext } from "./cart-context";

let razorpayCheckoutPromise;

function loadRazorpayCheckout() {
    if (window.Razorpay) {
        return Promise.resolve(window.Razorpay);
    }

    if (!razorpayCheckoutPromise) {
        razorpayCheckoutPromise = new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.async = true;
            script.onload = () => {
                if (window.Razorpay) {
                    resolve(window.Razorpay);
                    return;
                }

                razorpayCheckoutPromise = null;
                reject(new Error("Razorpay Checkout loaded but could not be initialized. Please try again."));
            };
            script.onerror = () => {
                razorpayCheckoutPromise = null;
                script.remove();
                reject(new Error("Could not load Razorpay Checkout. Check your internet connection or allow checkout.razorpay.com, then try again."));
            };
            document.head.appendChild(script);
        });
    }

    return razorpayCheckoutPromise;
}

async function requestPaymentApi(path, options) {
    let response;
    try {
        response = await fetch(path, options);
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error(
                "Could not reach the payment server. Start it with `npm run server` and check its terminal output.",
                { cause: error },
            );
        }
        throw error;
    }

    const responseText = await response.text();
    if (!responseText.trim()) {
        throw new Error(
            response.ok
                ? "The payment server returned an empty response. Check its terminal output."
                : `The payment server returned HTTP ${response.status} without an error message. Start it with \`npm run server\` and check its terminal output.`,
        );
    }

    let result;
    try {
        result = JSON.parse(responseText);
    } catch {
        throw new Error(`The payment server returned an invalid response (HTTP ${response.status}). Check its terminal output.`);
    }

    if (!response.ok) {
        throw new Error(result.error || "The payment request failed.");
    }
    return result;
}

function Cart() {

    const {cart,cartsize,removefromcart,clearcart}=useContext(Cartcontext);

    
    const [paymentMessage, setPaymentMessage] = useState("");
    const [paymentError, setPaymentError] = useState("");
    const [isPaying, setIsPaying] = useState(false);

    const totalprice = cart.reduce((total, item) => total + Number(item.price), 0);

    const startPayment = async () => {
        setPaymentError("");
        setPaymentMessage("");
        setIsPaying(true);

        try {
            const Razorpay = await loadRazorpayCheckout();

            const orderResult = await requestPaymentApi("/api/razorpay/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productIds: cart.map((item) => item.id) }),
            });

            const checkout = new Razorpay({
                key: orderResult.keyId,
                amount: orderResult.order.amount,
                currency: orderResult.order.currency,
                name: "GROCYs",
                description: "Cart payment",
                order_id: orderResult.order.id,
                theme: { color: "#247f9d" },
                handler: async (paymentResponse) => {
                    try {
                        const verifyResult = await requestPaymentApi("/api/razorpay/verify", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(paymentResponse),
                        });
                        clearcart();
                        setPaymentMessage(`Payment verified. Payment ID: ${verifyResult.paymentId}`);
                    } catch (error) {
                        setPaymentError(error.message);
                    } finally {
                        setIsPaying(false);
                    }
                },
                modal: {
                    ondismiss: () => setIsPaying(false),
                },
            });

            checkout.on("payment.failed", (event) => {
                setPaymentError(event.error?.description || "Payment failed. Please try again.");
                setIsPaying(false);
            });
            checkout.open();
        } catch (error) {
            setPaymentError(error.message);
            setIsPaying(false);
        }
    };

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
                                        ₹{Number(item.price).toFixed(2)}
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
                <p>Total price: ₹{totalprice.toFixed(2)}</p>
            </div>
            <section className="cart-payment-demo" aria-labelledby="demo-checkout-title">
                <h2 id="demo-checkout-title">Secure checkout</h2>
                <button
                    className="cart-demo-pay-button"
                    type="button"
                    disabled={cartsize === 0 || isPaying}
                    onClick={startPayment}
                >
                    {isPaying ? "Processing..." : "Pay with Razorpay"}
                </button>
                {paymentError && <p className="cart-payment-error" role="alert">{paymentError}</p>}
                {paymentMessage && <p className="cart-payment-success" role="status">{paymentMessage}</p>}
            </section>
        </>
    )
}

export default Cart;

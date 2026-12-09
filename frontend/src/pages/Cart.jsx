
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/cart-context";
import formatCurrency from "../utils/formatCurrency";

function Cart() {
    const {
        cart,
        loading,
        error,
        updateQuantity,
        removeItem,
    } = useCart();

    const [busyFoodId, setBusyFoodId] = useState("");
    const [actionError, setActionError] = useState("");

    const changeQuantity = async (item, quantity) => {
        setBusyFoodId(item.foodId);
        setActionError("");

        try {
            if (quantity < 1) {
                await removeItem(item.foodId);
            } else {
                await updateQuantity(item.foodId, quantity);
            }
        } catch (requestError) {
            setActionError(
                requestError.response?.data?.message ||
                    "Unable to update your cart."
            );
        } finally {
            setBusyFoodId("");
        }
    };

    const removeCartItem = async (foodId) => {
        setBusyFoodId(foodId);
        setActionError("");

        try {
            await removeItem(foodId);
        } catch (requestError) {
            setActionError(
                requestError.response?.data?.message ||
                    "Unable to remove this item."
            );
        } finally {
            setBusyFoodId("");
        }
    };

    const items = cart?.items || [];

    const hasUnavailableItems = items.some(
        (item) => !item.available
    );

    const totalItems = items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-orange-50 text-gray-900">

            <Navbar />

            <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-14">

                {/* BREADCRUMB */}
                <div className="mb-7 flex items-center gap-2 text-sm text-gray-500">
                    <Link
                        to="/"
                        className="font-medium hover:text-rose-600"
                    >
                        Home
                    </Link>

                    <span>/</span>

                    <span className="font-semibold text-rose-600">
                        Cart
                    </span>
                </div>

                {/* PAGE HEADING */}
                <header className="mb-9">
                    <span className="inline-flex rounded-full bg-rose-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-rose-600">
                        🛒 Your Order
                    </span>

                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                        Your Cart
                    </h1>

                    <p className="mt-3 text-gray-500">
                        Review your favorite meals before checkout.
                    </p>

                    {cart?.restaurant && (
                        <div className="mt-5 inline-flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-5 py-3 shadow-sm">
                            <span className="text-2xl">🏪</span>

                            <div>
                                <p className="text-xs text-gray-500">
                                    Ordering from
                                </p>

                                <p className="font-bold text-gray-800">
                                    {cart.restaurant.name}
                                </p>
                            </div>
                        </div>
                    )}
                </header>

                {/* LOADING STATE */}
                {loading && (
                    <div className="flex min-h-72 flex-col items-center justify-center rounded-3xl bg-white p-10 shadow-sm">
                        <div className="mb-5 h-12 w-12 animate-spin rounded-full border-4 border-rose-100 border-t-rose-600" />

                        <p className="font-semibold text-gray-600">
                            Loading your cart...
                        </p>
                    </div>
                )}

                {/* API ERROR */}
                {!loading && error && (
                    <div
                        role="alert"
                        className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600"
                    >
                        {error}
                    </div>
                )}

                {/* ACTION ERROR */}
                {actionError && (
                    <div
                        role="alert"
                        className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600"
                    >
                        {actionError}
                    </div>
                )}

                {/* EMPTY CART */}
                {!loading && !error && items.length === 0 && (
                    <section className="mx-auto max-w-2xl rounded-3xl border border-gray-100 bg-white px-6 py-16 text-center shadow-xl shadow-gray-200/50">

                        <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-rose-50 text-7xl">
                            🛒
                        </div>

                        <h2 className="mt-7 text-3xl font-extrabold text-gray-900">
                            Your cart is empty!
                        </h2>

                        <p className="mx-auto mt-4 max-w-sm leading-7 text-gray-500">
                            Looks like you haven't added anything
                            yet. Explore our menu and discover
                            your favorite food.
                        </p>

                        <Link
                            to="/"
                            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-700"
                        >
                            🍽️ Explore Food →
                        </Link>
                    </section>
                )}

                {/* CART LAYOUT */}
                {!loading && items.length > 0 && (
                    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">

                        {/* LEFT SIDE - CART ITEMS */}
                        <section
                            aria-label="Cart items"
                            className="min-w-0"
                        >
                            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                <h2 className="text-xl font-extrabold text-gray-900">
                                    Cart Items
                                </h2>

                                <span className="rounded-full bg-rose-100 px-4 py-2 text-xs font-bold text-rose-600">
                                    {totalItems} Items
                                </span>
                            </div>

                            <div className="space-y-5">
                                {items.map((item) => (
                                    <article
                                        key={item.foodId}
                                        className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row"
                                    >

                                        {/* FOOD IMAGE */}
                                        <div className="h-44 w-full shrink-0 overflow-hidden rounded-2xl bg-rose-50 sm:h-32 sm:w-32">
                                            {item.photo ? (
                                                <img
                                                    src={item.photo}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-5xl">
                                                    🍽️
                                                </div>
                                            )}
                                        </div>

                                        {/* FOOD INFORMATION */}
                                        <div className="min-w-0 flex-1">

                                            <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
                                                {item.category ||
                                                    "Uncategorized"}
                                            </span>

                                            <h2 className="mt-2 text-lg font-extrabold text-gray-900">
                                                {item.name}
                                            </h2>

                                            {item.available ? (
                                                <p className="mt-2 text-sm text-gray-500">
                                                    {formatCurrency(
                                                        item.price
                                                    )}{" "}
                                                    each
                                                </p>
                                            ) : (
                                                <p className="mt-2 text-sm font-medium text-red-600">
                                                    Unavailable or missing price
                                                </p>
                                            )}

                                            {/* QUANTITY CONTROL */}
                                            <div className="mt-4 inline-flex items-center overflow-hidden rounded-xl border border-rose-200 bg-rose-50">

                                                <button
                                                    type="button"
                                                    aria-label={`Decrease ${item.name} quantity`}
                                                    disabled={
                                                        !item.available ||
                                                        busyFoodId !== ""
                                                    }
                                                    onClick={() =>
                                                        changeQuantity(
                                                            item,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    className="flex h-10 w-10 items-center justify-center text-xl font-bold text-rose-600 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    −
                                                </button>

                                                <span className="flex h-10 min-w-10 items-center justify-center border-x border-rose-200 bg-white px-3 text-sm font-bold text-gray-900">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    type="button"
                                                    aria-label={`Increase ${item.name} quantity`}
                                                    disabled={
                                                        !item.available ||
                                                        busyFoodId !== "" ||
                                                        item.quantity >= 99
                                                    }
                                                    onClick={() =>
                                                        changeQuantity(
                                                            item,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    className="flex h-10 w-10 items-center justify-center text-xl font-bold text-rose-600 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>

                                        {/* ITEM TOTAL & REMOVE */}
                                        <div className="flex items-center justify-between gap-4 border-t border-gray-100 pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">

                                            {item.available && (
                                                <strong className="text-xl font-extrabold text-rose-600">
                                                    {formatCurrency(
                                                        item.lineTotal
                                                    )}
                                                </strong>
                                            )}

                                            <button
                                                type="button"
                                                disabled={busyFoodId !== ""}
                                                onClick={() =>
                                                    removeCartItem(
                                                        item.foodId
                                                    )
                                                }
                                                className="rounded-lg bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {/* CONTINUE SHOPPING */}
                            <Link
                                to="/"
                                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-rose-600 transition hover:text-rose-800"
                            >
                                ← Continue Shopping
                            </Link>
                        </section>

                        {/* RIGHT SIDE - BILL SUMMARY */}
                        <aside className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/50 lg:sticky lg:top-8">

                            <div className="mb-6 flex items-center gap-3">
                                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-2xl">
                                    🧾
                                </span>

                                <div>
                                    <h2 className="text-xl font-extrabold text-gray-900">
                                        Bill Details
                                    </h2>

                                    <p className="text-xs text-gray-500">
                                        Your order summary
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-5">

                                {/* TOTAL ITEMS */}
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Total Items</span>

                                    <span className="font-semibold text-gray-900">
                                        {totalItems}
                                    </span>
                                </div>

                                {/* SUBTOTAL */}
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Subtotal</span>

                                    <span className="font-semibold text-gray-900">
                                        {formatCurrency(cart.subtotal)}
                                    </span>
                                </div>

                                <div className="border-t border-dashed border-gray-200" />

                                {/* GRAND TOTAL */}
                                <div className="flex items-center justify-between gap-3">
                                    <strong className="text-lg text-gray-900">
                                        Grand Total
                                    </strong>

                                    <strong className="text-2xl font-extrabold text-rose-600">
                                        {formatCurrency(cart.grandTotal)}
                                    </strong>
                                </div>
                            </div>

                            <div className="mt-6 rounded-xl bg-green-50 px-4 py-3 text-xs font-medium leading-5 text-green-700">
                                ✓ No additional fees are included.
                            </div>

                            {/* CHECKOUT BUTTON */}
                            {hasUnavailableItems || busyFoodId !== "" || error ? (
                                <button
                                    type="button"
                                    disabled
                                    className="mt-6 w-full cursor-not-allowed rounded-xl bg-gray-300 px-5 py-4 text-center text-sm font-bold text-gray-500"
                                >
                                    Continue to Checkout
                                </button>
                            ) : (
                                <Link
                                    to="/checkout"
                                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-700"
                                >
                                    Continue to Checkout →
                                </Link>
                            )}

                            {/* UNAVAILABLE ITEM WARNING */}
                            {hasUnavailableItems && (
                                <p
                                    role="alert"
                                    className="mt-4 rounded-xl bg-red-50 p-3 text-xs leading-5 text-red-600"
                                >
                                    Remove unavailable items before
                                    checkout.
                                </p>
                            )}

                            <p className="mt-5 text-center text-xs text-gray-400">
                                🔒 Secure checkout
                            </p>
                        </aside>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Cart;

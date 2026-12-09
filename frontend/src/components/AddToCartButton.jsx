
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth-context";
import { useCart } from "../context/cart-context";

function AddToCartButton({ food }) {
    const { addItem } = useCart();
    const { isAuthenticated, role } = useAuth();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleAdd = async () => {
        if (!isAuthenticated || role !== "user") {
            navigate("/login");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            await addItem(food._id);
            setMessage("Added to cart.");
        } catch (error) {
            const responseData = error.response?.data;

            if (responseData?.code === "CART_RESTAURANT_MISMATCH") {
                const confirmed = window.confirm(
                    `Your cart has items from ${responseData.existingRestaurant}. ` +
                    `Replace them with items from ${
                        responseData.newRestaurant || "this restaurant"
                    }?`
                );

                if (confirmed) {
                    try {
                        await addItem(food._id, 1, true);
                        setMessage("Cart updated for this restaurant.");
                    } catch (replaceError) {
                        setMessage(
                            replaceError.response?.data?.message ||
                            "Unable to update your cart."
                        );
                    }
                }
            } else {
                setMessage(
                    responseData?.message || "Unable to add this item."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    if (
        !Number.isFinite(Number(food.price)) ||
        Number(food.price) <= 0
    ) {
        return (
            <p className="text-sm font-medium text-gray-500">
                Price unavailable
            </p>
        );
    }

    return (
        <div className="flex max-w-full flex-col items-start gap-2">
            <button
                type="button"
                onClick={handleAdd}
                disabled={loading}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-rose-700 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
                <span aria-hidden="true">🛒</span>
                <span>
                    {loading ? "Adding..." : "Add to Cart"}
                </span>
            </button>

            {message && (
                <p
                    role="status"
                    className={`max-w-48 text-xs leading-5 ${
                        message.startsWith("Added") ||
                        message.startsWith("Cart updated")
                            ? "text-green-600"
                            : "text-red-600"
                    }`}
                >
                    {message}
                </p>
            )}
        </div>
    );
}

export default AddToCartButton;

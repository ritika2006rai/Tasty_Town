
import { Link } from "react-router-dom";
import AddToCartButton from "./AddToCartButton";
import formatCurrency from "../utils/formatCurrency";

function FoodCard({ food }) {
    const hasPrice =
    Number.isFinite(Number(food.price)) &&
    Number(food.price) > 0;

    return (
        <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            {/* FOOD IMAGE */}
            <div className="relative h-52 w-full overflow-hidden bg-rose-50">
                {food.photo ? (
                    <img
                        src={food.photo}
                        alt={food.name || "Food item"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-6xl">
                        🍽️
                    </div>
                )}

                {/* CATEGORY BADGE */}
                <span className="absolute left-4 top-4 max-w-[75%] truncate rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-rose-600 shadow-sm">
                    {food.category || "Uncategorized"}
                </span>
            </div>

            {/* FOOD INFORMATION */}
            <div className="flex flex-1 flex-col p-5">

                {/* RESTAURANT NAME */}
                <div className="mb-3 flex items-center gap-2 text-xs font-medium text-gray-500">
                    <span>🍴</span>
                    <span className="truncate">
                        {food.foodPartner?.name || "Restaurant"}
                    </span>
                </div>

                {/* FOOD NAME & PRICE */}
                <div className="flex items-start justify-between gap-3">
                    <h3 className="min-w-0 text-lg font-extrabold leading-snug text-gray-900">
                        {food.name || "Food Item"}
                    </h3>

                    {hasPrice && (
                        <strong className="shrink-0 text-lg font-extrabold text-rose-600">
                            {formatCurrency(food.price)}
                        </strong>
                    )}
                </div>

                {/* DESCRIPTION */}
                <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
                    {food.description || "Delicious food prepared with care."}
                </p>

                {/* CARD ACTIONS */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">

                    <Link
                        to={`/food/${food._id}`}
                        className="inline-flex min-h-10 items-center text-sm font-bold text-rose-600 transition hover:text-rose-800"
                    >
                        View Details →
                    </Link>

                    <div className="min-w-0 max-w-full">
                        <AddToCartButton food={food} />
                    </div>
                </div>
            </div>
        </article>
    );
}

export default FoodCard;

import React from "react";
import { useNavigate } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { useCartStore } from "../../store/cartStore";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const addToCart = useCartStore((state) => state.addToCart);

  const {
    id,
    title,
    category,
    rating,
    stock,
    discountPercentage,
    price,
    images,
    thumbnail,
  } = product;

  const imageSrc = images?.[0] || thumbnail;

  const hasDiscount = discountPercentage > 0;

  const discountedPrice = hasDiscount
    ? (price * (1 - discountPercentage / 100)).toFixed(2)
    : price.toFixed(2);

  const formattedCategory = category
    ?.split("-")
    ?.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    ?.join(" ");

  return (
    <div
      className="
        bg-white
        rounded-3xl
        shadow-md
        overflow-hidden
        transition-all
        duration-300
        hover:shadow-xl
        hover:-translate-y-1
      "
    >
      {/* Product Image */}

      <div
        className="cursor-pointer"
        onClick={() => navigate(`/product/${id}`)}
      >
        <img
          src={imageSrc}
          alt={title}
          className="
            w-full
            h-64
            object-cover
          "
        />
      </div>

      {/* Product Info */}

      <div className="p-5">
        {/* Category */}

        <span
          className="
            inline-block
            bg-orange-100
            text-orange-600
            px-3
            py-1
            rounded-full
            text-xs
            font-semibold
            mb-3
          "
        >
          {formattedCategory}
        </span>

        {/* Title */}

        <h3
          onClick={() => navigate(`/product/${id}`)}
          className="
            font-bold
            text-lg
            mb-2
            cursor-pointer
            hover:text-blue-600
          "
        >
          {title}
        </h3>

        {/* Rating */}

        <div
          className="
            flex
            items-center
            gap-2
            mb-3
          "
        >
          <Star
            size={16}
            className="
              fill-yellow-400
              text-yellow-400
            "
          />

          <span>{rating}</span>
        </div>

        {/* Stock */}

        <p className="text-gray-500 text-sm">Stock: {stock}</p>

        {/* Discount */}

        {hasDiscount && (
          <p
            className="
              text-green-600
              font-semibold
              text-sm
              mt-1
            "
          >
            {discountPercentage}% OFF
          </p>
        )}

        {/* Price */}

        <div className="mt-4">
          {hasDiscount ? (
            <div className="flex gap-2 items-center">
              <span
                className="
                  text-2xl
                  font-bold
                  text-blue-600
                "
              >
                ${discountedPrice}
              </span>

              <span
                className="
                  text-gray-400
                  line-through
                "
              >
                ${price}
              </span>
            </div>
          ) : (
            <span
              className="
                text-2xl
                font-bold
                text-blue-600
              "
            >
              ${price}
            </span>
          )}
        </div>

        {/* Add To Cart */}

        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          disabled={stock === 0}
          className="
            mt-5
            w-full
            bg-blue-600
            hover:bg-blue-700
            text-white
            py-3
            rounded-2xl
            font-semibold
            flex
            items-center
            justify-center
            gap-2
            disabled:bg-gray-400
          "
        >
          <ShoppingCart size={18} />

          {stock === 0 ? "Out Of Stock" : "Add To Cart"}
        </button>
      </div>
    </div>
  );
}

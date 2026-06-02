import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { fetchProducts } from "../services/productApi";
import { useCartStore } from "../store/cartStore";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const products = await fetchProducts();

        const foundProduct = products.find((item) => String(item.id) === id);

        setProduct(foundProduct);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return <div className="max-w-7xl mx-auto p-6">Loading...</div>;
  }

  if (!product) {
    return <div className="max-w-7xl mx-auto p-6">Product Not Found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div
        className="
          bg-white
          rounded-3xl
          shadow-lg
          p-6
          grid
          md:grid-cols-2
          gap-10
        "
      >
        {/* Product Image */}

        <div>
          <img
            src={product.images?.[0] || product.thumbnail}
            alt={product.title}
            className="
              w-full
              rounded-3xl
              object-cover
              border
            "
          />
        </div>

        {/* Product Details */}

        <div className="flex flex-col">
          <span
            className="
              inline-block
              bg-orange-100
              text-orange-600
              px-3
              py-1
              rounded-full
              text-sm
              font-semibold
              mb-3
              w-fit
            "
          >
            {product.category}
          </span>

          <h1
            className="
              text-4xl
              font-bold
              mb-4
            "
          >
            {product.title}
          </h1>

          <div
            className="
              flex
              items-center
              gap-2
              mb-4
            "
          >
            <Star
              size={18}
              className="
                fill-yellow-400
                text-yellow-400
              "
            />

            <span>{product.rating}</span>
          </div>

          <p
            className="
              text-gray-600
              mb-6
            "
          >
            {product.description}
          </p>

          <div className="space-y-2 mb-6">
            <p className="text-gray-500">Stock: {product.stock}</p>

            <p className="text-green-600 font-semibold">
              {product.discountPercentage}% OFF
            </p>
          </div>

          <p
            className="
              text-4xl
              font-bold
              text-blue-600
              mb-8
            "
          >
            ${product.price}
          </p>

          {/* ACTION BUTTONS */}

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => addToCart(product)}
              className="
                flex
                items-center
                gap-2
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-8
                py-4
                rounded-2xl
                font-semibold
                shadow-md
              "
            >
              <ShoppingCart size={18} />
              Add To Cart
            </button>

            <button
              className="
                bg-green-600
                hover:bg-green-700
                text-white
                px-8
                py-4
                rounded-2xl
                font-semibold
                shadow-md
              "
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

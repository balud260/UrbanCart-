import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Sparkles, SlidersHorizontal, RotateCcw } from "lucide-react";

import { fetchProducts, fetchCategories } from "../services/productApi";

import FilterBar from "../components/FilterBar/FilterBar";
import SortBar from "../components/SortBar/SortBar";
import ProductGrid from "../components/ProductGrid/ProductGrid";
import Loader from "../components/Loader/Loader";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";

export default function Products() {
  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  );

  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOption, setSortOption] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [productsData, categoriesData] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ]);

      setProducts(productsData || []);
      setCategories(categoriesData || []);
    } catch (err) {
      setError(
        err.message ||
          "Failed to download product and category listings from server.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Header Search Sync

  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSortOption("");
  };

  const getProductCategorySlug = (product) => {
    if (!product || !product.category) return "";

    if (typeof product.category === "string") {
      return product.category;
    }

    if (typeof product.category === "object") {
      return product.category.slug || product.category.name || "";
    }

    return String(product.category);
  };

  const getDiscountedPrice = (product) => {
    const discount = product.discountPercentage;
    const price = product.price;

    if (discount && discount > 0) {
      return price * (1 - discount / 100);
    }

    return price;
  };

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.title
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());

      const categorySlug = getProductCategorySlug(product);

      const matchesCategory =
        !selectedCategory ||
        String(categorySlug).toLowerCase().trim() ===
          String(selectedCategory).toLowerCase().trim();

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOption === "price-asc") {
        return getDiscountedPrice(a) - getDiscountedPrice(b);
      }

      if (sortOption === "price-desc") {
        return getDiscountedPrice(b) - getDiscountedPrice(a);
      }

      if (sortOption === "title-asc") {
        return (a.title || "").localeCompare(b.title || "");
      }

      if (sortOption === "title-desc") {
        return (b.title || "").localeCompare(a.title || "");
      }

      return 0;
    });

  const isFilterActive =
    searchQuery !== "" || selectedCategory !== "" || sortOption !== "";

  return (
    <div
      id="products-catalog-page"
      className="min-h-screen bg-white py-16 flex flex-col"
    >
      <div
        id="products-container"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grow"
      >
        {/* Header */}

        <div
          id="products-banner-header"
          className="mb-12 text-center md:text-left"
        >
          <div
            className="
              inline-flex
              items-center
              gap-1
              px-3
              py-1
              bg-orange-600
              text-white
              text-[10px]
              font-black
              uppercase
              tracking-widest
              mb-3
            "
          >
            <Sparkles size={11} className="animate-spin" />
            100 DISCOVERABLE ITEMS
          </div>

          <h1
            id="products-title"
            className="
              text-3xl
              sm:text-5xl
              font-black
              uppercase
              tracking-tighter
            "
          >
            Browse the Catalog
          </h1>

          <p
            id="products-subtitle"
            className="
              text-sm
              text-zinc-500
              mt-2
              max-w-xl
              font-medium
            "
          >
            Filter and sort premium apparel, electronics, beauty selections and
            more.
          </p>
        </div>

        {/* Controls */}

        <div
          id="controls-panel"
          className="
            bg-white
            border
            border-zinc-200
            rounded-xl
            p-6
            mb-10
            space-y-6
          "
        >
          <div
            id="controls-top-row"
            className="
              flex
              items-center
              justify-between
              flex-wrap
              gap-2
              pb-4
              border-b
              border-zinc-200
            "
          >
            <div
              className="
                flex
                items-center
                gap-2
                text-xs
                font-black
                uppercase
                tracking-widest
              "
            >
              <SlidersHorizontal size={14} className="text-orange-600" />

              <span>Control Panel</span>
            </div>

            {isFilterActive && (
              <button
                onClick={handleClearFilters}
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  px-4
                  py-2
                  bg-zinc-900
                  hover:bg-orange-600
                  text-white
                  rounded-xl
                  text-[10px]
                  font-black
                  uppercase
                  tracking-widest
                  transition
                "
              >
                <RotateCcw size={11} />
                Clear Filters
              </button>
            )}
          </div>

          <div
            id="controls-inputs-grid"
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
              items-end
            "
          >
            <div>
              <FilterBar
                categories={categories}
                selected={selectedCategory}
                onChange={(value) => {
                  setSelectedCategory(value);
                }}
              />
            </div>

            <div>
              <SortBar selected={sortOption} onChange={setSortOption} />
            </div>
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadData} />
        ) : (
          <section className="space-y-6">
            <div
              className="
                flex
                items-center
                justify-between
                text-[10px]
                font-black
                uppercase
                tracking-widest
                text-zinc-500
              "
            >
              <span>ACTIVE DATASET</span>

              <span>
                SHOWING {filteredProducts.length} OF {products.length} ITEMS
              </span>
            </div>

            <ProductGrid products={filteredProducts} />
          </section>
        )}
      </div>
    </div>
  );
}

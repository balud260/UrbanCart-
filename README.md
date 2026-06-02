# UrbanCart 🛒

UrbanCart is a complete, production-ready React.js E-Commerce Frontend application. Built with Vite, Tailwind CSS, Zustand, and React Router, it targets responsive high-end designs, fast client-side performance, and modular code structures.

---

## 🎨 Project Overview

UrbanCart offers a fast and interactive shopping experience by interfacing directly with the DummyJSON API. It loads a 100-product inventory and runs real-time searches, category classifications, and pricing sorts entirely on the client, avoiding layout reflickers.

---

## ✨ Features

- **Dynamic Homepage**: Features an engaging split-hero design with call-to-actions, trust indicators, and a live display of the top 4 featured trending items.
- **Smart Catalog**: Lists products in a fully responsive 4-column layout grid on desktop and 1-column on mobile. Includes stock level warnings.
- **Unified Client-side Search, Filtraion & Sort**: Unified text search, API-loaded category filtering, and sorting by Price (Low/High) or Title (A-Z/Z-A) working together seamlessly without additional server requests.
- **State Persistent Cart**: Managed via Zustand. Survived page refreshes through targeted localStorage hydration.
- **Interactive MiniBasket**: Live floating drawer popover supporting quick increments, decrements, subtotal updates, and navigation controls.
- **Advanced Full Cart Section**: Detailed inventory invoice with item thumbnails, item summaries, free shipping thresholds, and simulation alerts.
- **Responsive Layout**: Designed first-class for Desktop, Tablet, and Mobile viewport grids.

---

## 🛠️ Tech Stack

- **Framework**: React.js (v19)
- **Tooling**: Vite (v6)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (v7)
- **State Management**: Zustand (v5)
- **API Clients**: Axios
- **Icons**: Lucide React
- **Animations**: native transition guidelines

---

## 🚀 Setup & Execution

### Prerequisites

Verify Node.js (v18+) is installed on your local host.

### Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run in Development Mode**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000` (or as specified by Vite).

3. **Production Compilation**:
   ```bash
   npm run build
   ```
   Generates a production bundler artifact inside `/dist`.

---

## 🌐 API Resources

UrbanCart consumes endpoints provided by DummyJSON:
- **Products list**: `https://dummyjson.com/products?limit=100`
- **Category lists**: `https://dummyjson.com/products/categories`

---

## 📝 Key Architectural Assumptions

1. **API Mapping**: The application formats and manages category slug lists dynamically, handling both raw string structures and category objects. This ensures resilient layout rendering regardless of future changes in API schemas.
2. **Pricing and Discounts**: Discounts are represented as percentages. The cart calculations subtract the discount from the original price to show the actual final price on product cards, mini-carts, and final invoices.
3. **Shipping Rules**: Standard delivery is set to `$10`. It dynamically updates to **FREE SHIPPING** if the calculated item subtotal exceeds `$100`.
4. **Client-side Filter Priority**: To satisfy latency-free navigation requirements, search queries, filter categories, and sorting operations execute consecutively inside client-side pipelines after product lists load.

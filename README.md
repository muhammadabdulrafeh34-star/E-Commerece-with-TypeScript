# E-Commerce Web Application

A modern, responsive E-Commerce web application built with React, TypeScript, Redux Toolkit, and Tailwind CSS. This project provides a complete shopping experience, including product browsing, cart management, wishlist, checkout, and order confirmation.

## Live Demo

[View Live Project](https://e-commerece-with-type-script.vercel.app/)

## GitHub Repository

[View Source Code](https://github.com/muhammadabdulrafeh34-star/E-Commerece-with-TypeScript)

---

## Features

### Product Management
- Fetch products from DummyJSON API.
- Display products in a responsive grid.
- View individual product details.
- Product image gallery.
- Related products based on category.

### Search, Filter & Sorting
- Search products by title.
- Filter products by category.
- Sort products according to available options.
- Pagination for product listings.

### Shopping Cart
- Add products to cart.
- Increase and decrease product quantities.
- Remove products from cart.
- Automatically calculate item subtotals.
- Calculate the total cart price.
- Clear the cart.

### Wishlist
- Add products to wishlist.
- Prevent duplicate wishlist items.
- Remove products from wishlist.
- Clear wishlist.

### Checkout & Order Management
- Checkout form with customer information.
- Form validation.
- Email and phone number validation.
- Calculate order total.
- Generate a unique order ID.
- Store customer and order information using Redux Toolkit.
- Order confirmation page.
- Display order details, purchased products, and customer information.

### User Interface
- Responsive design.
- Tailwind CSS styling.
- Loading and error handling.
- Product cards and detail views.
- Cart, wishlist, checkout, and order confirmation pages.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Building user interfaces |
| TypeScript | Type safety |
| Redux Toolkit | Global state management |
| React Redux | Connecting React with Redux |
| React Router | Application navigation |
| Tailwind CSS | Styling and responsive design |
| Vite | Development and build tool |
| DummyJSON API | Product data |
| Git & GitHub | Version control |
| Vercel | Deployment |

---

## State Management

Redux Toolkit is used to manage the application's global state.

The application includes three main slices:

- **Cart Slice:** Manages cart items and product quantities.
- **Wishlist Slice:** Manages wishlist products.
- **Order Slice:** Stores order information and order history.

Typed Redux hooks are used to provide TypeScript support for dispatching actions and selecting state.

---

## API Integration

This project uses the DummyJSON API to retrieve product information.

**API Endpoints:**

- Products: `https://dummyjson.com/products`
- Single Product: `https://dummyjson.com/products/{id}`

API requests are handled through separate service functions.

The application uses Vite proxy configuration during local development and Vercel rewrites for production API and image requests.

---

## Project Structure

```text
src/
│
├── app/
│   └── Store.ts
│
├── components/
│   └── Reusable UI Components
│
├── features/
│   ├── cart/
│   ├── wishList/
│   └── order/
│
├── hooks/
│   └── reduxHooks.ts
│
├── Pages/
│   ├── Home.tsx
│   ├── ProductDetailPage.tsx
│   ├── CartPage.tsx
│   ├── WishlistPage.tsx
│   ├── CheckoutPage.tsx
│   └── OrderConfirmation.tsx
│
├── services/
│   └── ProductApi.ts
│
├── types/
│   └── Product.type.ts
│
├── App.tsx
└── main.tsx

public/
vite.config.ts
vercel.json
package.json
```

---

## Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git https://github.com/muhammadabdulrafeh34-star/E-Commerece-with-TypeScript.git
```

### 2. Navigate to the Project Folder

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment

The application is deployed using Vercel.

Production rewrites are configured in `vercel.json` to handle API requests and product images.

---

## Future Improvements

- User authentication and authorization.
- Persistent cart and wishlist using local storage or a backend.
- Backend integration for order storage.
- Payment gateway integration.
- User profile and order history management.
- Product reviews and ratings.

---

## Author

Frontend Developer

**Built with React, TypeScript, and Redux Toolkit.**
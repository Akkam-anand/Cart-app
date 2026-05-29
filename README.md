# E-commerce Cart Management System

A shopping cart app built with ReactJS for the Geekster React State assignment (HW4).

## What it does

- Shows 4 products in a cart with image, name, and price
- Increase or decrease quantity using up/down arrows
- Remove a single item using the "remove" button
- Clear the entire cart with "Clear Cart"
- Total cost updates in real time as quantities change
- Cart icon in navbar shows total item count

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx       ← shows title and cart icon with item count
│   ├── Navbar.css
│   ├── CartItem.jsx     ← one product row with quantity controls
│   └── CartItem.css
├── data/
│   └── products.js      ← product data (name, price, image)
├── App.jsx              ← all state logic lives here (useState)
├── App.css
└── index.js
```

## How state is used

- `useState` in `App.jsx` holds the `cartItems` array
- Each item has `id`, `name`, `price`, `image`, and `quantity`
- `handleIncrease`, `handleDecrease`, `handleRemove`, `handleClearCart` all update state using `setCartItems`
- Total is calculated directly from state on every render




```

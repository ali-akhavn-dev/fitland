<div align="center">

# FitLand

### Sports equipment e-commerce

<p>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222222" alt="JavaScript" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Axios-671ddf?style=for-the-badge&logo=axios&logoColor=white" alt="Axios" />
</p>

<p>
  <img src="https://img.shields.io/badge/Status-Under_Development-orange" alt="Status" />
  <img src="https://img.shields.io/badge/Language-Persian-009688?style=flat-square" alt="Persian language" />
</p>

  <a href="https://ali-akhavn-dev.github.io/fitland/">
    <img src="https://img.shields.io/badge/Live_Demo-Visit-2ea44f?style=for-the-badge" alt="Live Demo" />
  </a>

</div>

---

## Table of Contents

- [About FitLand](#about-fitland)
- [Features](#features)
- [Product Details](#product-details)
- [Shopping Cart](#shopping-cart)
- [Checkout and Address Selection](#checkout-and-address-selection)
- [User Account Management](#user-account-management)
- [OTP Authentication](#otp-authentication)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [License](#license)

## About FitLand

FitLand is a Persian, right-to-left online store for sports products. This repository contains the React frontend, while the backend is maintained in a separate repository.

The app brings together product browsing, search, user account management, shopping cart management, and checkout address selection. Users can choose a delivery location on a map, enter or edit the address, and save it to their account. The account panel also lets users edit their profile information and change or remove their avatar. The project is currently under development.

[Open the FitLand live demo](https://ali-akhavn-dev.github.io/fitland/)

## Features

- **Sign-up and login:** Register and log in using a one-time password (OTP).
- **Product catalog:** Browse, filter, and sort products.
  - **Filters:** Price, discount, stock availability, size, and brand; category-specific options can also include color, fit, material, and more.
  - **Sorting:** Newest, most viewed, best-selling, highest price, and lowest price.
- **Product search and details:** Search for products and open a product detail page.
- **Product options:** Choose a product's color and size on its detail page.
- **Product comments:** Read comments on a product and submit a comment.
- **Related products:** Discover related items from a product's detail page.
- **Shopping cart:** Manage cart items, selected variants, and quantities, with totals kept in sync with the backend.
- **Checkout address selection:** Choose a delivery location on a map, enter or edit the address, and save it to the user's account.
- **User account panel:** Edit user profile information and change or remove the account avatar.

## Product Details

The product detail page brings key shopping and discovery features together:

- Select a product's color and size.
- Read and submit product comments.
- Browse related products.

## Shopping Cart

The shopping cart is connected to the backend's authenticated cart functionality. The backend persists each signed-in user's cart and validates changes against current product and stock information.

- Add products with their selected color and size; different variants are kept as separate cart items.
- Change item quantities or remove products from the cart.
- View product details, item count, and total price.

## Checkout and Address Selection

The checkout page lets users save a delivery address to their account:

- Select the delivery location on the map.
- Enter or edit the address details.
- Submit and save the address to the user's account.

The map interface uses Leaflet, React Leaflet, and Parsimap tiles.

## User Account Management

The user account panel includes profile management features:

- Edit user information.
- Change the account avatar.
- Remove the account avatar.

## OTP Authentication

Registration and login with one-time passwords (OTP) are implemented:

1. The user enters a phone number and requests a code.
2. The user enters the code to verify the number.
3. After verification, existing users can log in and new users can continue with registration.
4. During registration, the backend checks that the phone number matches the one verified with the code and rejects any mismatch.

## Screenshots

### Login

![Login](./docs/screenshots/login.png)

### Filter Products

![Products](./docs/screenshots/filter.png)

### Search Products

![Products](./docs/screenshots/search.png)

### Product Details

![Product Details](./docs/screenshots/details.png)

## Tech Stack

### Core technologies

<p>
  <img src="https://img.shields.io/badge/JavaScript-gray?logo=javascript" alt="JavaScript" />
  <img src="https://img.shields.io/badge/React-gray?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Vite-gray?logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/React%20Router-gray?logo=react-router" alt="React Router" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-gray?logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Axios-gray?logo=axios" alt="Axios" />
</p>

### Supporting libraries and tools

| Library / tool                         | Purpose               |
| -------------------------------------- | --------------------- |
| Axios                                  | HTTP client           |
| Swiper                                 | Sliders and carousels |
| Leaflet, React Leaflet, Parsimap tiles | Map functionality     |
| Iconsax React                          | Icons                 |
| Sonner                                 | Toast notifications   |
| Zod                                    | Schema validation     |
| ESLint                                 | Linting               |

## Getting Started

### Requirements

- Node.js compatible with the Vite version used by this project
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite prints the local development URL in the terminal after startup.

## Project Structure

This repository contains the frontend. The backend API is maintained separately. The structure below highlights the main project areas:

```text
frontend/
├── src/
│   ├── assets/                        # Images, fonts, and other static assets
│   ├── components/                    # Shared and reusable UI components
│   ├── constants/                     # App-wide constants
│   ├── context/                        # React context and shared state
│   ├── features/                       # Feature-focused frontend modules
│   │   ├── auth/                       # OTP sign-up and login
│   │   ├── cart/                       # Shopping cart UI and behavior
│   │   ├── checkout/                   # Checkout and address selection
│   │   ├── categories/                 # Category browsing
│   │   ├── comments/                   # Product comments and submission
│   │   ├── products/                   # Product catalog and details
│   │   ├── search/                     # Product search
│   │   └── user/                       # User account features
│   │       └── profile/                # User profile and avatar management
│   ├── hooks/                          # Reusable React hooks
│   ├── layouts/                        # Shared page layouts
│   ├── pages/                          # Route-level pages, including checkout
│   ├── services/                       # API clients and backend communication
│   ├── utils/                          # Shared helper functions
│   ├── App.css                         # Global application styles
│   ├── App.jsx                         # Root application component
│   ├── main.jsx                        # Frontend entry point
│   └── router.jsx                      # Route definitions
├── .gitignore                          # Git exclusions
├── eslint.config.js                    # ESLint configuration
├── index.html                          # Vite HTML entry
├── jsconfig.json                       # JavaScript project configuration
├── package-lock.json                   # Locked dependency versions
├── package.json                        # Scripts and dependencies
└── README.md
```

## License

No `LICENSE` file is currently included. Unless a license is added, this code is not explicitly licensed for reuse or redistribution.

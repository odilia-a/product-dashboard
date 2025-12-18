# Product Management Application

A modern React-based product management application built with Vite, React 19, and Tailwind CSS. This application allows users to manage products with features like CRUD operations, search functionality, pagination, dark mode support, and task management.

## 🎯 Project Overview

This is a full-featured product management system that includes:
- **Product Management**: Create, read, update, and delete products
- **Search & Pagination**: Search products and navigate through paginated results
- **Task Manager**: Manage tasks alongside product management
- **Dark Mode**: Theme switching with light/dark mode support
- **Responsive UI**: Built with Tailwind CSS for a modern, responsive design

## 🏗️ Project Structure

```
src/
├── components/              # React components
│   ├── Dashboard.jsx       # Main dashboard container
│   ├── Header.jsx          # Application header
│   ├── Layout.jsx          # Layout wrapper component
│   ├── Navbar.jsx          # Navigation bar
│   ├── ProductCard.jsx     # Individual product card
│   ├── ProductForm.jsx     # Form for adding/editing products
│   ├── ProductList.jsx     # Products list with CRUD operations
│   ├── Footer.jsx          # Footer component
│   └── TaskManager.jsx     # Task management component
├── contexts/               # React Context for state management
│   └── ThemeContext.jsx    # Theme provider (light/dark mode)
├── hooks/                  # Custom React hooks
│   └── useLocalStorage.js  # Local storage management hook
├── lib/                    # Utility libraries and API functions
│   ├── api.js              # API calls for product management
│   └── utils.js            # Utility functions
├── ui/                     # Reusable UI components
│   ├── button.jsx          # Button component
│   ├── card.jsx            # Card component
│   ├── input.jsx           # Input field component
│   └── textarea.jsx        # Textarea component
├── App.jsx                 # Root App component
├── main.jsx                # Entry point
└── index.css               # Global styles
```

## 📋 Component Details

### ProductList Component
Manages the main product listing functionality:
- Fetches products from the API with pagination
- Handles search functionality
- Manages loading and error states
- Provides CRUD operations (Create, Read, Update, Delete)
- Displays products through ProductCard components

### ProductCard Component
Displays individual product information:
- Shows product details
- Provides edit and delete actions
- Integrates with ProductList for updates

### ProductForm Component
Handles product creation and editing:
- Form validation
- Submit handling for new and existing products
- Integration with ProductList component

### Dashboard Component
Container component that combines:
- ProductList for product management
- TaskManager for task management

### Header Component
Application header with navigation and theme controls

### Layout Component
Provides consistent layout structure for the application

### TaskManager Component
Manages tasks alongside products

### Navbar Component
Navigation component with routing and menu items

### Footer Component
Footer section of the application

## 🎨 Context & State Management

### ThemeContext
Manages application-wide theme state:
- Provides light/dark mode toggle
- Persists theme preference
- Updates document classes for styling

## 🔧 Custom Hooks

### useLocalStorage
Custom hook for managing local browser storage:
- Simplifies localStorage operations
- Provides persistent state management
- Useful for saving user preferences and data

## 🌐 API Functions

The `lib/api.js` file contains functions for server communication:
- `fetchProducts(page, pageSize, search)` - Get paginated products with optional search
- `createProduct(product)` - Add a new product
- `updateProduct(id, product)` - Update an existing product
- `deleteProduct(id)` - Delete a product

## 🎨 UI Components

Reusable UI components built with Tailwind CSS:
- **Button**: Customizable button component
- **Card**: Container component for content
- **Input**: Text input field
- **Textarea**: Multi-line text input

## ⚙️ Technologies Used

- **React 19.2.0** - JavaScript library for building user interfaces
- **Vite 7.2.4** - Lightning-fast build tool and dev server
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **class-variance-authority** - CSS class management
- **clsx** - Utility for constructing className strings
- **tailwind-merge** - Merge Tailwind CSS classes

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port)

### Build

```bash
# Build for production
npm run build
```

### Preview

```bash
# Preview the production build
npm run preview
```

### Linting

```bash
# Run ESLint to check code quality
npm run lint
```

## 📊 Features

- ✅ **Product CRUD Operations**: Create, read, update, and delete products
- ✅ **Search Functionality**: Search products in real-time
- ✅ **Pagination**: Navigate through product pages
- ✅ **Theme Switching**: Dark and light mode support
- ✅ **Error Handling**: User-friendly error messages
- ✅ **Loading States**: Visual feedback during API calls
- ✅ **Responsive Design**: Works on all device sizes
- ✅ **Local Storage**: Persistent data management
- ✅ **Task Management**: Manage tasks alongside products

## 🔄 Data Flow

1. User interacts with ProductList component
2. ProductList manages state for products, search, pagination
3. User actions trigger API calls through `api.js` functions
4. Results update component state
5. Components re-render with new data
6. Theme changes propagate through ThemeContext provider

## 📝 Configuration Files

- `vite.config.js` - Vite configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `eslint.config.js` - ESLint configuration
- `jsconfig.json` - JavaScript configuration
- `package.json` - Project dependencies and scripts

## 🤝 Contributing

When contributing to this project:
1. Follow the existing code structure
2. Use the provided UI components for consistency
3. Ensure error handling is implemented
4. Test new features thoroughly

## 📄 License

This project is part of the PLP MERN week 3 assignment.

## 👨‍💻 Development Notes

- The application uses React Hooks for state management
- Context API is used for global theme management
- Tailwind CSS is the primary styling solution
- The project follows a component-based architecture
- API integration is centralized in `lib/api.js`

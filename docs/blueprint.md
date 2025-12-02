# **App Name**: SpiceSphere

## Core Features:

- User Authentication: Register, login, and logout functionality using Firebase Authentication, with customer and seller roles managed in Firestore.
- Product Catalog: Display a list of products with filtering and search capabilities. Each product includes details such as name, description, price, unit, stock, category, and images.
- Shopping Cart: Allows customers to add products to a shopping cart (using session) and proceed to checkout.
- Order Management: Saves order details (buyerId, items, totalPrice, status, createdAt) to Firestore. Customers can view their order history.
- Seller Dashboard: Provides a dashboard for sellers to manage their products (add, edit, delete) and view incoming orders.
- Automated Price Calculation: A Cloud Function that automatically calculates the total price of an order on creation.
- AI Product Description Tool: Utilize AI to generate or improve product descriptions, to make them more informative and appealing to potential buyers.

## Style Guidelines:

- Primary color: Saffron (#F4C430) to evoke the warmth and richness of spices.
- Background color: Pale yellow (#FAF9F6), very desaturated to ensure comfortable readability and allow saffron to pop.
- Accent color: Cinnamon (#D27D2D), a warmer, spicier hue to draw attention.
- Body and headline font: 'PT Sans' for a modern yet accessible feel.
- Use clear, minimalist icons representing product categories and common actions.
- Clean and intuitive layout with a focus on product presentation. Use card-based designs for product listings.
- Subtle transitions and animations to enhance user experience (e.g., adding items to cart).
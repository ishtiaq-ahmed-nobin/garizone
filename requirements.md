# GariZone Kids — E-commerce Toy Shop Requirements

## Overview
A fully functional e-commerce toy shop built with React (frontend) + PHP (backend). Users can browse toys by category, add to cart, checkout with Bangladesh payment methods, and manage their account. Admins have full CRUD control via a separate panel.

---

## 1. Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite |
| Routing | react-router-dom |
| State | React Context |
| Styling | Tailwind CSS (npm, no CDN) |
| Icons | Google Material Icons (npm, no CDN) |
| Backend | PHP (separate directory, not inside React) |
| Database | To be decided (MySQL expected) |
| Deployment | InfinityFree |

## 2. Branding
- **Name:** GariZone Kids
- **Logo/SVGs:** All logos and icons must be inline SVGs
- **Demo Images:** Unsplash URLs (easily replaceable from backend)

## 3. Pages / Routes
| Route | Page | Menu |
|-------|------|------|
| `/` | Home | Home |
| `/shop` | Shop (all products with filters) | Shop |
| `/shop/:category` | Filtered products | — |
| `/product/:id` | Product Details | — |
| `/cart` | Cart (slide drawer from right) | Cart |
| `/checkout` | Checkout | — |
| `/about` | About Us | About |
| `/contact` | Contact | Contact |
| `/account` | User Account / Login | Account |
| `/admin` | Admin Dashboard (separate login) | — |
| `/admin/*` | Admin sub-routes (CRUD) | — |

**Navbar:** 5 menu items — Home, Shop, Cart, About, Account

## 4. Homepage Sections (12)
1. **Hero Slider** — auto-sliding banner (3+ slides)
2. **Categories** — category grid with images
3. **New Arrivals** — latest products
4. **Best Sellers** — top selling products
5. **Featured Products** — curated picks
6. **Special Offers / Deals** — discounted items
7. **Banner Grid** — mixed grid of images + category links
8. **Customer Reviews** — testimonial carousel
9. **Brands** — brand logos carousel
10. **Newsletter Signup** — email subscription
11. **Product Listing** — general product showcase
12. **Footer** — links, contact, socials

## 5. Product Catalog
- Any type of toy
- Categories with subcategories
- Filter by: category, price range, age group, brand
- Sort by: price, newest, name, rating

## 6. Cart
- Slide drawer from the right side
- Add/remove items, update quantity
- Shows subtotal, total
- Proceed to checkout

## 7. Checkout & Payment
- **Payment methods:** bKash, Nagad, Card (visa/master), Sheba, Cash on Delivery
- UI forms for each payment method
- Demo order submission to PHP backend (no real payment processing)

## 8. Authentication
### User
- Sign up / Login
- Account page (orders, details)
- Session-based (token/JWT via PHP)

### Admin
- Separate route: `/admin`
- Full CRUD: Products, Orders, Users, Categories, Reviews, Settings
- Admin & User demo credentials shown at bottom of login form

## 9. Backend (PHP)
- Separate directory from React (e.g., `../garizone-api/`)
- RESTful JSON API endpoints
- MySQL database
- Handles: products, categories, users, orders, reviews, authentication

## 10. Data Flow
- **Currently:** Mock JSON data for demo (frontend only)
- **Future:** Fetch from PHP backend
- Architecture should support seamless switch from mock to API

## 11. Design
- **Language:** English + Bengali (bilingual support)
- **Hover effects:** Smooth CSS transitions on cards, buttons, images
- **Dynamic links:** All URLs relative/dynamic for hosting compatibility
- **Responsive:** Mobile-first, fully responsive
- **Banner grid:** Mixed masonry/grid layout with category images

## 12. Admin Panel
Routes under `/admin`:
| Route | Function |
|-------|----------|
| `/admin` | Dashboard (stats) |
| `/admin/products` | Manage products (CRUD) |
| `/admin/orders` | Manage orders |
| `/admin/users` | Manage users |
| `/admin/categories` | Manage categories |
| `/admin/reviews` | Manage reviews |
| `/admin/settings` | Site settings |

## 13. Deployment Notes
- All asset paths must be relative/dynamic
- No hardcoded URLs
- Compatible with InfinityFree hosting (PHP + MySQL)

---

*Created: 2026-07-01*
*Status: Draft — waiting for user confirmation before development begins*

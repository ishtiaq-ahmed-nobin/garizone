# GariZone Kids — Full Setup Instructions

---

## 1. Project Structure

```
C:\xampp\htdocs\idb-project\
├── GariZone/                    # React Frontend (existing)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── contexts/
│   │   ├── data/                # mock JSON (used until backend is live)
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── requirements.md
│
└── garizone-api/                # PHP Backend (new)
    ├── config/
    │   └── database.php
    ├── api/
    │   ├── products.php
    │   ├── categories.php
    │   ├── orders.php
    │   ├── users.php
    │   ├── auth.php
    │   ├── reviews.php
    │   ├── brands.php
    │   └── settings.php
    ├── models/
    ├── middleware/
    │   └── auth.php
    ├── utils/
    │   └── response.php
    ├── database/
    │   ├── schema.sql           # Database schema (no IF NOT EXISTS)
    │   └── seed.sql             # Demo data
    ├── .htaccess
    └── index.php
```

---

## 2. Frontend Setup (React)

### 2.1 Install Dependencies
```bash
cd C:\xampp\htdocs\idb-project\GariZone
npm install react-router-dom tailwindcss @tailwindcss/vite @material-design-icons/svg
```

### 2.2 Tailwind CSS Configuration
- Use `@tailwindcss/vite` plugin in `vite.config.js`
- Import Tailwind in `src/index.css`

### 2.3 Vite Config
- Enable dynamic base path for InfinityFree hosting: `base: ''` or `base: './'`
- Use relative public paths so assets work on any subfolder

---

## 3. Database Schema (MySQL)

- **Engine:** InnoDB
- **Charset:** utf8mb4
- **Collation:** utf8mb4_unicode_ci
- **Database name:** `garizone_kids`
- **Do NOT use** `CREATE DATABASE IF NOT EXISTS` or `CREATE TABLE IF NOT EXISTS`

### Tables

#### admins
```sql
CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'admin') DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### users
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    address TEXT,
    city VARCHAR(100),
    zip VARCHAR(20),
    country VARCHAR(100) DEFAULT 'Bangladesh',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### categories
```sql
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    image VARCHAR(500),
    parent_id INT DEFAULT NULL,
    sort_order INT DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
);
```

#### brands
```sql
CREATE TABLE brands (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    logo VARCHAR(500),
    description TEXT,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### products
```sql
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    description TEXT,
    short_description TEXT,
    price DECIMAL(10,2) NOT NULL,
    discount_price DECIMAL(10,2) DEFAULT NULL,
    category_id INT NOT NULL,
    brand_id INT DEFAULT NULL,
    age_group VARCHAR(50) DEFAULT NULL,
    stock INT DEFAULT 0,
    sku VARCHAR(100),
    images JSON,
    featured BOOLEAN DEFAULT FALSE,
    best_seller BOOLEAN DEFAULT FALSE,
    new_arrival BOOLEAN DEFAULT FALSE,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE SET NULL
);
```

#### orders
```sql
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    total_amount DECIMAL(12,2) NOT NULL,
    shipping_address TEXT,
    shipping_city VARCHAR(100),
    shipping_zip VARCHAR(20),
    shipping_country VARCHAR(100) DEFAULT 'Bangladesh',
    payment_method ENUM('bkash', 'nagad', 'card', 'sheba', 'cash') NOT NULL,
    payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending',
    order_status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
```

#### order_items
```sql
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(200),
    price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);
```

#### reviews
```sql
CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    user_id INT DEFAULT NULL,
    user_name VARCHAR(100),
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
```

#### settings
```sql
CREATE TABLE settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 4. Demo Data (Seed)

### Demo images from Unsplash (toy-related):
```
https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500  (building blocks)
https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=500  (doll)
https://images.unsplash.com/photo-1575379579226-f667e8d0c1b3?w=500  (car toy)
https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500  (puzzle)
https://images.unsplash.com/photo-1516627145497-ae69fae8fb66?w=500  (soft toy)
https://images.unsplash.com/photo-1596460107916-430c021c7ecc?w=500  (educational)
https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500  (robot)
https://images.unsplash.com/photo-1597502181890-0fbd0b35937e?w=500  (board game)
```

### Default admin credentials:
- **Email:** admin@garizone.com
- **Password:** admin123

### Default user credentials:
- **Email:** user@garizone.com
- **Password:** user123

Credentials displayed at the bottom of both login forms for demo convenience.

### Categories (sample):
1. Educational Toys
2. Action Figures
3. Dolls & Playsets
4. Puzzles & Board Games
5. Soft Toys
6. Ride-On Toys
7. Building Blocks
8. Remote Control Toys

### Brands (sample):
1. Lego
2. Barbie
3. Hot Wheels
4. Fisher-Price
5. Hasbro
6. Mattel

---

## 5. PHP Backend Setup (garizone-api/)

### 5.1 Database Connection (`config/database.php`)
```php
<?php
$host = 'localhost';
$dbname = 'garizone_kids';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed']);
    exit;
}
?>
```

### 5.2 API Structure
- All endpoints return JSON
- Standard response format: `{ "success": true/false, "data": {...}, "message": "..." }`
- Authentication via JWT tokens
- CORS headers enabled

### 5.3 Environment Configuration
Create `config/config.php` for:
- JWT secret key
- Base URL
- Upload paths
- Pagination settings

---

## 6. Deployment (InfinityFree)

1. **Frontend:** Upload `dist/` folder after `npm run build`
2. **Backend:** Upload `garizone-api/` folder to a separate subdirectory
3. **Database:** Import `schema.sql` then `seed.sql` via phpMyAdmin
4. **Base URL:** Update API base URL in React to point to the hosted PHP backend
5. **.htaccess:** Enable URL rewriting for React SPA routing

### .htaccess for React (in public/ and dist/)
```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</IfModule>
```

---

## 7. Development Workflow

### Phase 1 — React Frontend with Mock Data
- Build all components with demo JSON in `src/data/`
- All API calls go through a service layer that can switch between mock and live
- Implement full UI, routing, cart, filters, bilingual (EN + BN)

### Phase 2 — PHP Backend
- Create database schema and seed data
- Build REST API endpoints matching the mock data structure
- Implement JWT auth for users and admins

### Phase 3 — Integration
- Swap mock data service for live API calls
- Test all CRUD operations from admin panel
- End-to-end testing

---

## 8. Bilingual Support (English + Bengali)

- Language state managed via React Context
- All static strings stored in language files: `src/locales/en.js`, `src/locales/bn.js`
- Toggle language from navbar
- Product data from backend will primarily be in English (Bengali fields optional)

---

## 9. Important Notes

- **Database:** Run `schema.sql` first (it DROPs existing tables), then `seed.sql`
- **No CDN:** All assets (Tailwind, Material Icons, fonts) must be installed via npm
- **SVG only:** Logo and UI icons must be inline SVG components
- **Dynamic paths:** All URLs and asset paths must be relative for subfolder hosting
- **Cart:** Right-side slide drawer, not a separate page
- **Admin:** `/admin` route with separate login, dashboard with stats

---

*End of instructions — refer to requirements.md for full feature specification*

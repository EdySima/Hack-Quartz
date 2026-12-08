# Quartz

Quartz is a no-code/low-code web platform prototype built in 24 hours for the **HackItAll** hackathon, 2020 edition, by a two-person team. It allows users to create and customize websites from templates, manage product catalogs and categories, configure display currencies, and support shopping cart and purchase workflows.

> **Prototype Disclaimer:** Quartz was developed as a time-boxed hackathon prototype. Some features, validations, and workflows may be partial, experimental, or in active refinement.


## Overview

Quartz lets creators assemble a site (such as an online store) without writing full application code from scratch. Users can pick or switch templates, configure store and site settings/functions, organize products into categories, manage product listings (including pricing, stock status, active state, slugs, and images), and handle cart, checkout/buy, and currency display options.


## Key Features

* **No-Code / Low-Code Site Builder:** Create and configure sites from selectable templates and site settings/functions.
* **Template Management:** Switch between site templates (for example, `online_store`) and render template-specific layouts and forms.
* **Product & Category Management:** Create and manage product categories and product entries (`title`, `author`, `description`, `image`, `slug`, `price`, `in_stock`, `is_active`, `category`, `created_by`).
* **Cart, Buy & Currency Support:** Supports storefront cart and purchase flows along with configurable price currency display.


## Tech Stack

* **Backend:** Python, Django (views, forms/`ModelForm`, ORM models, migrations, URL routing)
* **Frontend:** React, HTML/CSS/JavaScript
* **Database:** SQLite by default for simplicity, with optional MySQL configuration available


## Project & Architecture Notes

* **Backend & Frontend Integration:** Django handles server-side views, form handling, database persistence, and template/route rendering alongside React UI components.
* **Forms & File Uploads:** Forms handling uploaded files (such as product images) expect `multipart/form-data` on the client and `request.FILES` alongside `request.POST` in Django views.
* **Database Schema & Migrations:** Model changes (such as `DecimalField` precision/scale on `Product.price` or new fields/relations) require generating and applying migrations


## Local Setup & Running

1. **Create and activate a virtual environment:**
* **Windows:**

```bash
python -m venv venv
venv\Scripts\activate
```

* **Linux/macOS:**
```bash
python -m venv venv
source venv/bin/activate
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Configure the database:**
```text
The application is configured to use SQLite3 by default for simplicity. If you prefer MySQL, uncomment and configure the MySQL database settings in settings.py (database name, credentials, and host/port), and ensure a MySQL server (such as XAMPP) is running before executing migrations or starting the application.
```

4. **Apply database migrations:**
```bash
python manage.py makemigrations
python manage.py migrate
```

5. Run the development server:
```bash
python manage.py runserver
```
**Note:** app will run on localhost (`http://127.0.0.1:8000/`)


## Hackathon Context

Built in 24 hours for HackItAll in collaboration with a teammate as a rapid no-code/low-code storefront and site-building prototype. Exact competition prompt details are no longer available as no public archive of past themes is published.


## Screenshots
![Login](./screenshots/1.login.png)
![Create Edit Site](./screenshots/2.site-menu.png)
![Add Modules In Site](./screenshots/4.add-modules-in-site.png)
![Add Product](./screenshots/3.add-product.png)
![Site Result](./screenshots/6.site-result.png)

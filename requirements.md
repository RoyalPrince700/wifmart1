stack (**Vite, JSX, Tailwind, Supabase, Mailtrap**).
I’ll structure it so it’s clear for both development and future reference.

---

# **Wifmart Requirements Documentation**

## **1. Project Overview**

Wifmart is an online marketplace platform that connects **service providers** (people with skills, services, or products) with **clients** looking to hire them.
The platform will enable service providers to create profiles, showcase their portfolio, and allow clients to easily search, view, and hire them.

---

## **2. Technology Stack**

* **Frontend**

  * **Vite** → Fast build tool for development.
  * **React (JSX)** → For building interactive UI.
  * **TailwindCSS** → For responsive, utility-first styling.
* **Backend / Database**

  * **Supabase** → For authentication, database, and file storage.
* **Email Handling**

  * **Mailtrap** → For email verification, password reset, and notification testing.

---

## **3. Key Features**

### **3.1 Authentication & User Management**

* User sign-up with:

  * Email & password
  * Email verification via **Mailtrap** in development
* User login & logout
* Password reset via email
* User profile creation & editing

---

### **3.2 Service Provider Profiles**

* Name
* Profile photo (stored in **Supabase Storage**)
* Short bio/description
* Skills & services offered
* Contact information (phone, WhatsApp, portfolio link)

---

### **3.3 Portfolio Showcase**

* Up to **5 portfolio samples** per user
* Support for image uploads (Supabase Storage)
* Optional external portfolio or social media links

---

### **3.4 Search Functionality**

* **Skill-based search**: Search providers by skill or category
* **Name-based search**: Search by specific user name
* **Filters** (future scope): Location, category, rating

---

### **3.5 Client–Service Provider Connection**

* Clients can view service provider details
* Clients can access contact info for hired service providers:

  * Phone number
  * WhatsApp link
  * Portfolio link

---

### **3.6 Email Notifications**

* Welcome email after sign-up
* Email verification
* Password reset
* (Future) Booking confirmation & updates

---

## **4. Database Structure (Supabase)**

### **4.1 Tables**

#### **users**

| Column          | Type      | Description                |
| --------------- | --------- | -------------------------- |
| id              | UUID      | Primary key                |
| name            | TEXT      | Full name                  |
| email           | TEXT      | User email                 |
| password\_hash  | TEXT      | Hashed password            |
| bio             | TEXT      | Short description          |
| phone           | TEXT      | Contact number             |
| whatsapp        | TEXT      | WhatsApp link              |
| portfolio\_link | TEXT      | Link to external portfolio |
| profile\_image  | TEXT      | URL of profile picture     |
| created\_at     | TIMESTAMP | Signup date                |

#### **services**

| Column      | Type | Description            |
| ----------- | ---- | ---------------------- |
| id          | UUID | Primary key            |
| user\_id    | UUID | Foreign key → users.id |
| skill       | TEXT | Skill name             |
| category    | TEXT | Category of service    |
| description | TEXT | Details of the service |

#### **portfolios**

| Column     | Type | Description                      |
| ---------- | ---- | -------------------------------- |
| id         | UUID | Primary key                      |
| user\_id   | UUID | Foreign key → users.id           |
| image\_url | TEXT | URL to portfolio image           |
| link       | TEXT | Optional external portfolio link |

---

## **5. Supabase Storage**

* **Buckets**

  * `profile-images` → For profile pictures
  * `portfolio-images` → For portfolio samples
* Files are stored with unique names:
  `userId_timestamp.extension`
* Public read access for portfolios, private for profile images (optional)

---

## **6. UI Pages & Components**

### **6.1 Public Pages**

1. **Home Page**

   * Search bar (by skill/name)
   * Featured service providers
2. **Service Provider List Page**

   * Search results
   * Filters (skills, categories)
3. **Service Provider Profile Page**

   * Profile info
   * Portfolio gallery
   * Contact options

### **6.2 Auth Pages**

1. Sign Up (with email verification)
2. Login
3. Forgot Password

### **6.3 Dashboard (Authenticated Users)**

* Profile settings
* Manage services
* Upload/edit portfolio samples

---

## **7. Email Integration (Mailtrap)**

* **Sign-up verification** email template
* **Password reset** email template
* **Welcome email** template
* Testing emails in development via Mailtrap SMTP

---

## **8. Development Milestones**

1. **Setup & Config**

   * Initialize Vite + React + Tailwind
   * Configure Supabase & Mailtrap
2. **Auth System**

   * Signup/Login
   * Email verification
   * Password reset
3. **Profile Management**

   * User profile creation
   * Profile image upload
4. **Service Management**

   * Add/Edit/Delete services
5. **Portfolio Upload**

   * Upload up to 5 images
   * Link to external portfolio
6. **Search Feature**

   * Skill-based & name-based search
7. **UI/UX Improvements**

   * Responsive design
   * Loading states
   * Error handling
8. **Testing & Deployment**

---

## **9. Future Enhancements**

* Review & rating system
* Location-based search
* Payment integration for bookings
* In-app messaging
* Advanced filters (experience level, pricing, etc.)


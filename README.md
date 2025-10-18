# 🛍️ Full-Stack E-Commerce Project Documentation

## 📋 Table of Contents
- [Proje Özeti / Project Overview](#project-overview)
- [Teknoloji Stack'i / Technology Stack](#technology-stack)
- [Mimari / Architecture](#architecture)
- [Kurulum / Installation](#installation)
- [Özellikler / Features](#features)


---

## 📌 Project Overview | Proje Özeti

Bu proje, modern e-ticaret uygulaması için tam yığın (full-stack) bir çözümü sunar. React tabanlı responsive frontend ve Express.js tabanlı RESTful API backend'i içerir. Kullanıcılar ürünleri görüntüleyebilir, sepete ekleyebilir, sipariş oluşturabilir ve ödeme yapabilirler.

**This project provides a complete full-stack solution for a modern e-commerce application. It includes a React-based responsive frontend and an Express.js-based RESTful API backend. Users can browse products, add items to cart, create orders, and make payments.**

### Ana Amaçlar / Main Goals:
- ✅ Ürün Yönetimi / Product Management
- ✅ Alışveriş Sepeti / Shopping Cart
- ✅ Kullanıcı Yetkilendirmesi / User Authentication
- ✅ Sipariş Yönetimi / Order Management
- ✅ Ödeme İşlemleri / Payment Processing (Iyzipay Integration)

---

## 🛠️ Technology Stack | Teknoloji Stack'i

### Frontend
| Teknoloji | Versiyon | Kullanım |
|-----------|---------|---------|
| React | 18+ | UI Framework |
| Redux Toolkit | Latest | State Management |
| Material-UI (MUI) | Latest | UI Components |
| React Router | v7 | Routing |
| Axios | Latest | HTTP Client |
| React Hook Form | Latest | Form Management |
| React Toastify | Latest | Notifications |

### Backend
| Teknoloji | Versiyon | Kullanım |
|-----------|---------|---------|
| Node.js | 14+ | Runtime |
| Express.js | 4+ | Web Framework |
| JWT (jsonwebtoken) | Latest | Authentication |
| bcryptjs | Latest | Password Hashing |
| UUID | Latest | ID Generation |
| Iyzipay | Latest | Payment Gateway |
| CORS | Latest | Cross-Origin Support |

### Database
- **JSON File (db.json)** - Development purposes
- Struktur: Products, Users, Carts, Orders

---

## 🏗️ Architecture | Mimari

### Sistem Mimarisi / System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT (React)                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Pages: Home, Products, Cart, Checkout, Orders      │  │
│  │  Components: Navbar, ProductCard, Loading, etc.     │  │
│  │  State: Redux (Cart, Account, Catalog, Counter)     │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↕
                      HTTP / REST API
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                  SERVER (Express.js)                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes: /products, /users, /carts, /orders         │  │
│  │  Data Layer: Products, Users, Carts, Orders         │  │
│  │  Middleware: Auth (JWT), CORS, Error Handling       │  │
│  │  Database: db.json (JSON File Storage)              │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Veri Akışı / Data Flow

**Ürün Satın Alma / Product Purchase Flow:**
1. Kullanıcı ürünleri görüntüler / User views products
2. Sepete ekler / Adds to cart
3. Checkout sayfasına gider / Goes to checkout
4. Teslimat ve ödeme bilgilerini doldurur / Fills delivery & payment info
5. Sipariş oluşturulur / Order is created
6. Iyzipay ödeme işlenir / Payment is processed via Iyzipay

---


# 📸 Frontend Screenshot References | Ön Uç Ekran Görüntüleri

![Store Banner](/store-app/image/Screenshot_1.jpg)

![Store Banner](/store-app/image/Screenshot_2.jpg)

![Store Banner](/store-app/image/Screenshot_3.jpg)

![Store Banner](/store-app/image/Screenshot_4.jpg)

![Store Banner](/store-app/image/Screenshot_5.jpg)

![Store Banner](/store-app/image/Screenshot_6.jpg)

![Store Banner](/store-app/image/Screenshot_7.jpg)

![Store Banner](/store-app/image/Screenshot_8.jpg)

![Store Banner](/store-app/image/Screenshot_9.jpg)

![Store Banner](/store-app/image/Screenshot_10.jpg)

![Store Banner](/store-app/image/Screenshot_11.jpg)

![Store Banner](/store-app/image/Screenshot_12.jpg)


## 🚀 Installation | Kurulum

### Backend Kurulumu / Backend Setup

```bash
# 1. store-api dizinine gidin / Navigate to store-api directory
cd store-api

# 2. Bağımlılıkları yükleyin / Install dependencies
npm install

# 3. Sunucuyu başlatın / Start the server
npm start
# Server çalışacak / Server runs on: http://localhost:5000
```

### Frontend Kurulumu / Frontend Setup

```bash
# 1. store-app dizinine gidin / Navigate to store-app directory
cd store-app

# 2. Bağımlılıkları yükleyin / Install dependencies
npm install

# 3. Uygulamayı başlatın / Start the application
npm run dev
# Uygulama açılacak / App runs on: http://localhost:3000
```

---

## ⭐ Features | Özellikler

### 1️⃣ Ürün Yönetimi / Product Management
- Tüm ürünleri listele / List all products
- Ürün detaylarını görüntüle / View product details
- Ürün resimlerini göster / Display product images
- Fiyatlandırma bilgisi / Pricing information

**Endpoint:** `GET /products`, `GET /products/:id`

### 2️⃣ Alışveriş Sepeti / Shopping Cart
- Sepete ürün ekle / Add items to cart
- Sepetten ürün çıkar / Remove items from cart
- Adet güncelle / Update quantity
- Sepet tutarını hesapla / Calculate cart total

**Endpoints:** 
- `GET /carts` - Sepeti getir
- `POST /carts` - Ürün ekle
- `DELETE /carts` - Ürün çıkar

### 3️⃣ Kullanıcı Yetkilendirmesi / User Authentication
- Kullanıcı kayıt / User registration
- Kullanıcı giriş / User login
- JWT token kullanımı / JWT token usage
- Şifre şifreleme (bcryptjs) / Password encryption

**Endpoints:**
- `POST /users/register` - Kayıt ol
- `POST /users/login` - Giriş yap
- `GET /users/getUser` - Kullanıcı bilgisi al

### 4️⃣ Sipariş Yönetimi / Order Management
- Sipariş oluştur / Create order
- Sipariş listesini görüntüle / View orders list
- Sipariş detaylarını görüntüle / View order details
- Sipariş durumunu takip et / Track order status

**Endpoints:**
- `GET /orders` - Tüm siparişleri listele
- `GET /orders/:id` - Sipariş detayı
- `POST /orders` - Sipariş oluştur

### 5️⃣ Ödeme İşlemleri / Payment Processing
- Iyzipay entegrasyonu / Iyzipay integration
- Kart bilgisi doğrulama / Card validation
- Ödeme işleme / Payment processing
- İşlem durumu takibi / Transaction tracking

### 6️⃣ Hata Yönetimi / Error Handling
- 400 Bad Request - Geçersiz istek
- 401 Unauthorized - Yetkisiz erişim
- 403 Validation Error - Doğrulama hatası
- 404 Not Found - Kaynak bulunamadı
- 500 Server Error - Sunucu hatası
```
---

## 📚 Kaynaklar / Resources

- [React Js İleri Seviye](https://www.btkakademi.gov.tr/portal/trainer/2556)
- [React Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [Material-UI](https://mui.com)
- [Express.js](https://expressjs.com)
- [JWT Documentation](https://jwt.io)
- [Iyzipay API](https://docs.iyzipay.com)


---

## 📞 İletişim / Contact

Sorularınız için lütfen iletişime geçiniz.
For questions, please contact us.

**Email:** furkankeskin1678@gmail.com
**GitHub:** https://github.com/Furkan1678/Store-App.git

---


*EĞİTİM AMAÇLI BİR PROJEDİR.*

*IT IS A PROJECT FOR EDUCATIONAL PURPOSES.*
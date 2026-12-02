# 🟨 GD Hub — Geometry Dash

Aplicación web **full stack** temática de **Geometry Dash**: información del juego, niveles y monedas, tienda de cubos coleccionables y acceso por roles (administrador y lector).

* 🌐 **Sitio publicado (Front):** https://t3-react-lake.vercel.app
* ⚙️ **API publicada (Back):** https://t3-react-txup.onrender.com
* 💻 **Repositorio:** https://github.com/bq2203/T3_REACT

> *Proyecto de fans, sin fines comerciales. Geometry Dash es marca de RobTop Games.*

---

## 📖 1. Descripción

**GD Hub** es una aplicación web que reúne en un solo lugar información sobre *Geometry Dash*: cómo fue creado, cada modo de juego (naves), los portales, orbes, pads y monedas, además de los niveles principales con su dificultad, estrellas y monedas secretas. También incluye una tienda de cubos coleccionables y un panel de administración.

El proyecto está dividido en tres capas, tal como se planteó en el diagrama de arquitectura:

| 🧱 Capa | 🛠️ Tecnología | ☁️ Despliegue |
| :--- | :--- | :--- |
| **Base de datos** | PostgreSQL | Neon |
| **Backend** | Node.js + Express | Render |
| **Frontend** | React + Material UI (Vite) | Vercel |

---

## ✨ 2. Características principales

* 🎮 **Landing page ambientada en Geometry Dash:** cubo animado, suelo de pinchos, modos de juego y vista previa de la tienda.
* 🔐 **Inicio de sesión real** contra la base de datos en Neon, con contraseñas cifradas (`bcrypt`) y sesión mediante `JWT`.
* 📝 **Formularios de registro y recuperación de contraseña** con validaciones en el cliente (simulados, sin conexión a la API).
* 👥 **Dos roles de usuario:**
  * `admin`: controla todo (panel de administración, gestión de productos y lista de usuarios).
  * `user` (lector): consulta la guía, los niveles y la tienda.
* 🛡️ **Validación de acceso:**
  * En el **front**, con `ProtectedRoute` (requiere sesión) y `RoleRoute` (requiere rol).
  * En el **back**, con los middlewares `verifyToken` y `requireRole`.
* 📊 **Dashboard** con resumen, guía del juego (creación, modos, portales, orbes y monedas), niveles y monedas, y tienda con carrito.
* 🛒 **Tienda de cubos coleccionables** con rareza, precio y carrito (cada cubo es único).
* 🛠️ **Panel de administración** para agregar o eliminar cubos y ver usuarios.
* 🎨 **Diseño con Material UI** (tema personalizado y `sx`), con estética fiel al juego.
* 📱 **PWA:** instalable gracias a `vite-plugin-pwa`.

---

## 🖼️ 3. Interfaz gráfica

> Agrega tus capturas en la carpeta `docs/` del repositorio con estos nombres para que se vean aquí.

| 🖥️ Pantalla | 📸 Captura |
| :--- | :--- |
| Landing | `Landing` |
| Inicio de sesión | `Login` |
| Registro | `Registro` |
| Recuperar contraseña | `Recuperar` |
| Dashboard (resumen) | `Dashboard` |
| Guía del juego | `Guía` |
| Niveles y monedas | `Niveles` |
| Tienda de cubos | `Tienda` |
| Panel de administración (admin) | `Admin` |

🎨 **Estilo visual:** paleta de azul oscuro con cuadrícula, verde, cian y amarillo neón; tipografía *Lilita One*; texto con contorno negro; botones con borde grueso y sombra que se hunde al pulsarlos; cubo dibujado únicamente con componentes de MUI.

---

## 🏗️ 4. Arquitectura del proyecto

### 🔄 4.1 Diagrama general

```text
┌──────────────────────────┐   HTTPS / JSON    ┌──────────────────────────┐   SQL (pg)   ┌──────────────────────┐
│  FRONTEND                │ ────────────────▶ │  BACKEND                 │ ───────────▶ │  BASE DE DATOS       │
│  React + MUI + Vite      │                   │  Node.js + Express       │              │  PostgreSQL          │
│  Vercel                  │ ◀──────────────── │  Render                  │ ◀─────────── │  Neon                │
└──────────────────────────┘   token JWT       └──────────────────────────┘              └──────────────────────┘
```

**Flujo de inicio de sesión:**
1. El usuario envía correo y contraseña desde el formulario de login.
2. El front hace `POST /api/auth/login` al backend.
3. Express busca al usuario en Neon (uniendo `users` y `roles`) y compara la contraseña con `bcrypt`.
4. Si es correcta, firma un token `JWT` con el rol y lo devuelve.
5. El front guarda la sesión y muestra u oculta secciones según el rol.

### 📂 4.2 Estructura de carpetas

```text
T3_REACT/
└── t3_react/
    ├── backend/
    │   ├── node_modules/
    │   ├── src/
    │   │   ├── config/
    │   │   │   └── db.js                   # Conexión a Neon (PostgreSQL)
    │   │   ├── controllers/
    │   │   │   └── authController.js       # Lógica de autenticación
    │   │   ├── middlewares/
    │   │   │   └── auth.js                 # verifyToken y requireRole
    │   │   ├── routes/
    │   │   │   ├── adminRoutes.js          # Rutas protegidas de administrador
    │   │   │   └── authRoutes.js           # Rutas de login y usuario actual
    │   │   ├── scripts/
    │   │   │   └── seed.js                 # Creación de tablas y usuarios iniciales
    │   │   ├── app.js                      # Configuración de Express y middlewares
    │   │   └── server.js                   # Punto de entrada del servidor
    │   ├── .env                            # Variables de entorno locales
    │   ├── .gitignore
    │   ├── package-lock.json
    │   └── package.json
    └── frontend/
        ├── node_modules/
        ├── public/
        │   ├── favicon.svg
        │   ├── icons.svg
        │   ├── material-ui192.jpg
        │   ├── material-ui512.jpg
        │   └── material-ui1200 material-ui1200.jpg
        ├── src/
        │   ├── assets/
        │   │   ├── hero.png
        │   │   ├── react.svg
        │   │   └── vite.svg
        │   ├── feature/
        │   │   ├── admin/
        │   │   │   └── AdminPage.jsx
        │   │   ├── auth/
        │   │   │   ├── AuthLayout.jsx
        │   │   │   ├── ForgotPasswordPage.jsx
        │   │   │   ├── LoginPage.jsx
        │   │   │   └── RegisterPage.jsx
        │   │   ├── dashboard/
        │   │   │   ├── DashboardHome.jsx
        │   │   │   └── DashboardLayout.jsx
        │   │   ├── info/
        │   │   │   ├── data/
        │   │   │   │   └── gameData.js
        │   │   │   ├── GameGuidePage.jsx
        │   │   │   └── LevelsPage.jsx
        │   │   ├── landing/
        │   │   │   └── LandingPage.jsx
        │   │   └── store/
        │   │       └── StorePage.jsx
        │   ├── routes/
        │   │   └── AppRoutes.jsx
        │   ├── shared/
        │   │   ├── components/
        │   │   │   ├── Button1.jsx
        │   │   │   ├── CubeIcon.jsx
        │   │   │   ├── Footer.jsx
        │   │   │   ├── GDButton.jsx
        │   │   │   ├── ProtectedRoute.jsx
        │   │   │   ├── PublicNavbar.jsx
        │   │   │   ├── RoleRoute.jsx
        │   │   │   └── SectionTitle.jsx
        │   │   ├── contexts/
        │   │   │   ├── AuthContext.jsx
        │   │   │   └── CartContext.jsx
        │   │   ├── hooks/
        │   │   │   ├── useAuth.js
        │   │   │   └── useCart.js
        │   │   └── services/
        │   │       ├── authService.js
        │   │       └── storeService.js
        │   ├── theme/
        │   │   └── gdTheme.js              # Tema personalizado de MUI
        │   ├── App.css
        │   ├── App.jsx
        │   ├── index.css
        │   └── Main.jsx
        ├── .env
        ├── .gitignore
        ├── .oxlintrc.json
        ├── index.html
        ├── package-lock.json
        ├── package.json
        ├── vercel.json
        └── vite.config.js
```

### 🗄️ 4.3 Modelo de datos (Neon / PostgreSQL)

| 📋 Tabla | 🔑 Campos |
| :--- | :--- |
| `roles` | `id` (PK), `name` (único: `admin`, `user`) |
| `users` | `id` (PK), `name`, `email` (único), `password_hash`, `role_id` (FK → `roles.id`), `created_at` |

### 🔌 4.4 Endpoints de la API

| ⚡ Método | 🛣️ Ruta | 🔒 Acceso | 📝 Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Público | Estado del servicio |
| `POST` | `/api/auth/login` | Público | Inicia sesión y devuelve el token |
| `GET` | `/api/auth/me` | Autenticado | Devuelve el usuario del token |
| `GET` | `/api/admin/users` | Solo `admin` | Lista los usuarios |

### 🧭 4.5 Rutas del frontend

| 🛤️ Ruta | 🔑 Acceso |
| :--- | :--- |
| `/`, `/login`, `/register`, `/forgot-password` | Público |
| `/dashboard`, `/dashboard/guia`, `/dashboard/niveles`, `/dashboard/tienda` | Usuario con sesión |
| `/dashboard/admin` | Solo `admin` |

### 🧰 4.6 Tecnologías

* 🎨 **Frontend:** React, Vite, Material UI (`@mui/material`, `@mui/icons-material`), React Router, `vite-plugin-pwa`.
* ⚙️ **Backend:** Node.js, Express, `pg`, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`.
* 🗄️ **Base de datos:** PostgreSQL en Neon.
* ☁️ **Despliegue:** Vercel (front), Render (back), Neon (base de datos).

---

## 🚀 5. Instalación y ejecución local

### 📋 Requisitos
* Node.js 18 o superior
* Una base de datos PostgreSQL en Neon

### ⚙️ Backend

```bash
cd t3_react/backend
npm install
cp .env.example .env     # en Windows: copiar el archivo y renombrarlo a .env
```

Completa el `.env`:

```env
DATABASE_URL=postgresql://USUARIO:CLAVE@HOST.neon.tech/neondb?sslmode=require
JWT_SECRET=una_frase_larga_y_secreta
CLIENT_URL=http://localhost:5173
PORT=3000
```

Crea las tablas y los usuarios fijos (una sola vez) y arranca el servidor:

```bash
npm run seed
npm run dev
```

### 💻 Frontend

```bash
cd t3_react/frontend
npm install
```

Crea `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

Arranca:

```bash
npm run dev
```

Abre `http://localhost:5173`.

### 🧪 Usuarios de prueba

| 🎭 Rol | 📧 Correo | 🔑 Contraseña |
| :--- | :--- | :--- |
| **Administrador** | `admin@gd.com` | `Admin123` |
| **Lector** | `user@gd.com` | `User1234` |

---

## ☁️ 6. Despliegue

| 🚀 Servicio | ⚙️ Configuración |
| :--- | :--- |
| **Neon** | Proyecto con la base `neondb`. Se copia el *connection string*. |
| **Render (Web Service)** | Root Directory `t3_react/backend` · Build `npm install` · Start `npm start` · Variables: `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL` (URL de Vercel, sin `/` final). |
| **Vercel** | Root Directory `t3_react/frontend` · Framework `Vite` · Variable: `VITE_API_URL` (URL de Render, sin `/` final). El archivo `vercel.json` redirige las rutas a `index.html`. |

---

## ⚠️ 7. Alcance y limitaciones

* Solo el inicio de sesión está conectado a la base de datos; los usuarios son fijos (`admin` y `lector`).
* El registro, la recuperación de contraseña, la tienda y el panel de productos se guardan en el navegador (`localStorage`) y no en Neon.
* Los datos de niveles, modos y portales son informativos y deben contrastarse con la wiki oficial del juego.
* En el plan gratuito de Render el servidor se duerme tras un tiempo sin uso; el primer inicio de sesión puede tardar hasta un minuto.

---

## 👨‍💻 Autor

* **Nombre:** Braian David Quintero Solarte
* **Programa de formación:** Análisis y Desarrollo de Software (ADSO)
* **Repositorio:** https://github.com/bq2203/T3_REACT

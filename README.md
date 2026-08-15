# SmartInfo - Prueba Técnica

Sistema web para la gestión de contactos, desarrollado como parte de una prueba técnica.

La aplicación permite registrar, consultar, buscar y eliminar contactos mediante una interfaz web conectada a una API REST.

---

## 📋 Funcionalidades

- Registrar nuevos contactos.
- Consultar contactos registrados.
- Buscar contactos por nombre.
- Eliminar contactos.
- Validación de datos en frontend.
- Validación de datos en backend.
- Mensajes de éxito y error.
- Confirmación antes de eliminar un contacto.
- Interfaz responsive y orientada a una buena experiencia de usuario.
- Comunicación entre frontend y backend mediante API REST.
- Persistencia de información utilizando MySQL.

---

## 🛠️ Tecnologías utilizadas

### Frontend

- React
- JavaScript (JSX)
- Vite
- CSS
- Fetch API

### Backend

- PHP 8.x
- API REST
- PDO
- MySQL

### Herramientas

- Visual Studio Code
- Git
- GitHub
- MySQL

---

## 📁 Estructura del proyecto

```text
SMARTINFO_ENTREGA/
│
├── backend/
│   ├── config/
│   │   ├── database.php
│   │   └── Env.php
│   │
│   ├── controllers/
│   │   └── ContactController.php
│   │
│   ├── models/
│   │   └── Contact.php
│   │
│   ├── public/
│   │   └── index.php
│   │
│   ├── routes/
│   │   └── api.php
│   │
│   ├── .env
│   ├── .env.example
│   └── index.php
│
├── database/
│   └── contactos.sql
│
├── frontend/
│   ├── public/
│   │   └── logo-smartinfo.png
│   │
│   ├── src/
│   │   ├── pages/
│   │   │   └── Contactos.jsx
│   │   │
│   │   ├── services/
│   │   │   └── contactoService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
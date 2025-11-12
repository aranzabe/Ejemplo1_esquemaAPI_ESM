# Uso de clase Server para estructurar la API

## 1️⃣ Introducción

En versiones anteriores de la API, inicializábamos Express de manera directa en `app.js`.

Ahora usamos una **clase `Server`** para encapsular toda la lógica de:

- Inicialización de la aplicación (`express()`)
- Middleware global
- Rutas
- Arranque del servidor

Esto nos permite un **código más limpio y modular**, parecido a patrones que usan frameworks como Laravel o NestJS.

## **2️⃣ Clase `Server` (`server.js`)**

```jsx
import express from 'express';
import cors from 'cors';
import { router as userRoutes } from '../routes/userRoutes.js';

class Server {
  constructor() {
    this.app = express();           // Inicializamos Express
    this.usuariosPath = '/api/';    // Definimos la ruta base

    //Middlewares
    this.middlewares();

    //Rutas
    this.routes();
  }

  middlewares() {
    // Permitir solicitudes desde otros dominios
    this.app.use(cors());

    // Parseo automático de JSON en el body
    this.app.use(express.json());

    // Si se quisiera usar body-parser:
    // this.app.use(body_parser.json());
    // this.app.use(body_parser.urlencoded({ extended: false }));
  }

  routes() {
    // Definimos todas las rutas de usuarios bajo /api
    this.app.use(this.usuariosPath, userRoutes);
  }

  listen() {
    // Arranque del servidor
    this.app.listen(process.env.PORT, () => {
      console.log(`Servidor escuchando en: ${process.env.PORT}`);
    });
  }
}

export { Server };
```

## **3️⃣ App principal (`app.js`)**

```jsx
import dotenv from 'dotenv';
dotenv.config();

import { Server } from './server.js';

const server = new Server();
server.listen();

// Mostramos los datos de conexión desde el .env
console.log(`Datos de conexión: ${process.env.DB_NAME} ${process.env.DB_USER} ${process.env.DB_PASSWORD}`);
```

💡 **Notas importantes:**

- `dotenv.config()` debe llamarse **antes** de usar `process.env`.
- `server.listen()` arranca la API y queda a la escucha del puerto definido en `.env`.
- La clase `Server` permite escalar tu proyecto fácilmente: si mañana quieres agregar rutas de productos, solo agregas un nuevo `router` y un path.

## **4️⃣ Diferencias respecto a la versión anterior**

| Versión anterior | Versión con clase `Server` |
| --- | --- |
| Express inicializado directamente en `app.js` | Express encapsulado en `Server` |
| Middleware global definido con `app.use(...)` directamente | Middleware definido dentro de un método `middlewares()` |
| Rutas registradas directamente | Rutas registradas dentro del método `routes()` |
| Servidor arrancado con `app.listen(...)` directamente | Servidor arrancado con método `listen()` de la clase |

✅ Ventajas:

1. Código más limpio y organizado.
2. Escalable: añadir rutas, middlewares o configuración adicional es más fácil.
3. Facilita testing: puedes instanciar `Server` sin arrancar el servidor.
4. Modular: los alumnos pueden entender la arquitectura por capas (Rutas → Controladores → Base de datos → Middleware).

---

## 5️⃣ Middleware y JSON

- `express.json()` reemplaza la necesidad de `body-parser` para JSON.
- Si necesitas parsear datos de formularios (`application/x-www-form-urlencoded`), podrías usar:

```jsx
this.app.use(express.urlencoded({ extended: false }));
```

---

## 6️⃣ Uso de CORS

- `cors()` habilita que la API sea consumida desde cualquier dominio.
- Es útil cuando el frontend está en otro puerto o dominio:

```jsx
// Por ejemplo: localhost:9000 consume API en localhost:5000
this.app.use(cors());
```

Esto lo ampliaremos en ejemplos posteriores.
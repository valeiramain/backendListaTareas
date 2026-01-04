#  Backend - CRUD de Lista de Tareas

Un servicio backend robusto para gestionar lista de tareas, construido con tecnologías modernas y escalables.

#  Tecnologías Utilizadas

- Node.js - Entorno de ejecución de JavaScript

- Express - Framework web minimalista

- MongoDB - Base de datos NoSQL

- Mongoose - ODM para MongoDB

#  Middlewares Implementados

- Morgan - Logging de peticiones HTTP

- CORS - Permite peticiones desde otros dominios

- Express.json() - Parseo de JSON en el body

- Manejo de errores - Middleware para errores personalizados

# 🗒️ Prerrequisitos

- Node.js (v14 o superior)

- MongoDB (local o Atlas)

- npm o yarn

## ⚙️ Instalación

1. Clonar el Repositorio

```
git clone https://github.com/valeiramain/backendListaTareas
cd backendListaTareas
```

2. Intalar dependencias

```
npm install
```

3. Variables de entorno necesarias


usa la estructura del archivo .env.example y reemplazalo con tus valores

```nodejs
PORT=3000
MONGODB=mongodb://localhost:21017/listaDeTareas
```

# 🚀 Ejecutar el proyectp

- Comando para probar el proyecto en producción

```
npm start
```

- Comando para probar el proyecto en desarrollo

```
npm run dev
```


# 📡 Endpoints de la API

## Tareas:
Estos son los Tareas que se pueden cargar en el proyecto

URL: /api/tareas

### Listar Tareas
Listar todos las Tareas

- URL:  http://localhost:3000/api/tareas
- method: GET

Respuestas:

    - 200: ok
    - 500: Error interno del servidor


### Crear Tarea
Podemos crear una tarea enviando una solicitud del siguiente tipo:

- URL:  http://localhost:3000/api/tareas
- method: POST
- heathers: Content-Type: application/json
- body: 
 ```json
{
    "tarea": "Realizar backend de ejercicio Nro 1 del practico"
}
 ```


Respuestas:

    - 200: OK
    - 400: Bad Request
    - 500: Error interno del servidor



### Editar Tarea
Podemos editar la inforcación de una tarea enviando una solicitud del siguiente tipo:


- URL:  ```http://localhost:3000/api/servicios/{tarea_id}```
- method: PUT
- heathers: Content-Type: application/json
- body: 
 ```json
{
    "tarea": "Realizar backend de ejercicio Nro 1 del practico"
}
 ```


Respuestas:

    - 200: oK
    - 400: Bad Request
    - 404: Servicio no encontrado
    - 500: Error interno del servidor


### Borrar Tarea
Podemos borrar una Tarea enviando ID

- URL:  ```http://localhost:3000/api/servicios/{tarea_id}```
- method: DELETE

Respuestas:

    - 200: OK
    - 400: Bad Request
    - 404: Servicio no encontrado
    - 500: Error interno del servidor


## Usuarios
## Categorias
proximamente

## 🙍‍♀️Autor

  - Valentina Iramain
  - LinkedIn: https://www.linkedin.com/in/valentina-iramain-94a208359
  - GitHub: https://github.com/valeiramain
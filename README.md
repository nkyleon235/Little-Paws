# 🐾 LittlePaws

**LittlePaws** es una aplicación web desarrollada para explorar un inventario de gatitos, consultar sus perfiles y guardar favoritos. También permite a los usuarios crear una cuenta, iniciar sesión y administrar su perfil personal.

El proyecto utiliza una arquitectura Full Stack, con React para el frontend, Node.js y Express para el backend, y PostgreSQL como sistema de gestión de bases de datos. Los servicios se ejecutan mediante Docker Compose.

---

## 1. Tecnologías utilizadas

| Tecnología     | Función                                    |
| -------------- | ------------------------------------------ |
| React + Vite   | Desarrollo de la interfaz de usuario.      |
| Node.js        | Entorno de ejecución del backend.          |
| Express        | Desarrollo del servidor y API.             |
| PostgreSQL 13  | Almacenamiento de información.             |
| pgAdmin 4      | Administración visual de la base de datos. |
| Docker         | Contenerización de los servicios.          |
| Docker Compose | Administración de los contenedores.        |

---

## 2. Funcionalidades principales

La aplicación cuenta con las siguientes funcionalidades:

- **Registro e inicio de sesión:** permite crear una cuenta e ingresar a la aplicación.
- **Inventario de gatitos:** permite consultar los gatitos disponibles.
- **Búsqueda y filtros:** facilita encontrar gatitos dentro del inventario.
- **Perfil del gatito:** muestra información individual de cada gatito.
- **Favoritos:** permite guardar y eliminar gatitos de la lista de favoritos.
- **Perfil de usuario:** muestra la información del usuario y sus gatitos favoritos, incluyendo la fecha en que fueron agregados.

---

## 3. Estructura del proyecto

El proyecto está organizado en tres partes principales:

```text
LittlePaws/
│
├── BackEnd/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── services/
│   │
│   ├── package.json
│   ├── app.js
│   ├── server.js
│   ├── Dockerfile
│   └── .dockerignore
│
├── DataBase/
│   ├── init.sql
│   └── insert.sql
│
├── FrontEnd/
│   ├── cat_img/
│   ├── src/
│   │   ├── components/
│   │   ├── css/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
│
├── docker-compose.yml
├── .env
└── .gitignore
```

### Descripción de las carpetas

- **BackEnd:** contiene la lógica del servidor, controladores, rutas, servicios y configuración de la conexión a la base de datos.
- **DataBase:** contiene los scripts SQL para crear la estructura de la base de datos e insertar los datos iniciales.
- **FrontEnd:** contiene los componentes, páginas, estilos, servicios e imágenes utilizados por la interfaz.
- **docker-compose.yml:** configura y administra los servicios del proyecto.
- **.env:** almacena las variables de entorno necesarias para la configuración.

---

## 4. Requisitos previos

Antes de ejecutar el proyecto, es necesario contar con:

- [Git](https://git-scm.com/downloads).
- [Docker Desktop](https://www.docker.com/products/docker-desktop/).

No es necesario instalar PostgreSQL ni Node.js localmente para ejecutar la aplicación mediante Docker Compose.

---

## 5. Descargar el proyecto

Abrir una terminal y ejecutar:

```bash
git clone https://github.com/nkyleon235/Little-Paws.git
```

Ingresar a la carpeta del proyecto:

```bash
cd LittlePaws
```

---

## 6. Configurar las variables de entorno

En la carpeta principal del proyecto se debe crear un archivo llamado `.env`.

Este archivo contiene las credenciales y configuraciones necesarias para PostgreSQL, el backend y pgAdmin.

Agregar el siguiente contenido:

```env
# PostgreSQL
POSTGRES_DB=littlepaws_bd
POSTGRES_USER=postgres
POSTGRES_PASSWORD=tu_contraseña

# Backend
PORT=3000
DB_HOST=database
DB_PORT=5432
DB_NAME=littlepaws_bd
DB_USER=postgres
DB_PASSWORD=tu_contraseña

# pgAdmin
PGADMIN_DEFAULT_EMAIL=admin@admin.com
PGADMIN_DEFAULT_PASSWORD=tu_contraseña
```

**Importante:**

- Reemplazar los valores de contraseña por los que se deseen utilizar.
- `POSTGRES_PASSWORD` y `DB_PASSWORD` deben tener el mismo valor para mantener la conexión con la base de datos.
- El archivo `.env` contiene información sensible y no debe compartirse públicamente.

---

## 7. Arquitectura con Docker Compose

El proyecto utiliza cuatro servicios principales:

| Servicio | Función                      | Puerto |
| -------- | ---------------------------- | ------ |
| database | Base de datos PostgreSQL     | 5432   |
| backend  | Servidor y API               | 3000   |
| frontend | Aplicación web               | 5173   |
| pgadmin  | Administración de PostgreSQL | 8080   |

Docker Compose se encarga de crear los contenedores y conectarlos mediante una red interna llamada `database_network`.

Además, PostgreSQL utiliza un volumen persistente llamado `postgres_data` para conservar la información de la base de datos.

---

## 8. Ejecutar el proyecto

Una vez configurado Docker Desktop y creado el archivo `.env`, abrir una terminal en la carpeta principal de LittlePaws.

### Primera ejecución

Para construir las imágenes e iniciar todos los servicios, ejecutar:

```bash
docker compose up --build -d
```

Este comando se encarga de:

1. Construir las imágenes del frontend y backend.
2. Crear la red de Docker.
3. Iniciar PostgreSQL.
4. Esperar a que la base de datos esté disponible.
5. Iniciar el backend y frontend.
6. Iniciar pgAdmin.

### Ejecuciones posteriores

Cuando el proyecto ya se haya configurado y las imágenes estén construidas, solamente será necesario ejecutar:

```bash
docker compose up -d
```

Esto permite volver a iniciar los contenedores sin reconstruir las imágenes.

Para comprobar que los contenedores estén funcionando:

```bash
docker compose ps
```

---

## 9. Inicializar la base de datos

La estructura y los datos iniciales de LittlePaws se encuentran en la carpeta `DataBase`, mediante dos archivos SQL:

| Archivo      | Función                                 |
| ------------ | --------------------------------------- |
| `init.sql`   | Crea la estructura de la base de datos. |
| `insert.sql` | Inserta los datos iniciales.            |

**Importante:** los scripts SQL no se ejecutan automáticamente al iniciar PostgreSQL. Es necesario ejecutarlos manualmente desde pgAdmin.

### 9.1. Acceder a pgAdmin

Abrir el navegador e ingresar a:

[http://localhost:8080](http://localhost:8080)

Utilizar las credenciales configuradas en el archivo `.env`:

- **Email:** [admin@admin.com](mailto\:admin@admin.com)
- **Password:** la contraseña definida en `PGADMIN_DEFAULT_PASSWORD`.

### 9.2. Conectarse a PostgreSQL

En pgAdmin, registrar un nuevo servidor utilizando los siguientes datos:

| Campo                | Valor                            |
| -------------------- | -------------------------------- |
| Name                 | LittlePaws                       |
| Host name/address    | database                         |
| Port                 | 5432                             |
| Maintenance database | littlepaws_bd                    |
| Username             | postgres                         |
| Password             | La contraseña definida en `.env` |

### 9.3. Ejecutar los scripts SQL

Una vez establecida la conexión:

1. Abrir la base de datos `littlepaws_bd`.
2. Seleccionar la herramienta **Query Tool**.
3. Abrir el archivo `DataBase/init.sql` desde el proyecto.
4. Ejecutar el script.
5. Repetir el procedimiento con `DataBase/insert.sql`.

**Importante:** respetar el orden de ejecución. Primero se debe crear la estructura de la base de datos y después insertar los datos.

Una vez completados estos pasos, la base de datos estará preparada para utilizar LittlePaws.

---

## 10. Acceder a la aplicación

Una vez iniciados los servicios y configurada la base de datos, se puede acceder a través del navegador:

| Servicio              | Dirección                                      |
| --------------------- | ---------------------------------------------- |
| LittlePaws (Frontend) | [http://localhost:5173](http://localhost:5173) |
| Backend               | [http://localhost:3000](http://localhost:3000) |
| pgAdmin               | [http://localhost:8080](http://localhost:8080) |

---

## 11. Administrar los contenedores

Para consultar los contenedores activos:

```bash
docker compose ps
```

Para visualizar los registros de ejecución:

```bash
docker compose logs -f
```

Para detener los servicios:

```bash
docker compose down
```

**Importante:** detener los contenedores con `docker compose down` no elimina los datos almacenados en el volumen de PostgreSQL.

Si se utiliza:

```bash
docker compose down -v
```

también se eliminarán los volúmenes asociados, incluyendo los datos persistentes de la base de datos.

---

## 12. Notas importantes

- Es necesario tener Docker Desktop abierto antes de ejecutar los comandos.
- El archivo `.env` debe estar creado antes de iniciar los contenedores.
- Los scripts SQL deben ejecutarse manualmente durante la configuración inicial.
- Los servicios se comunican mediante la red interna de Docker.
- La base de datos utiliza almacenamiento persistente para conservar su información.
- No se deben subir credenciales ni contraseñas al repositorio público.

---

**LittlePaws**
Proyecto Full Stack desarrollado con React, Node.js, Express, PostgreSQL y Docker.

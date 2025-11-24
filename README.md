
# 🚀 Urbano – React · NestJS · Docker Challenge  
Proyecto de administración de usuarios, cursos y contenidos

Este proyecto forma parte de un desafío técnico que consistió en recuperar, reparar y modernizar un sistema existente construido con **React**, **NestJS** y **Docker**, corrigiendo errores críticos, mejorando la estabilidad y preparando un entorno totalmente deployable.

El objetivo principal fue lograr un **MVP funcional en el menor tiempo posible**, aplicando buenas prácticas y proponiendo mejoras razonables.

---

## 📌 1. Descripción general

El estado inicial del proyecto presentaba diversos problemas:

- Dependencias rotas e incompatibilidades con versiones modernas de Node  
- Errores en la construcción de contenedores Docker  
- Configuración incorrecta de TypeORM en Nest  
- Código del frontend con malos patrones (polling innecesario, imports desordenados)  
- Estilos inconsistentes y sin branding  
- Configuraciones faltantes o duplicadas (env, ormconfig, rutas, nginx)

Se realizó un trabajo completo de estabilización, limpieza y reimplementación de configuraciones para llegar a una versión fiable y lista para usarse.

---

## 📌 2. Trabajo realizado

### ✔ 2.1 Backend (NestJS)

- Corrección completa de la configuración de **TypeORM**  
  - `ormconfig.js` reescrito respetando variables de entorno  
  - Ajuste de `entities` apuntando a build de producción  
  - Fix para ejecutar tanto local como dentro de Docker  

- Configuración unificada de entorno (`.env`)  
  - Variables limpias y consistentes  
  - Separación clara entre runtime local y Docker

- Arreglo de dependencias  
  - Eliminación de paquetes obsoletos  
  - Ajuste de versiones para compatibilidad con Node 18  
  - Backend funcionando en `start:dev` y `start:prod`

- Base de datos PostgreSQL lista  
  - Contenedor funcional  
  - Sincronización automática  
  - Credenciales configuradas desde el compose

---

### ✔ 2.2 Frontend (React)

- **Limpieza de dependencias** y actualización de paquetes compatibles  
- Reparación de errores del build (postcss, craco, react-scripts)  
- **Optimización de React Query**  
  - Se eliminaron `refetchInterval` innecesarios  
  - Se implementó `invalidateQueries()`  
  - El frontend ahora refresca solo cuando corresponde (create/update/delete)

- Arreglo de imports, warnings y `simple-import-sort`  
- **Sidebar rediseñado**  
  - Imagen de fondo  
  - Logo personalizado  
  - Paleta de colores Urbano aplicada  
  - Alineación de iconos y textos

- Actualización del branding general  
  - Favicon  
  - Title  
  - Manifest  
  - Tipografía sugerida

- Correcciones de rutas de imágenes  
  - Todas las imágenes movidas a `/src/assets`  
  - Rutas válidas con Webpack (sin usar `/public`)

---

## ✔ 2.3 Docker

- **Reconstrucción completa del docker-compose**  
  - Contenedores de `backend`, `frontend` y `database` funcionando en red compartida.  
  - Fix en errores de build del backend por dependencias incompatibles.  
  - Fix en imágenes alpine y versiones de Node.  
  - Nginx configurado correctamente para servir el build de React y redirigir `/api` al backend.

- **Compatibilidad total**
  - La app puede ejecutarse:
    - **en Docker (completo)**  
    - **por separado (backend local + frontend local)**  
    - **mezclados** sin romper nada

---

## 📌 3. Branding aplicado

- Favicon personalizado  
- Logo incorporado en el sidebar  
- Imagen de fondo en menú lateral  
- Paleta de colores Urbano implementada  
- Fuentes sugeridas: Roboto, Nunito Sans, Helvetica

---

## 📌 4. Cómo ejecutar el proyecto

### 🔹 4.1 Ejecutar con Docker (modo recomendado)

```bash
docker compose up --build
```

Servicios incluidos:
- PostgreSQL  
- Backend NestJS (`backend:5000`)  
- Frontend React + Nginx (`localhost:3000`)  

---

### 🔹 4.2 Ejecutar localmente (sin Docker)

#### Backend
```bash
cd backend
yarn install
yarn start:dev
```

#### Frontend
```bash
cd frontend
yarn install
yarn start
```

---


## 📌 5. Conclusión

La aplicación pasó de un estado inconsistente y no ejecutable a un **MVP estable**, funcional y completamente deployable.  
Se corrigieron errores críticos, se mejoró la estructura del proyecto, se ordenaron dependencias, se optimizó el rendimiento y se incorporó branding institucional.

El resultado es un proyecto sólido, fiable y listo para evolucionar hacia producción.

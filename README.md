# 🚀 Blog Social API - Proyecto Completo

## 📋 Descripción
API REST desarrollada con Node.js, Express y MongoDB que simula un blog social estilo Facebook. Incluye funcionalidades completas de CRUD, subida de imágenes y un frontend moderno e interactivo.

## ✨ Características Principales
- ✅ **CRUD completo**: Crear, Leer, Actualizar y Borrar artículos
- ✅ **Frontend tipo Facebook**: Interfaz moderna y responsive
- ✅ **Subida de imágenes**: Soporte para PNG, JPG, JPEG, GIF
- ✅ **Validación de datos**: Título mínimo 5 caracteres, contenido requerido
- ✅ **MongoDB Atlas**: Configuración para base de datos en la nube
- ✅ **API REST completa**: Endpoints bien documentados
- ✅ **Pruebas con Postman**: Colección completa incluida

## 🛠️ Tecnologías Utilizadas
- **Backend**: Node.js + Express.js
- **Base de Datos**: MongoDB (local) / MongoDB Atlas (nube)
- **Frontend**: HTML5 + CSS3 + JavaScript vanilla
- **Validación**: Validator.js
- **Subida de archivos**: Multer
- **Variables de entorno**: dotenv

## 📦 Instalación

### Prerrequisitos
- Node.js (v14 o superior)
- MongoDB local O cuenta en MongoDB Atlas
- Postman (para pruebas)

### Pasos de instalación
```bash
# 1. Clonar o descargar el proyecto
cd "ruta/del/proyecto"

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
# Editar .env con tu string de conexión de MongoDB

# 4. Iniciar el servidor
npm start
```

## 🌐 URLs del Proyecto
- **Servidor Principal**: http://localhost:3900
- **Frontend Blog**: http://localhost:3900/index.html
- **API REST**: http://localhost:3900/api/

## � Endpoints de la API

### 🔍 Información del Servidor
```
GET /
```
Retorna información completa de todos los endpoints disponibles y ejemplos de uso.

### 📝 Gestión de Artículos

#### Crear Artículo
```
POST /api/crear
Content-Type: application/json

{
  "titulo": "Tu título aquí (mínimo 5 caracteres)",
  "contenido": "El contenido de tu artículo"
}
```

#### Listar Artículos
```
GET /api/listar
```

#### Obtener Artículo Específico
```
GET /api/articulo/:id
```

#### Actualizar Artículo
```
PUT /api/actualizar/:id
Content-Type: application/json

{
  "titulo": "Nuevo título",
  "contenido": "Nuevo contenido"
}
```

#### Borrar Artículo
```
DELETE /api/borrar/:id
```

#### Subir Imagen
```
POST /api/subir-imagen/:id
Content-Type: multipart/form-data

file0: [archivo de imagen]
```

### 🧪 Endpoints de Prueba
```
GET /api/ruta-de-prueba    # Prueba del controlador
GET /api/curso             # Información del curso
GET /probando              # Datos de prueba estáticos
```

## 🗄️ Configuración de Base de Datos

### MongoDB Local
```javascript
// .env
MONGODB_URI=mongodb://127.0.0.1:27017/mi_blog
```

### MongoDB Atlas
```javascript
// .env
MONGODB_URI=mongodb+srv://usuario:password@cluster.xxxxx.mongodb.net/mi_blog?retryWrites=true&w=majority
```

Ver `MONGODB_ATLAS_SETUP.md` para configuración detallada.

## 🎨 Frontend - Blog Social

### Características del Frontend:
- **🎨 Diseño Moderno**: Inspirado en redes sociales como Facebook
- **📱 Responsive**: Funciona en desktop, tablet y móvil
- **⚡ Interactivo**: CRUD completo desde la interfaz
- **📊 Estadísticas**: Contador de posts, palabras, posts del día
- **🖼️ Imágenes**: Preview y subida de imágenes
- **✨ Animaciones**: Transiciones suaves y efectos visuales

### Funcionalidades:
- ✅ Crear publicaciones con texto e imágenes
- ✅ Ver feed de publicaciones en tiempo real
- ✅ Editar publicaciones existentes
- ✅ Eliminar publicaciones con confirmación
- ✅ Compartir enlaces de publicaciones
- ✅ Vista de imágenes en modal
- ✅ Validación de formularios en tiempo real

## 📮 Pruebas con Postman

### Importar Colección
1. Abrir Postman
2. Import → Seleccionar `postman_collection.json`
3. Configurar variables de entorno:
   - `base_url`: http://localhost:3900
   - `api_url`: http://localhost:3900/api

### Secuencia de Pruebas Recomendada:
1. **📊 Información del Servidor** - Verificar que todo funciona
2. **✅ Crear Artículos** - Probar creación con datos válidos
3. **❌ Validaciones** - Probar con datos inválidos
4. **📋 Listar** - Verificar que aparecen en la lista
5. **🔍 Buscar por ID** - Obtener artículo específico
6. **✏️ Actualizar** - Modificar artículo existente
7. **🗑️ Borrar** - Eliminar artículo
8. **🧪 Rutas de Prueba** - Verificar endpoints adicionales

Ver `POSTMAN_TESTING_GUIDE.md` para guía detallada.

## 📁 Estructura del Proyecto

```
proyecto/
├── 📄 index.js                    # Servidor principal
├── 📄 package.json               # Dependencias y scripts
├── 📄 .env                       # Variables de entorno
├── 📄 .gitignore                 # Archivos a ignorar
├── 📁 basededatos/
│   └── 📄 conexion.js            # Configuración MongoDB
├── 📁 controladores/
│   └── 📄 articulo.js            # Lógica de negocio
├── 📁 modelos/
│   └── 📄 articulo.js            # Modelo de datos Mongoose
├── 📁 rutas/
│   └── 📄 articulo.js            # Definición de rutas Express
├── 📁 helpers/
│   └── 📄 validar.js             # Funciones de validación
├── 📁 frontend/
│   └── 📄 index.html             # Interfaz web del blog
├── 📁 imagenes/
│   └── 📁 articulos/             # Almacenamiento de imágenes
├── 📄 README.md                  # Este archivo
├── 📄 MONGODB_ATLAS_SETUP.md     # Guía MongoDB Atlas
├── 📄 POSTMAN_TESTING_GUIDE.md   # Guía de pruebas Postman
├── 📄 INSTRUCCIONES_DOCENTE.md   # Guía para demostración
└── 📄 postman_collection.json    # Colección de Postman
```

## 🚀 Inicio Rápido

### Para Desarrolladores:
```bash
# Iniciar servidor de desarrollo
npm start

# El servidor reinicia automáticamente con nodemon
# Frontend disponible en: http://localhost:3900/index.html
```

### Para Docentes/Evaluadores:
1. **Iniciar**: `npm start`
2. **Frontend**: http://localhost:3900/index.html
3. **API Info**: http://localhost:3900/
4. **Postman**: Importar `postman_collection.json`
5. **Ver**: `INSTRUCCIONES_DOCENTE.md`

## 🧪 Ejemplos de Uso

### Crear un artículo con cURL:
```bash
curl -X POST http://localhost:3900/api/crear \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Mi primer post del blog",
    "contenido": "Este es el contenido de mi primera publicación en el blog social."
  }'
```

### Respuesta esperada:
```json
{
  "status": "success",
  "articulo": {
    "_id": "66d9a1234567890abcdef123",
    "titulo": "Mi primer post del blog",
    "contenido": "Este es el contenido...",
    "fecha": "2025-09-05T15:30:00.000Z",
    "imgUrl": "default.png"
  },
  "mensaje": "Articulo creado con exito"
}
```

## 🔧 Configuración Avanzada

### Variables de Entorno (.env):
```env
# Base de datos
MONGODB_URI=mongodb://127.0.0.1:27017/mi_blog

# Servidor
PORT=3900
NODE_ENV=development

# Para producción con MongoDB Atlas:
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/mi_blog
```

### Scripts NPM:
```json
{
  "start": "nodemon index.js",    # Desarrollo con auto-restart
  "test": "echo \"No tests yet\"" # Placeholder para tests
}
```

## � Esquema de Base de Datos

### Colección: `articulos`
```javascript
{
  _id: ObjectId,                    # ID único generado por MongoDB
  titulo: String,                   # Requerido, mínimo 5 caracteres
  contenido: String,                # Requerido, no puede estar vacío
  fecha: Date,                      # Por defecto: Date.now
  imgUrl: String,                   # Por defecto: "default.png"
  __v: Number                       # Versión del documento (Mongoose)
}
```

### Índices Recomendados:
```javascript
// Para optimizar búsquedas por fecha
db.articulos.createIndex({ fecha: -1 })

// Para búsquedas por título
db.articulos.createIndex({ titulo: "text", contenido: "text" })
```

## 🔐 Seguridad y Mejores Prácticas

### Implementado:
- ✅ Validación de datos de entrada
- ✅ Sanitización de HTML en frontend
- ✅ Validación de tipos de archivo
- ✅ CORS configurado
- ✅ Manejo de errores consistente

### Recomendaciones para Producción:
- 🔒 Implementar autenticación JWT
- 🔒 Rate limiting para APIs
- 🔒 Validación más estricta de archivos
- 🔒 HTTPS obligatorio
- 🔒 Variables de entorno seguras

## 🐛 Troubleshooting

### Error de conexión a MongoDB:
```
Error: No se ha podido conectar a la base de datos
```
**Solución**: Verificar que MongoDB esté ejecutándose o que la URL de Atlas sea correcta.

### Error CORS en frontend:
```
Access to fetch at '...' has been blocked by CORS policy
```
**Solución**: Verificar que `app.use(cors())` esté configurado en `index.js`.

### Imágenes no se muestran:
```
Error 404 al cargar imagen
```
**Solución**: Verificar que la carpeta `imagenes/articulos/` existe y que `express.static` esté configurado.

### Puerto ocupado:
```
Error: listen EADDRINUSE :::3900
```
**Solución**: Cambiar puerto en `.env` o cerrar proceso que usa el puerto 3900.

## � Recursos Adicionales

### Documentación:
- [Express.js](https://expressjs.com/)
- [MongoDB](https://docs.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [Postman](https://learning.postman.com/)

### Tutoriales Relacionados:
- [Node.js REST API](https://nodejs.org/en/docs/)
- [MongoDB Atlas Setup](https://docs.atlas.mongodb.com/)
- [Frontend Responsive Design](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)

## 🎯 Próximas Características

### Planificadas:
- 🔄 Comentarios en publicaciones
- 👤 Sistema de usuarios y autenticación
- ❤️ Likes y reacciones
- 🔍 Búsqueda avanzada
- 📧 Notificaciones por email
- 🌓 Modo oscuro/claro
- 📱 PWA (Progressive Web App)

## 👨‍💻 Autor y Licencia

**Autor**: Carlos Arias  
**Institución**: Universidad Mariano Gálvez (UMG)  
**Curso**: Desarrollo Web  
**Fecha**: Septiembre 2025  
**Licencia**: MIT

---

## 🎉 ¡Proyecto Listo!

Este proyecto está **100% funcional** y listo para demostración. Incluye:

- ✅ **Backend completo** con todas las operaciones CRUD
- ✅ **Frontend moderno** tipo blog social
- ✅ **Base de datos** configurada (local y Atlas)
- ✅ **Pruebas completas** con Postman
- ✅ **Documentación detallada** para fácil comprensión
- ✅ **Código limpio** y bien estructurado

**¡Disfruta explorando y desarrollando con esta API!** 🚀

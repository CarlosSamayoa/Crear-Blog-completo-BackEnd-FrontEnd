# 🔄 RUTAS CRUD - Resumen Técnico

## 📋 Operaciones CRUD Implementadas

### **C - CREATE (Crear)**
```javascript
// Archivo: rutas/articulo.js
router.post("/crear", ArticuloControlador.crear);

// Controlador: controladores/articulo.js
const crear = async (req, res) => {
    // Validación con helpers/validar.js
    // Crear nuevo documento en MongoDB
    // Retorna el artículo creado
}
```

### **R - READ (Leer)**
```javascript
// Archivo: rutas/articulo.js
router.get("/listar", ArticuloControlador.listar);
router.get("/articulo/:id", ArticuloControlador.uno);

// Controlador: controladores/articulo.js
const listar = async (req, res) => {
    // Obtiene todos los artículos ordenados por fecha
}

const uno = (req, res) => {
    // Obtiene un artículo específico por ID
}
```

### **U - UPDATE (Actualizar)**
```javascript
// Archivo: rutas/articulo.js
router.put("/actualizar/:id", ArticuloControlador.editar);

// Controlador: controladores/articulo.js
const editar = async (req, res) => {
    // Validación con helpers/validar.js
    // Actualiza documento existente en MongoDB
    // Retorna el artículo actualizado
}
```

### **D - DELETE (Borrar)**
```javascript
// Archivo: rutas/articulo.js
router.delete("/borrar/:id", ArticuloControlador.borrar);

// Controlador: controladores/articulo.js
const borrar = async (req, res) => {
    // Elimina documento de MongoDB
    // Retorna el artículo eliminado
}
```

### **EXTRA - UPLOAD (Subir Archivo)**
```javascript
// Archivo: rutas/articulo.js
router.post("/subir-imagen/:id", subidas.single("file0"), ArticuloControlador.subir);

// Controlador: controladores/articulo.js
const subir = async (req, res) => {
    // Procesa archivo con Multer
    // Valida tipo de archivo
    // Actualiza campo imgUrl del artículo
}
```

---

## 🛠️ Rutas de Prueba Incluidas

### **Rutas de Testing del Controlador**
```javascript
// Archivo: rutas/articulo.js
router.get("/ruta-de-prueba", ArticuloControlador.prueba);
router.get("/curso", ArticuloControlador.curso);

// Controlador: controladores/articulo.js
const prueba = (req, res) => {
    return res.status(200).json({
        mensaje: "Soy una accion de prueba de mi controlador de articulos"
    });
}

const curso = (req, res) => {
    return res.status(200).send(
        `<h1>Hola mundo al Desarrollo WEB en UMG</h1>`
    );
}
```

### **Rutas Hardcodeadas en index.js**
```javascript
// Archivo: index.js
app.get("/", (req, res) => {
    // Retorna información completa de todos los endpoints
});

app.get("/probando", (req, res) => {
    // Retorna datos estáticos de prueba
});
```

---

## 📊 Tabla de Rutas Completa

| Operación | Método | Ruta | Controlador | Función | Validación |
|-----------|--------|------|-------------|---------|------------|
| **CREATE** | POST | `/api/crear` | `ArticuloControlador.crear` | Crear artículo | ✅ Sí |
| **READ** | GET | `/api/listar` | `ArticuloControlador.listar` | Listar todos | ❌ No |
| **READ** | GET | `/api/articulo/:id` | `ArticuloControlador.uno` | Obtener uno | ❌ No |
| **UPDATE** | PUT | `/api/actualizar/:id` | `ArticuloControlador.editar` | Actualizar | ✅ Sí |
| **DELETE** | DELETE | `/api/borrar/:id` | `ArticuloControlador.borrar` | Eliminar | ❌ No |
| **UPLOAD** | POST | `/api/subir-imagen/:id` | `ArticuloControlador.subir` | Subir imagen | ✅ Archivo |
| **TEST** | GET | `/api/ruta-de-prueba` | `ArticuloControlador.prueba` | Prueba general | ❌ No |
| **TEST** | GET | `/api/curso` | `ArticuloControlador.curso` | Info curso | ❌ No |
| **TEST** | GET | `/probando` | Hardcodeada | Datos estáticos | ❌ No |
| **INFO** | GET | `/` | Hardcodeada | Info endpoints | ❌ No |

---

## 🔧 Configuración de Rutas

### **Archivo: rutas/articulo.js**
```javascript
const express = require("express");
const multer = require("multer");
const router = express.Router();
const ArticuloControlador = require("../controladores/articulo");

// Configuración de Multer para subida de archivos
const almacenamiento = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null, './imagenes/articulos');
    },
    filename: function(req,file,cb) {
        cb(null, "articulo" + Date.now() + file.originalname);
    }
})

const subidas = multer({storage: almacenamiento});

// === RUTAS CRUD ===
router.post("/crear", ArticuloControlador.crear);
router.get("/listar", ArticuloControlador.listar);
router.get("/articulo/:id", ArticuloControlador.uno);
router.put("/actualizar/:id", ArticuloControlador.editar);
router.delete("/borrar/:id", ArticuloControlador.borrar);
router.post("/subir-imagen/:id", subidas.single("file0"), ArticuloControlador.subir);

// === RUTAS DE PRUEBA ===
router.get("/ruta-de-prueba", ArticuloControlador.prueba);
router.get("/curso", ArticuloControlador.curso);

module.exports = router;
```

### **Archivo: index.js - Configuración principal**
```javascript
const rutas_articulo = require("./rutas/articulo");

// Cargar las rutas del API
app.use("/api", rutas_articulo);

// Rutas hardcodeadas adicionales
app.get("/", (req, res) => { /* Info endpoints */ });
app.get("/probando", (req, res) => { /* Datos estáticos */ });
```

---

## 📝 Validaciones Implementadas

### **Archivo: helpers/validar.js**
```javascript
const validator = require("validator");

const validarArticulo = (parametros) => {
    let validar_titulo = !validator.isEmpty(parametros.titulo) &&
        validator.isLength(parametros.titulo, {min: 5, max: undefined});
    let validar_contenido = !validator.isEmpty(parametros.contenido);
    
    if (!validar_titulo || !validar_contenido){
        throw new Error("No se ha validado la información !!");
    }
}

module.exports = {
    validarArticulo
}
```

### **Uso en Controladores:**
- **CREATE**: Valida título (min 5 chars) y contenido (no vacío)
- **UPDATE**: Mismas validaciones que CREATE
- **UPLOAD**: Valida extensión de archivo (png, jpg, jpeg, gif)

---

## 🗄️ Modelo de Datos

### **Archivo: modelos/articulo.js**
```javascript
const { Schema, model } = require("mongoose");

const ArticuloSchema = Schema({
    titulo: {
        type: String,
        required: true
    },
    contenido: {
        type: String,
        required: true
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    imgUrl: {
        type: String,
        default: "default.png"
    },
})

module.exports = model("Articulo", ArticuloSchema, "articulos")
```

---

## 🚀 Cómo Probar las Rutas CRUD

### **1. Con Postman:**
- Importar `postman_collection.json`
- Ejecutar secuencialmente las 16 pruebas incluidas
- Variables automáticas para IDs

### **2. Con Frontend:**
- Ir a `http://localhost:3900/index.html`
- Interfaz visual para todas las operaciones CRUD

### **3. Con cURL:**
```bash
# CREATE
curl -X POST http://localhost:3900/api/crear \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Test Article","contenido":"Test content"}'

# READ
curl -X GET http://localhost:3900/api/listar

# UPDATE
curl -X PUT http://localhost:3900/api/actualizar/ID \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Updated","contenido":"Updated content"}'

# DELETE
curl -X DELETE http://localhost:3900/api/borrar/ID
```

---

## ✅ Verificación de Funcionalidad

### **Checklist CRUD:**
- [ ] ✅ CREATE - Crear artículos con validación
- [ ] ✅ READ - Listar todos los artículos
- [ ] ✅ READ - Obtener artículo por ID
- [ ] ✅ UPDATE - Actualizar artículos existentes
- [ ] ✅ DELETE - Eliminar artículos
- [ ] ✅ UPLOAD - Subir imágenes a artículos

### **Checklist Rutas de Prueba:**
- [ ] ✅ Ruta de prueba general del controlador
- [ ] ✅ Ruta de información del curso
- [ ] ✅ Ruta de datos estáticos
- [ ] ✅ Ruta de información de endpoints

### **Checklist Validaciones:**
- [ ] ✅ Título mínimo 5 caracteres
- [ ] ✅ Contenido no vacío
- [ ] ✅ Archivos solo imágenes válidas
- [ ] ✅ Manejo de errores apropiado

---

**🎯 Todas las rutas CRUD están implementadas y funcionando correctamente!**

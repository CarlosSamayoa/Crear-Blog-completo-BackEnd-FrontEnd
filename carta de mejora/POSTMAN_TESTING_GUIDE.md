# 📮 GUÍA COMPLETA DE POSTMAN - API Blog CRUD

## 🚀 Configuración Inicial

### 1. Importar la Colección
1. Abre Postman
2. Haz clic en "Import"
3. Selecciona el archivo `postman_collection.json`
4. La colección "🚀 Blog API - Colección Completa" aparecerá en tu sidebar

### 2. Variables de Entorno
Crea un nuevo Environment en Postman con estas variables:

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `base_url` | `http://localhost:3900` | URL base del servidor |
| `api_url` | `http://localhost:3900/api` | URL base del API |
| `article_id` | *(se llena automáticamente)* | ID del último artículo creado |

---

## 📋 OPERACIONES CRUD DISPONIBLES

### 🔤 **C - CREATE (Crear)**
- **Ruta**: `POST /api/crear`
- **Función**: Crear un nuevo artículo
- **Validaciones**: Título mínimo 5 caracteres, contenido requerido

### 📖 **R - READ (Leer)**
- **Ruta 1**: `GET /api/listar` - Listar todos los artículos
- **Ruta 2**: `GET /api/articulo/:id` - Obtener un artículo específico
- **Ordenamiento**: Por fecha descendente (más recientes primero)

### ✏️ **U - UPDATE (Actualizar)**
- **Ruta**: `PUT /api/actualizar/:id`
- **Función**: Actualizar un artículo existente
- **Validaciones**: Mismas que en crear

### 🗑️ **D - DELETE (Borrar)**
- **Ruta**: `DELETE /api/borrar/:id`
- **Función**: Eliminar un artículo permanentemente

### 📸 **EXTRA - Upload (Subir Imagen)**
- **Ruta**: `POST /api/subir-imagen/:id`
- **Función**: Subir imagen para un artículo
- **Formatos**: PNG, JPG, JPEG, GIF

---

## 📋 RUTAS DE PRUEBA INCLUIDAS

### 🧪 **Rutas de Testing del Controlador**
| Método | Ruta | Descripción | Controlador |
|--------|------|-------------|-------------|
| GET | `/api/ruta-de-prueba` | Prueba general del controlador | `ArticuloControlador.prueba` |
| GET | `/api/curso` | Información del curso UMG | `ArticuloControlador.curso` |
| GET | `/probando` | Datos estáticos de prueba | Ruta hardcodeada |

### 📊 **Ruta de Información del Servidor**
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Información completa de todos los endpoints |

---

## 🔄 PRUEBAS PASO A PASO - FLUJO CRUD COMPLETO

### 🔍 **PASO 0: Verificar que el servidor funciona**

**Request:**
```
GET http://localhost:3900/
```

**Respuesta esperada:**
```json
{
  "mensaje": "🚀 API REST Blog - Servidor funcionando correctamente",
  "endpoints": {
    "prueba": {
      "GET /probando": "Endpoint de prueba con datos estáticos",
      "GET /api/ruta-de-prueba": "Prueba del controlador de artículos",
      "GET /api/curso": "Información del curso"
    },
    "articulos": {
      "POST /api/crear": {...},
      "GET /api/listar": "Listar todos los artículos",
      "GET /api/articulo/:id": "Obtener un artículo específico",
      "PUT /api/actualizar/:id": {...},
      "DELETE /api/borrar/:id": "Eliminar un artículo",
      "POST /api/subir-imagen/:id": {...}
    }
  }
}
```

---

### ✅ **PASO 1: CREATE - Crear Artículo**

**Request:**
```
POST {{api_url}}/crear
Content-Type: application/json

{
  "titulo": "🎉 Mi primer artículo desde Postman",
  "contenido": "Este es el contenido de mi primer artículo. Estoy probando la funcionalidad de CREATE del CRUD. El artículo debe tener un título de al menos 5 caracteres y contenido no vacío."
}
```

**Respuesta esperada (200):**
```json
{
  "status": "success",
  "articulo": {
    "_id": "66d9a1234567890abcdef123",
    "titulo": "🎉 Mi primer artículo desde Postman",
    "contenido": "Este es el contenido...",
    "fecha": "2025-09-05T15:30:00.000Z",
    "imgUrl": "default.png"
  },
  "mensaje": "Articulo creado con exito"
}
```

**✅ Verificaciones:**
- Status code: 200
- Campo `_id` generado automáticamente
- `status` = "success"
- `fecha` con timestamp actual
- `imgUrl` = "default.png"

---

### 📋 **PASO 2: READ - Listar Todos los Artículos**

**Request:**
```
GET {{api_url}}/listar
```

**Respuesta esperada (200):**
```json
{
  "status": "success",
  "parametro": null,
  "contador": 1,
  "consulta": [
    {
      "_id": "66d9a1234567890abcdef123",
      "titulo": "🎉 Mi primer artículo desde Postman",
      "contenido": "Este es el contenido...",
      "fecha": "2025-09-05T15:30:00.000Z",
      "imgUrl": "default.png"
    }
  ]
}
```

**✅ Verificaciones:**
- Status code: 200
- Array `consulta` con artículos
- `contador` indica número total
- Artículos ordenados por fecha descendente

---

### 🔍 **PASO 3: READ - Obtener Artículo Específico por ID**

**Request:**
```
GET {{api_url}}/articulo/{{article_id}}
```

**Respuesta esperada (200):**
```json
{
  "status": "Success",
  "articulo": {
    "_id": "66d9a1234567890abcdef123",
    "titulo": "🎉 Mi primer artículo desde Postman",
    "contenido": "Este es el contenido...",
    "fecha": "2025-09-05T15:30:00.000Z",
    "imgUrl": "default.png"
  }
}
```

**✅ Verificaciones:**
- Status code: 200
- `status` = "Success"
- Retorna el artículo específico solicitado

---

### ✏️ **PASO 4: UPDATE - Actualizar Artículo**

**Request:**
```
PUT {{api_url}}/actualizar/{{article_id}}
Content-Type: application/json

{
  "titulo": "🔄 Artículo ACTUALIZADO desde Postman",
  "contenido": "Este contenido ha sido ACTUALIZADO para demostrar la funcionalidad UPDATE del CRUD. Los cambios se reflejan inmediatamente en la base de datos MongoDB."
}
```

**Respuesta esperada (200):**
```json
{
  "status": "success",
  "articulo": {
    "_id": "66d9a1234567890abcdef123",
    "titulo": "🔄 Artículo ACTUALIZADO desde Postman",
    "contenido": "Este contenido ha sido ACTUALIZADO...",
    "fecha": "2025-09-05T15:30:00.000Z",
    "imgUrl": "default.png"
  }
}
```

**✅ Verificaciones:**
- Status code: 200
- Título y contenido actualizados
- `_id` y `fecha` se mantienen iguales
- `status` = "success"

---

### 🗑️ **PASO 5: DELETE - Borrar Artículo**

**Request:**
```
DELETE {{api_url}}/borrar/{{article_id}}
```

**Respuesta esperada (200):**
```json
{
  "status": "Success",
  "articulo": {
    "_id": "66d9a1234567890abcdef123",
    "titulo": "🔄 Artículo ACTUALIZADO desde Postman",
    "contenido": "Este contenido ha sido ACTUALIZADO...",
    "fecha": "2025-09-05T15:30:00.000Z",
    "imgUrl": "default.png"
  },
  "mensaje": "Método de borrar"
}
```

**✅ Verificaciones:**
- Status code: 200
- `status` = "Success"
- Retorna el artículo que fue eliminado
- El artículo ya no aparece en GET /listar

---

### � **PASO 6: UPLOAD - Subir Imagen**

**Request:**
```
POST {{api_url}}/subir-imagen/{{article_id}}
Content-Type: multipart/form-data

Body (form-data):
Key: file0
Value: [Seleccionar archivo de imagen .png, .jpg, .jpeg, .gif]
```

**Respuesta esperada (200):**
```json
{
  "status": "success",
  "mensaje": "Imagen subida correctamente",
  "articulo": {
    "_id": "66d9a1234567890abcdef123",
    "titulo": "Mi artículo con imagen",
    "contenido": "Este artículo ahora tiene una imagen",
    "fecha": "2025-09-05T15:30:00.000Z",
    "imgUrl": "articulo1725548400000imagen.png"
  },
  "archivo": {
    "nombre_original": "imagen.png",
    "nombre_guardado": "articulo1725548400000imagen.png",
    "extension": "png",
    "ruta": "imagenes/articulos/articulo1725548400000imagen.png"
  }
}
```

---

## 🧪 **PRUEBAS DE RUTAS ADICIONALES**

### 📊 **Ruta de Prueba General**
```
GET {{api_url}}/ruta-de-prueba

Respuesta esperada (200):
{
  "mensaje": "Soy una accion de prueba de mi controlador de articulos"
}
```

### 🎓 **Ruta de Información del Curso**
```
GET {{api_url}}/curso

Respuesta esperada (200):
<h1>Hola mundo al Desarrollo WEB en UMG</h1>
```

### 🌐 **Ruta de Datos Estáticos**
```
GET {{base_url}}/probando

Respuesta esperada (200):
[
  {
    "curso": "Master en React",
    "autor": "Carlos Arias",
    "url": "www.stscloud.com.gt"
  }
]
```

---

## ❌ **PRUEBAS DE VALIDACIÓN Y ERRORES**

### **Error: Título muy corto (CREATE)**
```
POST {{api_url}}/crear
{
  "titulo": "Hi",
  "contenido": "Contenido válido"
}

Respuesta (400):
{
  "status": "error",
  "mensaje": "faltan datos por enviar"
}
```

### **Error: Contenido vacío (CREATE)**
```
POST {{api_url}}/crear
{
  "titulo": "Título válido más largo",
  "contenido": ""
}

Respuesta (400):
{
  "status": "error",
  "mensaje": "faltan datos por enviar"
}
```

### **Error: ID inválido (READ)**
```
GET {{api_url}}/articulo/123456invalid

Respuesta (400):
{
  "status": "Error",
  "mensaje": "Ha ocurrido un error al buscar el artículo"
}
```

### **Error: Datos inválidos (UPDATE)**
```
PUT {{api_url}}/actualizar/{{article_id}}
{
  "titulo": "AB",
  "contenido": ""
}

Respuesta (400):
{
  "status": "error",
  "mensaje": "faltan datos por enviar"
}
```

### **Error: Archivo inválido (UPLOAD)**
```
POST {{api_url}}/subir-imagen/{{article_id}}
file0: archivo.txt

Respuesta (400):
{
  "status": "error",
  "mensaje": "Imagen inválida. Solo se permiten archivos PNG, JPG, JPEG y GIF"
}
```

---

## 📊 **RESUMEN DE RUTAS CRUD**

| Operación | Método | Ruta | Función del Controlador | Descripción |
|-----------|--------|------|------------------------|-------------|
| **CREATE** | POST | `/api/crear` | `ArticuloControlador.crear` | Crear nuevo artículo |
| **READ** | GET | `/api/listar` | `ArticuloControlador.listar` | Listar todos los artículos |
| **READ** | GET | `/api/articulo/:id` | `ArticuloControlador.uno` | Obtener artículo por ID |
| **UPDATE** | PUT | `/api/actualizar/:id` | `ArticuloControlador.editar` | Actualizar artículo |
| **DELETE** | DELETE | `/api/borrar/:id` | `ArticuloControlador.borrar` | Eliminar artículo |
| **UPLOAD** | POST | `/api/subir-imagen/:id` | `ArticuloControlador.subir` | Subir imagen |

### **Rutas de Prueba:**
| Método | Ruta | Función | Descripción |
|--------|------|---------|-------------|
| GET | `/api/ruta-de-prueba` | `ArticuloControlador.prueba` | Prueba del controlador |
| GET | `/api/curso` | `ArticuloControlador.curso` | Info del curso |
| GET | `/probando` | Hardcodeada | Datos estáticos |
| GET | `/` | Hardcodeada | Info de todos los endpoints |

---

## 🔄 **FLUJO DE PRUEBA COMPLETO RECOMENDADO**

1. **📊 Verificar servidor** - GET /
2. **✅ Crear artículo 1** - POST /crear
3. **✅ Crear artículo 2** - POST /crear (datos diferentes)
4. **📋 Listar todos** - GET /listar
5. **🔍 Obtener específico** - GET /articulo/:id
6. **✏️ Actualizar artículo** - PUT /actualizar/:id
7. **📸 Subir imagen** - POST /subir-imagen/:id
8. **📋 Verificar cambios** - GET /listar
9. **🗑️ Borrar artículo** - DELETE /borrar/:id
10. **📋 Verificar borrado** - GET /listar
11. **🧪 Probar validaciones** - Datos inválidos
12. **🧪 Rutas de prueba** - GET /ruta-de-prueba, /curso, /probando

---

## 🎯 **SCRIPTS DE AUTOMATIZACIÓN EN POSTMAN**

### **Para todas las peticiones (Collection Script):**
```javascript
// Pre-request Script
console.log('🚀 Ejecutando:', pm.info.requestName);

// Test Script  
console.log('✅ Completado:', pm.info.requestName, '- Status:', pm.response.code);
```

### **Para "Crear Artículo" (Tests):**
```javascript
// Guardar article_id automáticamente
if (pm.response.code === 200) {
    const jsonData = pm.response.json();
    if (jsonData.status === "success" && jsonData.articulo._id) {
        pm.environment.set("article_id", jsonData.articulo._id);
        pm.globals.set("article_id", jsonData.articulo._id);
        console.log("💾 ID guardado:", jsonData.articulo._id);
    }
}

// Validar estructura de respuesta
pm.test("Artículo creado correctamente", function () {
    pm.expect(pm.response.code).to.equal(200);
    const jsonData = pm.response.json();
    pm.expect(jsonData.status).to.equal("success");
    pm.expect(jsonData.articulo).to.have.property("_id");
    pm.expect(jsonData.articulo.titulo).to.not.be.empty;
    pm.expect(jsonData.articulo.contenido).to.not.be.empty;
});
```

---

## 🔧 **CONFIGURACIÓN AVANZADA**

### **Variables útiles:**
```javascript
// Generar datos dinámicos
pm.globals.set("timestamp", new Date().toISOString());
pm.globals.set("random_title", "Artículo " + Math.floor(Math.random() * 1000));
```

### **Headers comunes:**
```
Content-Type: application/json
Accept: application/json
User-Agent: Postman-BlogAPI-CRUD-Test
```

---

¡Con esta guía tendrás **todas las operaciones CRUD** perfectamente documentadas y listas para probar! 🚀

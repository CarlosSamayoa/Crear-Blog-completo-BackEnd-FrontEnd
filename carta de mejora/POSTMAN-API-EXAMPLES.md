# 📚 API Blog - Ejemplos para Postman

## 🔗 Base URL
```
http://localhost:3901/api
```

---

## 📋 Índice de Endpoints

1. [🔍 Listar Artículos](#-listar-artículos)
2. [👁️ Ver Artículo Específico](#️-ver-artículo-específico)
3. [📝 Crear Artículo](#-crear-artículo)
4. [✏️ Actualizar Artículo](#️-actualizar-artículo)
5. [🗑️ Eliminar Artículo](#️-eliminar-artículo)
6. [🖼️ Eliminar Imagen de Artículo](#️-eliminar-imagen-de-artículo)

---

## 🔍 Listar Artículos

### **GET** `/listar`

**URL Completa:**
```
http://localhost:3901/api/listar
```

**Headers:**
- No se requieren headers especiales

**Respuesta Exitosa (200):**
```json
{
  "status": "success",
  "consulta": [
    {
      "_id": "64f123456789abcdef123456",
      "titulo": "Mi primer artículo",
      "contenido": "Este es el contenido del artículo...",
      "fecha": "2025-09-05T10:30:00.000Z",
      "imgUrl": "imagen1.jpg",
      "imagenes": [
        {
          "nombre": "imagen1.jpg",
          "_id": "64f123456789abcdef123457"
        },
        {
          "nombre": "imagen2.png",
          "_id": "64f123456789abcdef123458"
        }
      ]
    }
  ]
}
```

---

## 👁️ Ver Artículo Específico

### **GET** `/articulo/:id`

**URL Completa:**
```
http://localhost:3901/api/articulo/64f123456789abcdef123456
```

**Parámetros de Ruta:**
- `id`: ID del artículo (MongoDB ObjectId)

**Headers:**
- No se requieren headers especiales

**Respuesta Exitosa (200):**
```json
{
  "status": "success",
  "articulo": {
    "_id": "64f123456789abcdef123456",
    "titulo": "Mi primer artículo",
    "contenido": "Este es el contenido del artículo...",
    "fecha": "2025-09-05T10:30:00.000Z",
    "imgUrl": "imagen1.jpg",
    "imagenes": [
      {
        "nombre": "imagen1.jpg",
        "_id": "64f123456789abcdef123457"
      }
    ]
  }
}
```

**Respuesta Error (404):**
```json
{
  "status": "error",
  "mensaje": "No existe el artículo"
}
```

---

## 📝 Crear Artículo

### **POST** `/crear`

**URL Completa:**
```
http://localhost:3901/api/crear
```

**Headers:**
```
Content-Type: multipart/form-data
```

**Body (form-data):**
| Campo | Tipo | Valor Ejemplo | Requerido |
|-------|------|---------------|-----------|
| `titulo` | text | `"Mi nuevo artículo"` | ✅ Sí |
| `contenido` | text | `"Este es el contenido completo..."` | ✅ Sí |
| `imagenes` | file | `archivo1.jpg, archivo2.png` | ❌ No |

**Ejemplo de Body en Postman:**
```
titulo: Mi nuevo artículo con imágenes
contenido: Este es un artículo completo con múltiples imágenes. Aquí explicamos todo el contenido...
imagenes: [Seleccionar múltiples archivos: imagen1.jpg, imagen2.png, imagen3.gif]
```

**Respuesta Exitosa (200):**
```json
{
  "status": "success",
  "articulo": {
    "_id": "64f123456789abcdef123459",
    "titulo": "Mi nuevo artículo con imágenes",
    "contenido": "Este es un artículo completo...",
    "fecha": "2025-09-05T11:00:00.000Z",
    "imgUrl": "1725534000123_imagen1.jpg",
    "imagenes": [
      {
        "nombre": "1725534000123_imagen1.jpg",
        "_id": "64f123456789abcdef12345a"
      },
      {
        "nombre": "1725534000124_imagen2.png",
        "_id": "64f123456789abcdef12345b"
      }
    ]
  },
  "mensaje": "Artículo guardado correctamente"
}
```

**Respuesta Error (400):**
```json
{
  "status": "error",
  "mensaje": "Los datos del artículo son inválidos",
  "errores": [
    "El campo titulo es obligatorio",
    "El campo contenido es obligatorio"
  ]
}
```

---

## ✏️ Actualizar Artículo

### **PUT** `/editar/:id`

**URL Completa:**
```
http://localhost:3901/api/editar/64f123456789abcdef123456
```

**Parámetros de Ruta:**
- `id`: ID del artículo a actualizar

**Headers:**
```
Content-Type: multipart/form-data
```

**Body (form-data):**
| Campo | Tipo | Valor Ejemplo | Requerido |
|-------|------|---------------|-----------|
| `titulo` | text | `"Título actualizado"` | ✅ Sí |
| `contenido` | text | `"Contenido actualizado..."` | ✅ Sí |
| `imagenes` | file | `nueva_imagen.jpg` | ❌ No |

**Ejemplo de Body en Postman:**
```
titulo: Artículo actualizado con nuevas imágenes
contenido: Este contenido ha sido completamente actualizado con nueva información...
imagenes: [Seleccionar archivos: nueva_imagen1.jpg, nueva_imagen2.png]
```

**Respuesta Exitosa (200):**
```json
{
  "status": "success",
  "articulo": {
    "_id": "64f123456789abcdef123456",
    "titulo": "Artículo actualizado con nuevas imágenes",
    "contenido": "Este contenido ha sido completamente actualizado...",
    "fecha": "2025-09-05T10:30:00.000Z",
    "imgUrl": "1725534000125_nueva_imagen1.jpg",
    "imagenes": [
      {
        "nombre": "imagen1.jpg",
        "_id": "64f123456789abcdef123457"
      },
      {
        "nombre": "1725534000125_nueva_imagen1.jpg",
        "_id": "64f123456789abcdef12345c"
      },
      {
        "nombre": "1725534000126_nueva_imagen2.png",
        "_id": "64f123456789abcdef12345d"
      }
    ]
  },
  "mensaje": "Artículo actualizado correctamente"
}
```

**Respuesta Error (404):**
```json
{
  "status": "error",
  "mensaje": "No existe el artículo"
}
```

---

## 🗑️ Eliminar Artículo

### **DELETE** `/borrar/:id`

**URL Completa:**
```
http://localhost:3901/api/borrar/64f123456789abcdef123456
```

**Parámetros de Ruta:**
- `id`: ID del artículo a eliminar

**Headers:**
- No se requieren headers especiales

**Respuesta Exitosa (200):**
```json
{
  "status": "success",
  "articulo": {
    "_id": "64f123456789abcdef123456",
    "titulo": "Artículo eliminado",
    "contenido": "Contenido del artículo eliminado...",
    "fecha": "2025-09-05T10:30:00.000Z",
    "imgUrl": "imagen1.jpg",
    "imagenes": []
  },
  "mensaje": "Artículo eliminado correctamente"
}
```

**Respuesta Error (404):**
```json
{
  "status": "error",
  "mensaje": "No existe el artículo"
}
```

---

## 🖼️ Eliminar Imagen de Artículo

### **DELETE** `/eliminar-imagen/:id/:imagenNombre`

**URL Completa:**
```
http://localhost:3901/api/eliminar-imagen/64f123456789abcdef123456/imagen1.jpg
```

**Parámetros de Ruta:**
- `id`: ID del artículo
- `imagenNombre`: Nombre exacto del archivo de imagen

**Headers:**
```
Content-Type: application/json
```

**🚨 IMPORTANTE - Codificación de Caracteres:**
Si el nombre de la imagen contiene caracteres especiales, debe codificarse:

**Ejemplos de nombres con caracteres especiales:**
```
Nombre Original          → Nombre Codificado
imagen con espacios.jpg  → imagen%20con%20espacios.jpg
foto-niño.png           → foto-ni%C3%B1o.png
archivo&especial.gif    → archivo%26especial.gif
```

**URLs de ejemplo:**
```
# Imagen normal
http://localhost:3901/api/eliminar-imagen/64f123456789abcdef123456/imagen1.jpg

# Imagen con espacios
http://localhost:3901/api/eliminar-imagen/64f123456789abcdef123456/imagen%20con%20espacios.jpg

# Imagen con caracteres especiales
http://localhost:3901/api/eliminar-imagen/64f123456789abcdef123456/foto-ni%C3%B1o.png
```

**Respuesta Exitosa (200):**
```json
{
  "status": "success",
  "mensaje": "Imagen eliminada correctamente",
  "imagenEliminada": "imagen1.jpg",
  "articuloActualizado": {
    "_id": "64f123456789abcdef123456",
    "titulo": "Mi artículo",
    "contenido": "Contenido...",
    "fecha": "2025-09-05T10:30:00.000Z",
    "imgUrl": "imagen2.jpg",
    "imagenes": [
      {
        "nombre": "imagen2.jpg",
        "_id": "64f123456789abcdef123458"
      }
    ]
  }
}
```

**Respuesta Error (404):**
```json
{
  "status": "error",
  "mensaje": "No existe el artículo"
}
```

**Respuesta Error (400):**
```json
{
  "status": "error",
  "mensaje": "La imagen no existe en este artículo"
}
```

---

## 🛠️ Configuración de Postman Collection

### Variables de Entorno
Crea un entorno en Postman con estas variables:

| Variable | Valor |
|----------|-------|
| `base_url` | `http://localhost:3901/api` |
| `article_id` | `64f123456789abcdef123456` |
| `image_name` | `imagen1.jpg` |

### Uso de Variables
En las URLs de Postman, usa:
```
{{base_url}}/listar
{{base_url}}/articulo/{{article_id}}
{{base_url}}/eliminar-imagen/{{article_id}}/{{image_name}}
```

---

## 🧪 Casos de Prueba Recomendados

### 1. **Flujo Completo de Artículo**
1. `GET /listar` - Ver artículos existentes
2. `POST /crear` - Crear nuevo artículo con imágenes
3. `GET /articulo/:id` - Ver el artículo creado
4. `PUT /editar/:id` - Actualizar el artículo
5. `DELETE /eliminar-imagen/:id/:imagen` - Eliminar una imagen
6. `DELETE /borrar/:id` - Eliminar el artículo

### 2. **Pruebas de Errores**
1. `GET /articulo/invalid_id` - ID inválido
2. `POST /crear` - Sin datos requeridos
3. `PUT /editar/nonexistent_id` - Artículo inexistente
4. `DELETE /eliminar-imagen/:id/nonexistent.jpg` - Imagen inexistente

### 3. **Pruebas de Imágenes**
1. Subir múltiples imágenes (JPG, PNG, GIF)
2. Eliminar imágenes específicas
3. Actualizar artículo agregando más imágenes
4. Probar nombres de archivo con espacios y caracteres especiales

---

## 🔍 Herramientas de Debug

### Consola del Navegador
Abre las herramientas de desarrollador (F12) para ver logs detallados cuando uses la aplicación web.

### Archivo de Debug
Usa el archivo `debug-eliminacion-imagenes.html` para probar específicamente la eliminación de imágenes.

### Logs del Servidor
El servidor muestra logs detallados en la consola cuando se ejecuta con `node index.js`.

---

## 📝 Notas Adicionales

1. **Archivos Soportados**: JPG, JPEG, PNG, GIF
2. **Tamaño Máximo**: No hay límite específico definido
3. **Múltiples Imágenes**: Se pueden subir varias imágenes por artículo
4. **Imagen Principal**: La primera imagen se establece como `imgUrl`
5. **Codificación**: Usar UTF-8 para caracteres especiales
6. **CORS**: Habilitado para desarrollo local

---

## 🚀 Importar en Postman

1. Copia las URLs y configuraciones de este documento
2. Crea una nueva colección en Postman
3. Añade cada endpoint como nueva request
4. Configura las variables de entorno
5. ¡Empieza a probar!

---

**Fecha de creación:** 5 de Septiembre, 2025  
**Versión API:** 1.0  
**Puerto:** 3901  
**Base de Datos:** MongoDB Local (puerto 27017)

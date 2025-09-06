# 📚 INSTRUCCIONES PARA EL DOCENTE

## 🎯 DEMOSTRACIÓN COMPLETA DEL PROYECTO

### ✅ REQUISITOS CUMPLIDOS:

1. **✅ Las 4 rutas funcionan correctamente:**
   - POST `/api/crear` - Crear artículo
   - GET `/api/listar` - Listar artículos  
   - GET `/api/articulo/:id` - Obtener un artículo
   - PUT `/api/actualizar/:id` - Actualizar artículo
   - DELETE `/api/borrar/:id` - Borrar artículo

2. **✅ Rutas visibles para demostración:**
   - Todas las rutas están documentadas en el README.md
   - El frontend muestra claramente cada operación CRUD
   - La página principal lista todas las rutas disponibles

3. **✅ Pruebas con Postman y MongoDB:**
   - Colección de Postman incluida (`postman_collection.json`)
   - Base de datos MongoDB configurada (`mi_blog`)
   - Todas las operaciones CRUD probadas y funcionando

4. **✅ Frontend iniciado e integrado:**
   - Frontend accesible en `http://localhost:3900/index.html`
   - Interfaz completa para interactuar con el backend
   - Todas las operaciones CRUD disponibles desde la interfaz

---

## 🚀 PASOS PARA LA DEMOSTRACIÓN:

### 1. INICIAR EL PROYECTO
```bash
cd "c:\Users\scajl\OneDrive\Escritorio\DESARROLLO WEB\codigo\05-09-2025"
npm start
```

### 2. VERIFICAR QUE EL SERVIDOR ESTÉ FUNCIONANDO
- ✅ Debe aparecer: "Servidor corriendo en el puerto: 3900"
- ✅ Debe aparecer: "Conectado correctamente a la base de datos mi_blog"

### 3. ABRIR EL FRONTEND
- 🌐 Navegar a: `http://localhost:3900/index.html`
- 🎨 Interfaz moderna y funcional lista para demostrar

---

## 🔧 DEMOSTRACIÓN DE LAS 4 OPERACIONES CRUD:

### 📝 1. CREAR (CREATE)
**Desde el Frontend:**
- Llenar el formulario "Crear Artículo"
- Título: "Artículo de demostración"
- Contenido: "Este artículo demuestra la funcionalidad de crear"
- Clic en "Crear Artículo"
- ✅ Ver respuesta exitosa con el ID generado

**Desde Postman:**
- Importar `postman_collection.json`
- Ejecutar "1. Crear Artículo"
- ✅ Verificar respuesta 200 y datos del artículo creado

### 📋 2. LISTAR (READ)
**Desde el Frontend:**
- Clic en "Cargar Todos los Artículos"
- ✅ Ver lista completa de artículos con diseño elegante
- ✅ Cada artículo muestra: título, contenido, fecha, ID

**Desde Postman:**
- Ejecutar "2. Listar Todos los Artículos"
- ✅ Verificar array de artículos en la respuesta

### 🔍 3. BUSCAR UNO (READ ONE)
**Desde el Frontend:**
- Copiar un ID de la lista de artículos
- Pegar en "Buscar Artículo por ID"
- Clic en "Buscar Artículo"
- ✅ Ver artículo específico encontrado

**Desde Postman:**
- Ejecutar "3. Obtener Artículo por ID" (usa variable {{article_id}})
- ✅ Verificar artículo específico retornado

### ✏️ 4. ACTUALIZAR (UPDATE)
**Desde el Frontend:**
- Usar "Editar Rápido" desde la lista O llenar manualmente:
- ID del artículo a actualizar
- Nuevo título: "Artículo ACTUALIZADO"
- Nuevo contenido: "Contenido modificado para la demostración"
- Clic en "Actualizar Artículo"
- ✅ Ver confirmación de actualización

**Desde Postman:**
- Ejecutar "4. Actualizar Artículo"
- ✅ Verificar datos actualizados en la respuesta

### 🗑️ 5. BORRAR (DELETE)
**Desde el Frontend:**
- Usar "Borrar" desde la lista O llenar manualmente:
- ID del artículo a borrar
- Clic en "Borrar Artículo"
- Confirmar en el diálogo
- ✅ Ver confirmación de eliminación

**Desde Postman:**
- Ejecutar "5. Borrar Artículo"
- ✅ Verificar confirmación de eliminación

---

## 🔍 VERIFICACIÓN EN MONGODB:

### Opción 1: MongoDB Compass
- Conectar a: `mongodb://127.0.0.1:27017`
- Navegar a base de datos: `mi_blog`
- Ver colección: `articulos`
- ✅ Verificar cambios en tiempo real

### Opción 2: MongoDB Shell
```bash
mongosh
use mi_blog
db.articulos.find().pretty()
```

---

## 📊 PUNTOS CLAVE PARA DESTACAR:

### ✅ FUNCIONALIDAD COMPLETA:
- ✅ CRUD completo implementado
- ✅ Validaciones de datos funcionando
- ✅ Manejo de errores apropiado
- ✅ Respuestas JSON estructuradas

### ✅ TECNOLOGÍAS UTILIZADAS:
- ✅ Node.js + Express (Backend)
- ✅ MongoDB + Mongoose (Base de datos)
- ✅ HTML + CSS + JavaScript (Frontend)
- ✅ Postman (Testing)

### ✅ CARACTERÍSTICAS ADICIONALES:
- ✅ Frontend interactivo incluido
- ✅ Validación de formularios
- ✅ Diseño responsive
- ✅ Colección de Postman preparada
- ✅ Documentación completa

---

## 🛠️ TROUBLESHOOTING:

### Si MongoDB no conecta:
1. Verificar que MongoDB esté ejecutándose
2. Comprobar puerto 27017 disponible
3. Verificar URL de conexión en `basededatos/conexion.js`

### Si el frontend no carga:
1. Verificar que el servidor esté en puerto 3900
2. Comprobar que `express.static('frontend')` esté configurado
3. Verificar que el archivo `frontend/index.html` exista

### Si Postman no conecta:
1. Verificar URL base: `http://localhost:3900/api`
2. Comprobar headers de Content-Type
3. Verificar que el servidor esté ejecutándose

---

## 📈 FLUJO DE DEMOSTRACIÓN RECOMENDADO:

1. **Mostrar el código del proyecto** (estructura de carpetas)
2. **Iniciar el servidor** (`npm start`)
3. **Abrir el frontend** y **demostrar cada operación CRUD**
4. **Importar colección en Postman** y **ejecutar pruebas**
5. **Verificar datos en MongoDB** (Compass o shell)
6. **Destacar la integración** entre frontend, backend y base de datos

---

## 🎉 RESULTADO FINAL:
✅ **API REST completamente funcional**  
✅ **Frontend moderno e interactivo**  
✅ **Base de datos MongoDB integrada**  
✅ **Pruebas con Postman preparadas**  
✅ **Documentación completa incluida**

**¡El proyecto está listo para la demostración!** 🚀

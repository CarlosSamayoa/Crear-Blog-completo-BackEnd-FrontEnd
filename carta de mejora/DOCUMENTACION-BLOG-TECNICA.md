# 📚 Documentación Técnica - Sistema de Blog Social

## 📋 Índice

1. [Introducción](#-introducción)
2. [Desarrollo Técnico](#-desarrollo-técnico)
3. [Arquitectura del Sistema](#-arquitectura-del-sistema)
4. [Componentes del Proyecto](#-componentes-del-proyecto)
5. [Diagrama de Arquitectura](#-diagrama-de-arquitectura)
6. [Conclusiones](#-conclusiones)

---

## 🚀 Introducción

El **Sistema de Blog Social** es una aplicación web moderna desarrollada con Node.js y Express.js que permite a los usuarios crear, gestionar y visualizar artículos de blog de manera intuitiva. Esta plataforma combina la potencia de una API RESTful robusta con una interfaz de usuario atractiva inspirada en las redes sociales más populares. El sistema implementa funcionalidades avanzadas como la gestión de múltiples imágenes por artículo, un sistema de validación robusto y una arquitectura modular que facilita el mantenimiento y escalabilidad del proyecto. La aplicación está diseñada siguiendo las mejores prácticas de desarrollo web, incluyendo el patrón MVC (Modelo-Vista-Controlador) para una separación clara de responsabilidades. El proyecto utiliza MongoDB como base de datos NoSQL, lo que proporciona flexibilidad y rendimiento óptimo para el manejo de contenido dinámico y multimedia.

La interfaz de usuario ha sido cuidadosamente diseñada para ofrecer una experiencia similar a Facebook, con características modernas como gradientes, efectos de hover, modales interactivos y un sistema de galerías de imágenes completamente funcional. El sistema permite a los usuarios crear artículos con múltiples imágenes, editarlos posteriormente, y gestionar individualmente cada imagen subida. La aplicación implementa un sistema de validación tanto en el frontend como en el backend, asegurando la integridad de los datos y una experiencia de usuario sin errores. Además, cuenta con un sistema completo de manejo de archivos que incluye la subida, almacenamiento y eliminación de imágenes con soporte para múltiples formatos. El proyecto está estructurado de manera que cualquier desarrollador pueda comprenderlo, modificarlo y extenderlo fácilmente, siguiendo estándares de la industria y documentación detallada.

## 🔧 Desarrollo Técnico

### 🗄️ **Base de Datos - MongoDB**

La conexión a la base de datos se gestiona a través del archivo `basededatos/conexion.js`, utilizando Mongoose como ODM (Object Document Mapper). El sistema está configurado para funcionar con MongoDB local en el puerto estándar 27017.

```javascript
const mongoose = require("mongoose");

// Conexión simple para MongoDB local (sin autenticación)
const MONGO_URI = 'mongodb://localhost:27017/mi_blog';

const conexion = async() => {
    try{
        await mongoose.connect(MONGO_URI);
        console.log('✅ Conectado a MongoDB');
        console.log('🔗 Base de datos: mi_blog');
        console.log('📡 URI:', MONGO_URI);
    }catch(error){
        console.error('❌ Error al conectar a MongoDB:', error.message);
        console.log('💡 Sugerencia: Asegúrate de que MongoDB esté corriendo');
    }
}
```

**Capturas sugeridas:** 
- *Pantalla de terminal mostrando la conexión exitosa a MongoDB con los logs coloridos indicando "✅ Conectado a MongoDB"*
- *MongoDB Compass mostrando la base de datos "mi_blog" creada y conectada*
- *Consola del navegador con network tab mostrando las peticiones HTTP exitosas*

La configuración de la base de datos incluye manejo de errores robusto y logs informativos que facilitan el debugging durante el desarrollo. El sistema utiliza una URI de conexión flexible que puede adaptarse fácilmente para entornos de producción con autenticación. La función de conexión implementa async/await para manejo asíncrono y un try-catch que previene la caída de la aplicación en caso de problemas de conectividad:

```javascript
// Configuración avanzada para diferentes entornos
const MONGO_URI = process.env.NODE_ENV === 'production' 
    ? 'mongodb://admin:password@production-server:27017/mi_blog?authSource=admin'
    : 'mongodb://localhost:27017/mi_blog';

// Opciones de conexión para optimización
const connectionOptions = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    maxPoolSize: 10, // Máximo de 10 conexiones concurrentes
    serverSelectionTimeoutMS: 5000, // Timeout de 5 segundos
    socketTimeoutMS: 45000, // Timeout de socket de 45 segundos
};
```

**Captura sugerida:** *Variables de entorno configuradas en un archivo .env para diferentes entornos de desarrollo*

### 📊 **Modelo de Datos - Artículos**

El modelo de artículos está definido en `modelos/articulo.js` utilizando Mongoose Schema. Esta estructura define cómo se almacenan y organizan los datos en MongoDB.

```javascript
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
        default: "default.svg"
    },
    imagenes: [{
        nombre: String,
        ruta: String,
        fecha: {
            type: Date,
            default: Date.now
        }
    }]
})
```

**Capturas sugeridas:** 
- *Vista de MongoDB Compass mostrando la estructura de un documento de artículo con múltiples imágenes*
- *JSON Schema visualizado en el editor mostrando las validaciones del modelo*
- *Consola de MongoDB mostrando consultas agregadas para estadísticas de artículos*
- *Interface de debugging mostrando la validación de tipos de datos en tiempo real*

El esquema implementa validaciones a nivel de base de datos, campos con valores por defecto, y un array de imágenes que permite gestionar múltiples archivos multimedia por artículo. Cada imagen en el array mantiene su propia metadata incluyendo nombre, ruta y fecha de subida.

### **Validaciones Avanzadas del Modelo**

```javascript
const ArticuloSchema = Schema({
    titulo: {
        type: String,
        required: [true, 'El título es obligatorio'],
        minlength: [5, 'El título debe tener al menos 5 caracteres'],
        maxlength: [100, 'El título no puede exceder 100 caracteres'],
        trim: true,
        index: true // Índice para búsquedas rápidas
    },
    contenido: {
        type: String,
        required: [true, 'El contenido es obligatorio'],
        minlength: [10, 'El contenido debe tener al menos 10 caracteres'],
        trim: true
    },
    fecha: {
        type: Date,
        default: Date.now,
        index: true // Índice para ordenamiento por fecha
    },
    imgUrl: {
        type: String,
        default: "default.svg",
        validate: {
            validator: function(v) {
                return /\.(jpg|jpeg|png|gif|svg)$/i.test(v);
            },
            message: 'La imagen debe tener una extensión válida'
        }
    },
    imagenes: [{
        nombre: {
            type: String,
            required: true,
            validate: {
                validator: function(v) {
                    return /\.(jpg|jpeg|png|gif)$/i.test(v);
                },
                message: 'Formato de imagen no válido'
            }
        },
        ruta: {
            type: String,
            default: function() { return `./imagenes/articulos/${this.nombre}`; }
        },
        tamaño: {
            type: Number,
            min: [0, 'El tamaño no puede ser negativo']
        },
        fecha: {
            type: Date,
            default: Date.now
        }
    }],
    etiquetas: [{
        type: String,
        lowercase: true,
        trim: true
    }],
    activo: {
        type: Boolean,
        default: true
    },
    vistas: {
        type: Number,
        default: 0,
        min: 0
    }
});

// Middleware pre-save para procesamiento adicional
ArticuloSchema.pre('save', function(next) {
    // Capitalizar la primera letra del título
    this.titulo = this.titulo.charAt(0).toUpperCase() + this.titulo.slice(1);
    
    // Actualizar la imagen principal si hay imágenes
    if (this.imagenes.length > 0) {
        this.imgUrl = this.imagenes[0].nombre;
    }
    
    next();
});

// Métodos virtuales para computed properties
ArticuloSchema.virtual('fechaFormateada').get(function() {
    return this.fecha.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
});

ArticuloSchema.virtual('cantidadImagenes').get(function() {
    return this.imagenes.length;
});
```

**Captura sugerida:** *Herramientas de desarrollo mostrando los métodos virtuales y middleware del esquema en acción*

### 🛠️ **Controladores - Lógica de Negocio**

Los controladores en `controladores/articulo.js` implementan toda la lógica de negocio del sistema. Incluyen operaciones CRUD completas y gestión avanzada de archivos.

```javascript
const listar = async (req, res) => {
    try {
        let consulta = Articulo.find({}).sort({ fecha: -1 });
        let articulos = await consulta.exec();
        
        if (!articulos || articulos.length == 0) {
            return res.status(404).json({
                status: "error",
                mensaje: "No se han encontrado artículos"
            });
        }
        
        return res.status(200).json({
            status: "success",
            consulta: articulos
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al listar artículos"
        });
    }
}
```

**Capturas sugeridas:** 
- *Consola del navegador mostrando la respuesta JSON de la API al listar artículos con estructura detallada*
- *Postman mostrando los headers de respuesta y el tiempo de respuesta de cada endpoint*
- *Terminal del servidor mostrando logs de middleware en tiempo real durante las peticiones*
- *Network tab del navegador mostrando el flujo completo de una petición HTTP*
- *Debugger de VS Code pausado en un punto de interrupción dentro de un controlador*

Los controladores implementan manejo completo de errores, validaciones de datos, y operaciones asíncronas optimizadas. Incluyen funcionalidades especializadas como la eliminación individual de imágenes y la actualización de artículos con nuevas imágenes.

### **Controlador Completo con Todas las Operaciones**

```javascript
const fs = require("fs");
const path = require("path");
const Articulo = require("../modelos/articulo");
const { validarArticulo } = require("../helpers/validar");

// Listar artículos con paginación y filtros
const listar = async (req, res) => {
    try {
        const { 
            pagina = 1, 
            limite = 10, 
            ordenar = 'fecha', 
            direccion = 'desc',
            buscar = '',
            etiqueta = ''
        } = req.query;

        // Construir filtros de búsqueda
        let filtros = { activo: true };
        
        if (buscar) {
            filtros.$or = [
                { titulo: new RegExp(buscar, 'i') },
                { contenido: new RegExp(buscar, 'i') }
            ];
        }
        
        if (etiqueta) {
            filtros.etiquetas = etiqueta;
        }

        // Configurar ordenamiento
        const sortOptions = {};
        sortOptions[ordenar] = direccion === 'desc' ? -1 : 1;

        // Ejecutar consulta con paginación
        const skip = (pagina - 1) * limite;
        const articulos = await Articulo
            .find(filtros)
            .sort(sortOptions)
            .skip(skip)
            .limit(parseInt(limite))
            .populate('imagenes')
            .lean(); // Optimización para solo lectura

        // Contar total para paginación
        const total = await Articulo.countDocuments(filtros);
        const totalPaginas = Math.ceil(total / limite);

        console.log(`📄 Listando artículos: ${articulos.length}/${total}`);
        console.log(`🔍 Filtros aplicados:`, filtros);
        console.log(`📊 Página ${pagina} de ${totalPaginas}`);

        if (!articulos || articulos.length === 0) {
            return res.status(404).json({
                status: "error",
                mensaje: "No se han encontrado artículos",
                paginacion: {
                    paginaActual: parseInt(pagina),
                    totalPaginas,
                    total,
                    limite: parseInt(limite)
                }
            });
        }

        return res.status(200).json({
            status: "success",
            consulta: articulos,
            paginacion: {
                paginaActual: parseInt(pagina),
                totalPaginas,
                total,
                limite: parseInt(limite),
                hayMas: pagina < totalPaginas
            },
            filtros: {
                buscar,
                etiqueta,
                ordenar,
                direccion
            }
        });

    } catch (error) {
        console.error('❌ Error en listar:', error);
        return res.status(500).json({
            status: "error",
            mensaje: "Error interno del servidor al listar artículos",
            detalle: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

// Crear artículo con validaciones avanzadas
const crear = async (req, res) => {
    console.log('🚀 Iniciando creación de artículo');
    console.log('📝 Datos recibidos:', req.body);
    console.log('📎 Archivos recibidos:', req.files?.length || 0);

    try {
        // Obtener parámetros del formulario
        let parametros = req.body;
        
        // Validar datos usando helper
        validarArticulo(parametros);

        // Procesar etiquetas si existen
        let etiquetas = [];
        if (parametros.etiquetas) {
            etiquetas = parametros.etiquetas
                .split(',')
                .map(tag => tag.trim().toLowerCase())
                .filter(tag => tag.length > 0);
        }

        // Procesar imágenes subidas
        let imagenes = [];
        let imagenPrincipal = "default.svg";

        if (req.files && req.files.length > 0) {
            console.log(`📸 Procesando ${req.files.length} imágenes`);
            
            for (let i = 0; i < req.files.length; i++) {
                const file = req.files[i];
                
                // Validar tamaño del archivo (máximo 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    throw new Error(`La imagen ${file.originalname} excede el tamaño máximo de 5MB`);
                }

                // Obtener información del archivo
                const stats = fs.statSync(file.path);
                
                const imagenData = {
                    nombre: file.filename,
                    ruta: file.path,
                    tamaño: stats.size,
                    fecha: new Date()
                };

                imagenes.push(imagenData);
                console.log(`✅ Imagen procesada: ${file.filename} (${stats.size} bytes)`);
            }

            // Establecer la primera imagen como principal
            if (imagenes.length > 0) {
                imagenPrincipal = imagenes[0].nombre;
            }
        }

        // Crear objeto artículo
        const articuloData = {
            titulo: parametros.titulo,
            contenido: parametros.contenido,
            imgUrl: imagenPrincipal,
            imagenes: imagenes,
            etiquetas: etiquetas,
            fecha: new Date()
        };

        // Guardar en la base de datos
        const articulo = new Articulo(articuloData);
        const articuloGuardado = await articulo.save();

        console.log('✅ Artículo creado exitosamente:', articuloGuardado._id);

        return res.status(200).json({
            status: "success",
            articulo: articuloGuardado,
            mensaje: "Artículo guardado correctamente",
            estadisticas: {
                totalImagenes: imagenes.length,
                tamañoTotal: imagenes.reduce((sum, img) => sum + img.tamaño, 0),
                etiquetas: etiquetas.length
            }
        });

    } catch (error) {
        console.error('❌ Error al crear artículo:', error.message);
        
        // Limpiar archivos subidos en caso de error
        if (req.files) {
            req.files.forEach(file => {
                if (fs.existsSync(file.path)) {
                    fs.unlinkSync(file.path);
                    console.log(`🗑️ Archivo limpiado: ${file.filename}`);
                }
            });
        }

        return res.status(400).json({
            status: "error",
            mensaje: "Error al crear el artículo",
            errores: error.message.includes('validación') ? [error.message] : undefined,
            detalle: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
}

// Eliminar imagen específica con logs detallados
const eliminarImagen = async (req, res) => {
    const { id, imagenNombre } = req.params;
    
    console.log('🗑️ === INICIO ELIMINACIÓN DE IMAGEN ===');
    console.log('📄 ID del artículo:', id);
    console.log('🖼️ Nombre imagen original:', imagenNombre);
    console.log('🔧 Nombre imagen decodificado:', decodeURIComponent(imagenNombre));
    console.log('🌐 URL completa:', req.originalUrl);
    console.log('📊 Headers:', req.headers);

    try {
        // Decodificar el nombre de la imagen para manejar caracteres especiales
        const nombreDecodificado = decodeURIComponent(imagenNombre);
        console.log('✅ Imagen decodificada:', nombreDecodificado);

        // Buscar el artículo
        const articulo = await Articulo.findById(id);
        
        if (!articulo) {
            console.log('❌ Artículo no encontrado');
            return res.status(404).json({
                status: "error",
                mensaje: "No existe el artículo"
            });
        }

        console.log('📄 Artículo encontrado:', articulo.titulo);
        console.log('🖼️ Imágenes actuales:', articulo.imagenes.map(img => img.nombre));

        // Buscar la imagen en el array
        const imagenIndex = articulo.imagenes.findIndex(img => img.nombre === nombreDecodificado);
        
        if (imagenIndex === -1) {
            console.log('❌ Imagen no encontrada en el artículo');
            return res.status(400).json({
                status: "error",
                mensaje: "La imagen no existe en este artículo",
                imagenBuscada: nombreDecodificado,
                imagenesDisponibles: articulo.imagenes.map(img => img.nombre)
            });
        }

        console.log('✅ Imagen encontrada en índice:', imagenIndex);

        // Construir ruta del archivo
        const rutaArchivo = path.join(__dirname, '..', 'imagenes', 'articulos', nombreDecodificado);
        console.log('📁 Ruta del archivo:', rutaArchivo);

        // Eliminar archivo físico si existe
        if (fs.existsSync(rutaArchivo)) {
            fs.unlinkSync(rutaArchivo);
            console.log('✅ Archivo físico eliminado');
        } else {
            console.log('⚠️ Archivo físico no encontrado, continuando...');
        }

        // Remover imagen del array
        const imagenEliminada = articulo.imagenes[imagenIndex];
        articulo.imagenes.splice(imagenIndex, 1);

        // Actualizar imagen principal si era la eliminada
        if (articulo.imgUrl === nombreDecodificado) {
            articulo.imgUrl = articulo.imagenes.length > 0 ? articulo.imagenes[0].nombre : 'default.svg';
            console.log('🔄 Imagen principal actualizada a:', articulo.imgUrl);
        }

        // Guardar cambios
        const articuloActualizado = await articulo.save();
        console.log('✅ Artículo actualizado exitosamente');
        console.log('🗑️ === FIN ELIMINACIÓN DE IMAGEN ===');

        return res.status(200).json({
            status: "success",
            mensaje: "Imagen eliminada correctamente",
            imagenEliminada: nombreDecodificado,
            articuloActualizado: {
                _id: articuloActualizado._id,
                titulo: articuloActualizado.titulo,
                imgUrl: articuloActualizado.imgUrl,
                imagenes: articuloActualizado.imagenes,
                totalImagenes: articuloActualizado.imagenes.length
            }
        });

    } catch (error) {
        console.error('❌ Error en eliminarImagen:', error);
        console.log('🗑️ === ERROR EN ELIMINACIÓN ===');
        
        return res.status(500).json({
            status: "error",
            mensaje: "Error interno del servidor",
            detalle: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

module.exports = {
    listar,
    crear,
    uno,
    borrar,
    editar,
    eliminarImagen
};
```

**Captura sugerida:** *Terminal mostrando logs detallados de la eliminación de imagen con todos los pasos del proceso*

### 🗂️ **Sistema de Validación - Helpers**

El archivo `helpers/validar.js` contiene funciones de validación centralizadas que aseguran la integridad de los datos antes de su procesamiento.

```javascript
const validarArticulo = (parametros) => {
    let validar_titulo = !validator.isEmpty(parametros.titulo) &&
                         validator.isLength(parametros.titulo, { min: 5, max: 100 });
    
    let validar_contenido = !validator.isEmpty(parametros.contenido) &&
                           validator.isLength(parametros.contenido, { min: 10 });
    
    if (!validar_titulo || !validar_contenido) {
        throw new Error("No se han validado los datos");
    }
}
```

**Capturas sugeridas:** 
- *Interface del frontend mostrando mensajes de validación en tiempo real con estilos CSS*
- *Consola del navegador mostrando el objeto de validación ejecutándose paso a paso*
- *Formulario destacando campos inválidos con bordes rojos y mensajes descriptivos*
- *Comparison view mostrando antes y después de aplicar validaciones*

El sistema de validación utiliza la librería Validator.js para implementar reglas robustas de validación, incluyendo longitud de campos, presencia de datos requeridos, y formatos específicos.

### **Sistema de Validación Completo**

```javascript
const validator = require("validator");

const validarArticulo = (parametros) => {
    console.log('🔍 Iniciando validación de artículo');
    console.log('📊 Parámetros recibidos:', parametros);

    let errores = [];

    // Validar título
    if (!parametros.titulo) {
        errores.push("El campo título es obligatorio");
    } else {
        // Validar longitud del título
        if (!validator.isLength(parametros.titulo, { min: 5, max: 100 })) {
            errores.push("El título debe tener entre 5 y 100 caracteres");
        }
        
        // Validar que no sea solo espacios
        if (validator.isEmpty(parametros.titulo.trim())) {
            errores.push("El título no puede estar vacío");
        }
        
        // Validar caracteres especiales maliciosos
        if (validator.contains(parametros.titulo, '<script>')) {
            errores.push("El título contiene caracteres no permitidos");
        }
    }

    // Validar contenido
    if (!parametros.contenido) {
        errores.push("El campo contenido es obligatorio");
    } else {
        // Validar longitud mínima del contenido
        if (!validator.isLength(parametros.contenido, { min: 10 })) {
            errores.push("El contenido debe tener al menos 10 caracteres");
        }
        
        // Validar longitud máxima para evitar spam
        if (!validator.isLength(parametros.contenido, { max: 5000 })) {
            errores.push("El contenido no puede exceder 5000 caracteres");
        }
        
        // Validar que no sea solo espacios
        if (validator.isEmpty(parametros.contenido.trim())) {
            errores.push("El contenido no puede estar vacío");
        }
    }

    // Validar etiquetas si existen
    if (parametros.etiquetas) {
        const etiquetas = parametros.etiquetas.split(',');
        
        if (etiquetas.length > 10) {
            errores.push("No se pueden agregar más de 10 etiquetas");
        }
        
        etiquetas.forEach((etiqueta, index) => {
            const etiquetaLimpia = etiqueta.trim();
            
            if (etiquetaLimpia.length > 0) {
                if (!validator.isLength(etiquetaLimpia, { min: 2, max: 20 })) {
                    errores.push(`La etiqueta "${etiquetaLimpia}" debe tener entre 2 y 20 caracteres`);
                }
                
                if (!validator.isAlphanumeric(etiquetaLimpia.replace(/[áéíóúüñ]/gi, ''), 'es-ES')) {
                    errores.push(`La etiqueta "${etiquetaLimpia}" solo puede contener letras y números`);
                }
            }
        });
    }

    console.log('📋 Errores encontrados:', errores.length);
    
    if (errores.length > 0) {
        console.log('❌ Validación fallida:', errores);
        const error = new Error("Los datos del artículo son inválidos");
        error.errores = errores;
        throw error;
    }

    console.log('✅ Validación exitosa');
    return true;
}

// Validar archivos de imagen
const validarImagenes = (archivos) => {
    console.log('🖼️ Validando archivos de imagen');
    
    if (!archivos || archivos.length === 0) {
        return { valido: true, errores: [] };
    }

    let errores = [];
    const formatosPermitidos = ['jpg', 'jpeg', 'png', 'gif'];
    const tamañoMaximo = 5 * 1024 * 1024; // 5MB

    archivos.forEach((archivo, index) => {
        console.log(`📎 Validando archivo ${index + 1}: ${archivo.originalname}`);
        
        // Validar extensión
        const extension = archivo.originalname.split('.').pop().toLowerCase();
        if (!formatosPermitidos.includes(extension)) {
            errores.push(`El archivo "${archivo.originalname}" tiene un formato no válido. Formatos permitidos: ${formatosPermitidos.join(', ')}`);
        }

        // Validar tamaño
        if (archivo.size > tamañoMaximo) {
            const tamañoMB = (archivo.size / (1024 * 1024)).toFixed(2);
            errores.push(`El archivo "${archivo.originalname}" (${tamañoMB}MB) excede el tamaño máximo de 5MB`);
        }

        // Validar nombre del archivo
        if (archivo.originalname.length > 100) {
            errores.push(`El nombre del archivo "${archivo.originalname}" es demasiado largo`);
        }

        // Validar caracteres especiales en el nombre
        if (!/^[a-zA-Z0-9._\-\s()áéíóúüñÁÉÍÓÚÜÑ]+$/.test(archivo.originalname)) {
            errores.push(`El archivo "${archivo.originalname}" contiene caracteres no permitidos`);
        }
    });

    // Validar cantidad total
    if (archivos.length > 10) {
        errores.push("No se pueden subir más de 10 imágenes por artículo");
    }

    // Validar tamaño total
    const tamañoTotal = archivos.reduce((sum, archivo) => sum + archivo.size, 0);
    const tamañoTotalMaximo = 20 * 1024 * 1024; // 20MB total
    
    if (tamañoTotal > tamañoTotalMaximo) {
        const tamañoTotalMB = (tamañoTotal / (1024 * 1024)).toFixed(2);
        errores.push(`El tamaño total de las imágenes (${tamañoTotalMB}MB) excede el límite de 20MB`);
    }

    console.log(`📊 Validación de imágenes: ${errores.length === 0 ? 'EXITOSA' : 'FALLIDA'}`);
    
    return {
        valido: errores.length === 0,
        errores: errores,
        estadisticas: {
            totalArchivos: archivos.length,
            tamañoTotal: tamañoTotal,
            formatosEncontrados: [...new Set(archivos.map(a => a.originalname.split('.').pop().toLowerCase()))]
        }
    };
}

// Validación en tiempo real para frontend
const validacionTiempoReal = {
    titulo: (valor) => {
        const errores = [];
        
        if (!valor || valor.trim().length === 0) {
            errores.push("El título es obligatorio");
        } else if (valor.length < 5) {
            errores.push("El título debe tener al menos 5 caracteres");
        } else if (valor.length > 100) {
            errores.push("El título no puede exceder 100 caracteres");
        }
        
        return {
            valido: errores.length === 0,
            errores: errores,
            longitud: valor ? valor.length : 0,
            caracteresRestantes: 100 - (valor ? valor.length : 0)
        };
    },
    
    contenido: (valor) => {
        const errores = [];
        
        if (!valor || valor.trim().length === 0) {
            errores.push("El contenido es obligatorio");
        } else if (valor.length < 10) {
            errores.push("El contenido debe tener al menos 10 caracteres");
        } else if (valor.length > 5000) {
            errores.push("El contenido no puede exceder 5000 caracteres");
        }
        
        return {
            valido: errores.length === 0,
            errores: errores,
            longitud: valor ? valor.length : 0,
            caracteresRestantes: 5000 - (valor ? valor.length : 0),
            palabras: valor ? valor.trim().split(/\s+/).length : 0
        };
    }
};

module.exports = {
    validarArticulo,
    validarImagenes,
    validacionTiempoReal
};
```

**Captura sugerida:** *Consola del navegador mostrando la ejecución de validaciones en tiempo real con objetos de resultado detallados*

### 🛣️ **Rutas - API Endpoints**

Las rutas están definidas en `rutas/articulo.js` y establecen todos los endpoints de la API REST, incluyendo configuración de middleware para subida de archivos.

```javascript
const router = express.Router();
const ArticuloControlador = require("../controladores/articulo");
const multer = require("multer");

// Configuración de multer para múltiples archivos
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./imagenes/articulos/")
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "_" + file.originalname)
    }
});

// Rutas del API
router.get("/listar", ArticuloControlador.listar);
router.post("/crear", upload.array('imagenes', 10), ArticuloControlador.crear);
router.delete("/eliminar-imagen/:id/:imagenNombre", ArticuloControlador.eliminarImagen);
```

**Capturas sugeridas:** 
- *Postman mostrando la colección completa de endpoints de la API con respuestas exitosas*
- *VS Code mostrando la configuración de rutas con syntax highlighting*
- *Network tab del navegador mostrando el middleware de multer procesando archivos*
- *Terminal mostrando logs de middleware ejecutándose en secuencia*
- *Insomnia o Thunder Client mostrando pruebas automatizadas de endpoints*

El enrutador implementa middleware especializado para la gestión de archivos, configuración de almacenamiento personalizada, y endpoints específicos para operaciones CRUD y gestión de multimedia.

### **Sistema de Rutas Completo con Middleware Avanzado**

```javascript
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const ArticuloControlador = require("../controladores/articulo");

// Middleware de logging personalizado
const loggerMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.originalUrl;
    const ip = req.ip || req.connection.remoteAddress;
    
    console.log(`🌐 [${timestamp}] ${method} ${url} - IP: ${ip}`);
    
    // Log de headers importantes
    if (req.headers['content-type']) {
        console.log(`📋 Content-Type: ${req.headers['content-type']}`);
    }
    
    // Log de tamaño del body si existe
    if (req.headers['content-length']) {
        console.log(`📏 Content-Length: ${req.headers['content-length']} bytes`);
    }

    // Middleware para medir tiempo de respuesta
    const start = Date.now();
    
    res.on('finish', () => {
        const duration = Date.now() - start;
        const statusCode = res.statusCode;
        const statusEmoji = statusCode >= 200 && statusCode < 300 ? '✅' : 
                           statusCode >= 400 && statusCode < 500 ? '⚠️' : '❌';
        
        console.log(`${statusEmoji} [${timestamp}] ${method} ${url} - ${statusCode} - ${duration}ms`);
    });
    
    next();
};

// Aplicar logging a todas las rutas
router.use(loggerMiddleware);

// Configuración avanzada de Multer para múltiples archivos
const createMulterConfig = () => {
    // Crear directorio si no existe
    const uploadDir = "./imagenes/articulos/";
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
        console.log('📁 Directorio de imágenes creado:', uploadDir);
    }

    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            console.log(`📂 Guardando archivo en: ${uploadDir}`);
            cb(null, uploadDir);
        },
        filename: (req, file, cb) => {
            // Generar nombre único con timestamp
            const timestamp = Date.now();
            const extension = path.extname(file.originalname);
            const nombreSinExtension = path.basename(file.originalname, extension);
            
            // Limpiar nombre del archivo
            const nombreLimpio = nombreSinExtension
                .replace(/[^a-zA-Z0-9._\-]/g, '_')
                .substring(0, 50); // Limitar longitud
            
            const nombreFinal = `${timestamp}_${nombreLimpio}${extension}`;
            
            console.log(`📝 Renombrando: "${file.originalname}" → "${nombreFinal}"`);
            cb(null, nombreFinal);
        }
    });

    // Filtro de archivos con validación estricta
    const fileFilter = (req, file, cb) => {
        console.log(`🔍 Validando archivo: ${file.originalname}`);
        console.log(`📋 MIME Type: ${file.mimetype}`);
        console.log(`📏 Tamaño: ${file.size || 'Desconocido'} bytes`);

        const allowedMimes = [
            'image/jpeg',
            'image/jpg', 
            'image/png',
            'image/gif'
        ];

        const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif'];
        const fileExtension = path.extname(file.originalname).toLowerCase();

        if (allowedMimes.includes(file.mimetype) && allowedExtensions.includes(fileExtension)) {
            console.log('✅ Archivo válido');
            cb(null, true);
        } else {
            console.log('❌ Archivo rechazado - Formato no válido');
            cb(new Error(`Formato de archivo no válido. Permitidos: ${allowedExtensions.join(', ')}`), false);
        }
    };

    // Límites de archivos
    const limits = {
        fileSize: 5 * 1024 * 1024, // 5MB por archivo
        files: 10, // Máximo 10 archivos
        fieldSize: 1024 * 1024, // 1MB para campos de texto
        fields: 20 // Máximo 20 campos
    };

    return multer({
        storage: storage,
        fileFilter: fileFilter,
        limits: limits
    });
};

const upload = createMulterConfig();

// Middleware de manejo de errores de Multer
const handleMulterError = (error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        console.error('❌ Error de Multer:', error.message);
        
        let mensaje = 'Error al subir archivos';
        
        switch (error.code) {
            case 'LIMIT_FILE_SIZE':
                mensaje = 'El archivo excede el tamaño máximo permitido (5MB)';
                break;
            case 'LIMIT_FILE_COUNT':
                mensaje = 'Se excedió el número máximo de archivos (10)';
                break;
            case 'LIMIT_UNEXPECTED_FILE':
                mensaje = 'Campo de archivo inesperado';
                break;
            case 'LIMIT_FIELD_COUNT':
                mensaje = 'Demasiados campos en el formulario';
                break;
            case 'LIMIT_FIELD_VALUE':
                mensaje = 'Valor de campo demasiado largo';
                break;
        }

        return res.status(400).json({
            status: 'error',
            mensaje: mensaje,
            codigo: error.code,
            detalle: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }

    if (error.message.includes('Formato de archivo no válido')) {
        return res.status(400).json({
            status: 'error',
            mensaje: error.message
        });
    }

    next(error);
};

// Middleware de validación de contenido
const validarContenido = (req, res, next) => {
    console.log('🔍 Validando contenido de la petición');
    
    // Validar que existan datos en el body para operaciones POST/PUT
    if (['POST', 'PUT'].includes(req.method)) {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                status: 'error',
                mensaje: 'No se enviaron datos en la petición'
            });
        }
    }
    
    // Log de archivos si existen
    if (req.files && req.files.length > 0) {
        console.log(`📎 Archivos procesados: ${req.files.length}`);
        req.files.forEach((file, index) => {
            console.log(`  ${index + 1}. ${file.originalname} → ${file.filename} (${file.size} bytes)`);
        });
    }
    
    next();
};

// Rutas principales con middleware especializado

// Rutas de consulta (GET)
router.get("/listar", 
    ArticuloControlador.listar
);

router.get("/articulo/:id", 
    ArticuloControlador.uno
);

// Rutas de creación con upload de archivos
router.post("/crear", 
    upload.array('imagenes', 10),
    handleMulterError,
    validarContenido,
    ArticuloControlador.crear
);

// Rutas de actualización
router.put("/editar/:id", 
    upload.array('imagenes', 10),
    handleMulterError,
    validarContenido,
    ArticuloControlador.editar
);

// Rutas de eliminación
router.delete("/borrar/:id", 
    ArticuloControlador.borrar
);

// Ruta especializada para eliminar imágenes individuales
router.delete("/eliminar-imagen/:id/:imagenNombre", 
    (req, res, next) => {
        console.log(`🗑️ Petición de eliminación de imagen:`);
        console.log(`   📄 Artículo ID: ${req.params.id}`);
        console.log(`   🖼️ Imagen: ${req.params.imagenNombre}`);
        console.log(`   🔗 URL decodificada: ${decodeURIComponent(req.params.imagenNombre)}`);
        next();
    },
    ArticuloControlador.eliminarImagen
);

// Ruta de prueba para verificar funcionamiento
router.get("/test", (req, res) => {
    const testInfo = {
        status: "success",
        mensaje: "API funcionando correctamente",
        timestamp: new Date().toISOString(),
        version: "1.0.0",
        endpoints: [
            "GET /listar - Listar artículos",
            "GET /articulo/:id - Obtener artículo específico",
            "POST /crear - Crear nuevo artículo",
            "PUT /editar/:id - Actualizar artículo",
            "DELETE /borrar/:id - Eliminar artículo",
            "DELETE /eliminar-imagen/:id/:imagenNombre - Eliminar imagen"
        ],
        configuracion: {
            maxFileSize: "5MB",
            maxFiles: 10,
            allowedFormats: [".jpg", ".jpeg", ".png", ".gif"],
            uploadDirectory: "./imagenes/articulos/"
        }
    };

    console.log('🧪 Endpoint de prueba ejecutado');
    res.status(200).json(testInfo);
});

// Middleware de manejo de errores global para las rutas
router.use((error, req, res, next) => {
    console.error('❌ Error no manejado en rutas:', error);
    
    res.status(500).json({
        status: 'error',
        mensaje: 'Error interno del servidor',
        detalle: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
});

// Middleware para rutas no encontradas
router.use('*', (req, res) => {
    console.log(`⚠️ Ruta no encontrada: ${req.method} ${req.originalUrl}`);
    
    res.status(404).json({
        status: 'error',
        mensaje: 'Endpoint no encontrado',
        ruta: req.originalUrl,
        metodo: req.method,
        rutasDisponibles: [
            'GET /api/listar',
            'GET /api/articulo/:id',
            'POST /api/crear',
            'PUT /api/editar/:id',
            'DELETE /api/borrar/:id',
            'DELETE /api/eliminar-imagen/:id/:imagenNombre',
            'GET /api/test'
        ]
    });
});

module.exports = router;
```

**Captura sugerida:** *Terminal mostrando logs detallados de middleware ejecutándose en secuencia durante una petición POST con archivos*

### 🎨 **Frontend - Interfaz de Usuario**

El frontend está desarrollado en HTML5, CSS3 y JavaScript vanilla, implementando una interfaz moderna inspirada en Facebook con características avanzadas.

```javascript
// Sistema de modales para galería de imágenes
function openImageModal(imagenes, index) {
    currentImages = imagenes;
    currentImageIndex = index;
    
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    
    modalImg.src = `http://localhost:3901/imagenes/articulos/${imagenes[index].nombre}`;
    modal.style.display = 'flex';
    
    updateModalNavigation();
}
```

**Capturas sugeridas:** 
- *Interface del blog mostrando un artículo con múltiples imágenes y el modal de galería abierto*
- *DevTools mostrando el Event Listener debugger con breakpoints en funciones JavaScript*
- *CSS Grid Inspector mostrando el layout responsivo del frontend*
- *Performance tab mostrando análisis de carga de imágenes y optimizaciones*
- *Application tab mostrando Local Storage y Session Storage utilizados*
- *Elements tab mostrando la estructura DOM dinámica generada por JavaScript*

La interfaz incluye efectos de animación CSS3, sistema de modales interactivos, formularios con validación en tiempo real, y un diseño completamente responsivo que se adapta a diferentes dispositivos.

### **Frontend Avanzado con JavaScript Moderno**

```javascript
// Sistema de gestión de estado global
class BlogStateManager {
    constructor() {
        this.state = {
            articulos: [],
            filtros: {
                busqueda: '',
                etiqueta: '',
                ordenar: 'fecha',
                direccion: 'desc'
            },
            paginacion: {
                paginaActual: 1,
                totalPaginas: 1,
                limite: 6
            },
            ui: {
                modalAbierto: false,
                cargando: false,
                modoEdicion: false
            },
            imagenesGaleria: {
                imagenes: [],
                indiceActual: 0
            }
        };

        this.listeners = new Map();
        this.cache = new Map();
    }

    // Gestión de estado reactivo
    setState(newState) {
        const oldState = { ...this.state };
        this.state = { ...this.state, ...newState };
        
        console.log('🔄 Estado actualizado:', {
            anterior: oldState,
            nuevo: this.state
        });

        this.notifyListeners(oldState, this.state);
    }

    // Sistema de suscripción a cambios de estado
    subscribe(key, callback) {
        if (!this.listeners.has(key)) {
            this.listeners.set(key, []);
        }
        this.listeners.get(key).push(callback);
        
        console.log(`📡 Suscrito a cambios en: ${key}`);
    }

    notifyListeners(oldState, newState) {
        this.listeners.forEach((callbacks, key) => {
            if (JSON.stringify(oldState[key]) !== JSON.stringify(newState[key])) {
                callbacks.forEach(callback => callback(newState[key], oldState[key]));
            }
        });
    }
}

// Instancia global del gestor de estado
const blogState = new BlogStateManager();

// Sistema de caché inteligente
class CacheManager {
    constructor(maxSize = 50) {
        this.cache = new Map();
        this.maxSize = maxSize;
        this.accessOrder = [];
    }

    get(key) {
        if (this.cache.has(key)) {
            // Mover al final (más reciente)
            this.accessOrder = this.accessOrder.filter(k => k !== key);
            this.accessOrder.push(key);
            
            console.log(`💾 Cache HIT para: ${key}`);
            return this.cache.get(key);
        }
        
        console.log(`💾 Cache MISS para: ${key}`);
        return null;
    }

    set(key, value) {
        // Eliminar elementos antiguos si se excede el tamaño
        if (this.cache.size >= this.maxSize && !this.cache.has(key)) {
            const oldestKey = this.accessOrder.shift();
            this.cache.delete(oldestKey);
            console.log(`💾 Cache limpiado: ${oldestKey}`);
        }

        this.cache.set(key, value);
        this.accessOrder = this.accessOrder.filter(k => k !== key);
        this.accessOrder.push(key);
        
        console.log(`💾 Cache guardado: ${key}`);
    }

    clear() {
        this.cache.clear();
        this.accessOrder = [];
        console.log('💾 Cache completamente limpiado');
    }
}

const cacheManager = new CacheManager();

// API Client con manejo avanzado de errores y reintentos
class ApiClient {
    constructor(baseURL = 'http://localhost:3901/api') {
        this.baseURL = baseURL;
        this.retryAttempts = 3;
        this.retryDelay = 1000;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const requestId = Math.random().toString(36).substr(2, 9);
        
        console.log(`🌐 [${requestId}] Iniciando petición: ${options.method || 'GET'} ${url}`);

        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                'X-Request-ID': requestId
            },
            ...options
        };

        // Intentar obtener desde caché para GET
        if (!options.method || options.method === 'GET') {
            const cached = cacheManager.get(url);
            if (cached && Date.now() - cached.timestamp < 300000) { // 5 minutos
                console.log(`💾 [${requestId}] Respuesta desde caché`);
                return cached.data;
            }
        }

        let lastError;

        for (let attempt = 1; attempt <= this.retryAttempts; attempt++) {
            try {
                console.log(`🔄 [${requestId}] Intento ${attempt}/${this.retryAttempts}`);
                
                const response = await fetch(url, defaultOptions);
                
                console.log(`📊 [${requestId}] Status: ${response.status} ${response.statusText}`);
                console.log(`📋 [${requestId}] Headers:`, Object.fromEntries(response.headers.entries()));

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }

                const contentType = response.headers.get('content-type');
                let data;

                if (contentType && contentType.includes('application/json')) {
                    data = await response.json();
                } else {
                    data = await response.text();
                    console.log(`⚠️ [${requestId}] Respuesta no es JSON: ${contentType}`);
                }

                // Guardar en caché las respuestas GET exitosas
                if (!options.method || options.method === 'GET') {
                    cacheManager.set(url, {
                        data: data,
                        timestamp: Date.now()
                    });
                }

                console.log(`✅ [${requestId}] Petición exitosa`);
                return data;

            } catch (error) {
                console.error(`❌ [${requestId}] Error en intento ${attempt}:`, error.message);
                lastError = error;

                if (attempt < this.retryAttempts) {
                    const delay = this.retryDelay * attempt;
                    console.log(`⏳ [${requestId}] Reintentando en ${delay}ms...`);
                    await new Promise(resolve => setTimeout(resolve, delay));
                }
            }
        }

        console.error(`💥 [${requestId}] Todos los intentos fallaron`);
        throw lastError;
    }

    // Métodos específicos del API
    async listarArticulos(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = `/listar${queryString ? `?${queryString}` : ''}`;
        return this.request(endpoint);
    }

    async obtenerArticulo(id) {
        return this.request(`/articulo/${id}`);
    }

    async crearArticulo(formData) {
        return this.request('/crear', {
            method: 'POST',
            body: formData,
            headers: {} // Sin Content-Type para FormData
        });
    }

    async editarArticulo(id, formData) {
        return this.request(`/editar/${id}`, {
            method: 'PUT',
            body: formData,
            headers: {} // Sin Content-Type para FormData
        });
    }

    async eliminarArticulo(id) {
        return this.request(`/borrar/${id}`, {
            method: 'DELETE'
        });
    }

    async eliminarImagen(articuloId, imagenNombre) {
        const nombreCodificado = encodeURIComponent(imagenNombre);
        return this.request(`/eliminar-imagen/${articuloId}/${nombreCodificado}`, {
            method: 'DELETE'
        });
    }
}

const apiClient = new ApiClient();

// Sistema de galería de imágenes con navegación avanzada
class ImageGallery {
    constructor() {
        this.modal = null;
        this.currentImages = [];
        this.currentIndex = 0;
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.init();
    }

    init() {
        this.createModal();
        this.bindEvents();
        console.log('🖼️ Galería de imágenes inicializada');
    }

    createModal() {
        const modalHTML = `
            <div id="imageModal" class="image-modal" style="display: none;">
                <div class="modal-overlay" onclick="imageGallery.close()"></div>
                <div class="modal-content">
                    <div class="modal-header">
                        <div class="modal-info">
                            <span id="imageCounter">1 / 1</span>
                            <span id="imageName">imagen.jpg</span>
                        </div>
                        <button class="modal-close" onclick="imageGallery.close()">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    
                    <div class="modal-body">
                        <button class="nav-btn nav-prev" onclick="imageGallery.previous()">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        
                        <div class="image-container">
                            <img id="modalImage" src="" alt="Imagen del artículo" 
                                 onload="imageGallery.onImageLoad()" 
                                 onerror="imageGallery.onImageError()">
                            <div class="image-loader" id="imageLoader">
                                <i class="fas fa-spinner fa-spin"></i>
                                <span>Cargando imagen...</span>
                            </div>
                        </div>
                        
                        <button class="nav-btn nav-next" onclick="imageGallery.next()">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                    
                    <div class="modal-footer">
                        <div class="thumbnail-strip" id="thumbnailStrip"></div>
                        <div class="modal-actions">
                            <button class="action-btn" onclick="imageGallery.downloadImage()">
                                <i class="fas fa-download"></i> Descargar
                            </button>
                            <button class="action-btn" onclick="imageGallery.shareImage()">
                                <i class="fas fa-share"></i> Compartir
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.modal = document.getElementById('imageModal');
    }

    bindEvents() {
        // Eventos de teclado
        document.addEventListener('keydown', (e) => {
            if (this.modal.style.display === 'flex') {
                switch(e.key) {
                    case 'Escape':
                        this.close();
                        break;
                    case 'ArrowLeft':
                        this.previous();
                        break;
                    case 'ArrowRight':
                        this.next();
                        break;
                }
            }
        });

        // Eventos táctiles para móviles
        this.modal.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        });

        this.modal.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        });

        // Prevenir scroll del body cuando el modal está abierto
        this.modal.addEventListener('wheel', (e) => {
            e.preventDefault();
        });
    }

    open(images, index = 0) {
        console.log(`🖼️ Abriendo galería: ${images.length} imágenes, índice ${index}`);
        
        this.currentImages = images;
        this.currentIndex = index;
        
        this.updateModal();
        this.modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        blogState.setState({
            ui: { ...blogState.state.ui, modalAbierto: true }
        });

        // Precargar imágenes adyacentes
        this.preloadAdjacentImages();
    }

    close() {
        console.log('🖼️ Cerrando galería');
        
        this.modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        blogState.setState({
            ui: { ...blogState.state.ui, modalAbierto: false }
        });
    }

    updateModal() {
        if (this.currentImages.length === 0) return;

        const currentImage = this.currentImages[this.currentIndex];
        const modalImg = document.getElementById('modalImage');
        const imageCounter = document.getElementById('imageCounter');
        const imageName = document.getElementById('imageName');
        const imageLoader = document.getElementById('imageLoader');

        // Mostrar loader
        imageLoader.style.display = 'flex';
        modalImg.style.display = 'none';

        // Actualizar información
        imageCounter.textContent = `${this.currentIndex + 1} / ${this.currentImages.length}`;
        imageName.textContent = currentImage.nombre;

        // Actualizar imagen
        modalImg.src = `http://localhost:3901/imagenes/articulos/${currentImage.nombre}`;

        // Actualizar navegación
        this.updateNavigation();
        this.updateThumbnails();
    }

    onImageLoad() {
        console.log('✅ Imagen cargada exitosamente');
        document.getElementById('imageLoader').style.display = 'none';
        document.getElementById('modalImage').style.display = 'block';
    }

    onImageError() {
        console.error('❌ Error al cargar imagen');
        document.getElementById('imageLoader').innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <span>Error al cargar la imagen</span>
        `;
    }

    updateNavigation() {
        const prevBtn = document.querySelector('.nav-prev');
        const nextBtn = document.querySelector('.nav-next');

        prevBtn.style.display = this.currentIndex > 0 ? 'flex' : 'none';
        nextBtn.style.display = this.currentIndex < this.currentImages.length - 1 ? 'flex' : 'none';
    }

    updateThumbnails() {
        const thumbnailStrip = document.getElementById('thumbnailStrip');
        
        thumbnailStrip.innerHTML = this.currentImages.map((img, index) => `
            <div class="thumbnail ${index === this.currentIndex ? 'active' : ''}" 
                 onclick="imageGallery.goToImage(${index})">
                <img src="http://localhost:3901/imagenes/articulos/${img.nombre}" 
                     alt="Miniatura ${index + 1}"
                     loading="lazy">
            </div>
        `).join('');
    }

    previous() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateModal();
            console.log(`🖼️ Imagen anterior: ${this.currentIndex + 1}/${this.currentImages.length}`);
        }
    }

    next() {
        if (this.currentIndex < this.currentImages.length - 1) {
            this.currentIndex++;
            this.updateModal();
            console.log(`🖼️ Imagen siguiente: ${this.currentIndex + 1}/${this.currentImages.length}`);
        }
    }

    goToImage(index) {
        if (index >= 0 && index < this.currentImages.length) {
            this.currentIndex = index;
            this.updateModal();
            console.log(`🖼️ Navegando a imagen: ${index + 1}/${this.currentImages.length}`);
        }
    }

    handleSwipe() {
        const swipeThreshold = 50;
        const diff = this.touchStartX - this.touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.next(); // Swipe izquierda = siguiente
            } else {
                this.previous(); // Swipe derecha = anterior
            }
        }
    }

    preloadAdjacentImages() {
        const preloadIndices = [
            this.currentIndex - 1,
            this.currentIndex + 1
        ].filter(index => index >= 0 && index < this.currentImages.length);

        preloadIndices.forEach(index => {
            const img = new Image();
            img.src = `http://localhost:3901/imagenes/articulos/${this.currentImages[index].nombre}`;
            console.log(`🔄 Precargando imagen: ${this.currentImages[index].nombre}`);
        });
    }

    downloadImage() {
        const currentImage = this.currentImages[this.currentIndex];
        const link = document.createElement('a');
        link.href = `http://localhost:3901/imagenes/articulos/${currentImage.nombre}`;
        link.download = currentImage.nombre;
        link.click();
        console.log(`💾 Descargando imagen: ${currentImage.nombre}`);
    }

    shareImage() {
        const currentImage = this.currentImages[this.currentIndex];
        const url = `http://localhost:3901/imagenes/articulos/${currentImage.nombre}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Imagen del artículo',
                url: url
            }).then(() => {
                console.log('📤 Imagen compartida exitosamente');
            }).catch(err => {
                console.error('❌ Error al compartir:', err);
            });
        } else {
            // Fallback: copiar al portapapeles
            navigator.clipboard.writeText(url).then(() => {
                console.log('📋 URL copiada al portapapeles');
                this.showNotification('URL copiada al portapapeles');
            });
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Inicializar galería global
const imageGallery = new ImageGallery();

// Inicialización de la aplicación
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Iniciando aplicación de blog');
    
    // Suscribirse a cambios de estado
    blogState.subscribe('articulos', (articulos) => {
        console.log(`📰 Artículos actualizados: ${articulos.length} elementos`);
        renderizarArticulos(articulos);
    });

    blogState.subscribe('ui', (ui) => {
        console.log('🎨 UI actualizada:', ui);
        actualizarEstadoUI(ui);
    });

    // Cargar artículos iniciales
    cargarArticulosIniciales();
    
    // Configurar formularios
    configurarFormularios();
    
    // Configurar eventos de búsqueda
    configurarBusqueda();
    
    console.log('✅ Aplicación inicializada correctamente');
});
```

**Captura sugerida:** *Chrome DevTools mostrando el performance profiler con métricas de carga y ejecución del JavaScript avanzado*

## 📁 Componentes del Proyecto

### **Estructura de Archivos y Dependencias**

```
📂 Sistema de Blog Social/
├── 📄 index.js                    # Servidor principal Express
├── 📄 package.json               # Dependencias y scripts
├── 📂 basededatos/
│   └── 📄 conexion.js            # Configuración MongoDB
├── 📂 controladores/
│   └── 📄 articulo.js            # Lógica de negocio
├── 📂 helpers/
│   └── 📄 validar.js             # Funciones de validación
├── 📂 modelos/
│   └── 📄 articulo.js            # Esquema de datos
├── 📂 rutas/
│   └── 📄 articulo.js            # Endpoints API
├── 📂 frontend/
│   └── 📄 index.html             # Interfaz de usuario
├── 📂 imagenes/
│   └── 📂 articulos/             # Almacenamiento de imágenes
└── 📄 POSTMAN-API-EXAMPLES.md    # Documentación API
```

### **Capturas Sugeridas Adicionales:**

#### **🖥️ Desarrollo y Debugging**
- *VS Code mostrando la estructura completa del proyecto con todos los archivos abiertos*
- *Git Graph mostrando el historial de commits y ramas del desarrollo*
- *ESLint/Prettier mostrando análisis de código y formateo automático*
- *Node.js Inspector conectado para debugging en tiempo real*
- *MongoDB Compass mostrando consultas complejas y agregaciones*

#### **🌐 Testing y API**
- *Postman Collection Runner ejecutando pruebas automatizadas de todos los endpoints*
- *Newman (CLI de Postman) ejecutando tests en terminal con reportes detallados*
- *Swagger/OpenAPI documentation generada automáticamente*
- *Thunder Client en VS Code mostrando testing integrado*
- *Insomnia mostrando flujos de trabajo completos de API*

#### **📊 Performance y Monitoreo**
- *Chrome DevTools Performance tab mostrando análisis completo de carga*
- *Lighthouse audit mostrando métricas de SEO, accesibilidad y performance*
- *Memory tab mostrando análisis de memory leaks y garbage collection*
- *Network tab con throttling simulando conexiones lentas*
- *Application tab mostrando Service Workers, Cache Storage y IndexedDB*

#### **🎨 UI/UX y Frontend**
- *Chrome DevTools Device Mode mostrando responsive design en diferentes dispositivos*
- *CSS Grid Inspector mostrando layout detallado con líneas de guía*
- *Accessibility tree mostrando estructura semántica para screen readers*
- *Color picker y contrast analyzer para validación de accesibilidad*
- *Elements panel mostrando computed styles y box model*

#### **🗄️ Base de Datos**
- *MongoDB Atlas dashboard mostrando métricas de rendimiento*
- *Robo 3T/Studio 3T mostrando consultas avanzadas y análisis*
- *MongoDB logs mostrando operaciones en tiempo real*
- *Database profiler mostrando consultas lentas y optimizaciones*
- *Índices de base de datos y planes de ejecución de consultas*

#### **🔧 DevOps y Deployment**
- *Docker container mostrando la aplicación containerizada*
- *PM2 process manager mostrando múltiples instancias del servidor*
- *Nginx configuration para proxy reverso y load balancing*
- *GitHub Actions mostrando CI/CD pipeline automatizado*
- *Heroku dashboard mostrando deployment y logs de producción*

#### **📱 Mobile y Responsive**
- *Aplicación ejecutándose en simulador de iOS/Android*
- *Progressive Web App (PWA) features funcionando offline*
- *Touch events y gestures funcionando en dispositivos táctiles*
- *Service Worker caching strategy en acción*
- *Mobile performance metrics en dispositivos reales*

#### **🔐 Seguridad**
- *OWASP ZAP security scanner mostrando análisis de vulnerabilidades*
- *Helmet.js headers de seguridad implementados*
- *CORS configuration mostrando políticas de origen cruzado*
- *Rate limiting middleware funcionando contra ataques DDoS*
- *Input sanitization y validation en acción*

### **📋 Lista Completa de Dependencias Explicadas**

#### **Core Framework (index.js)**
```javascript
// Dependencias principales del servidor
const express = require("express");        // Framework web minimalista y flexible
const cors = require("cors");              // Middleware para Cross-Origin Resource Sharing
const mongoose = require("mongoose");      // ODM elegante para MongoDB
const path = require("path");              // Utilidades para trabajar con rutas de archivos
const fs = require("fs");                  // File system para operaciones de archivos
```

#### **File Upload y Validation (rutas/articulo.js)**
```javascript
const multer = require("multer");          // Middleware para manejar multipart/form-data
const validator = require("validator");    // Librería de validación de strings
```

#### **HTTP Client (opcional para testing)**
```javascript
const axios = require("axios");            // Cliente HTTP basado en promesas
const formData = require("form-data");     // Para construir formularios multipart
```

#### **Environment Configuration**
```javascript
const dotenv = require("dotenv");          // Cargar variables de entorno desde .env
```

#### **Development Tools (devDependencies)**
```javascript
const nodemon = require("nodemon");        // Reinicio automático del servidor en desarrollo
```

#### **Dependencias de Producción:**
- **express (^4.19.2):** Framework web para Node.js
- **mongoose (^8.5.4):** ODM para MongoDB
- **cors (^2.8.5):** Middleware para Cross-Origin Resource Sharing
- **multer (^1.4.5-lts.1):** Middleware para subida de archivos
- **validator (^13.12.0):** Librería de validación de datos
- **axios (^1.11.0):** Cliente HTTP para peticiones
- **form-data (^4.0.4):** Manejo de formularios multipart
- **dotenv (^17.2.2):** Gestión de variables de entorno

#### **Dependencias de Desarrollo:**
- **nodemon (^3.1.4):** Reinicio automático del servidor en desarrollo

### **Configuración del Servidor (index.js)**

```javascript
const { conexion } = require("./basededatos/conexion");
const express = require("express");
const cors = require("cors");

console.log("App de node arrancada");
conexion();

//Crear servidor Node
const app = express();
const puerto = 3901;

//Configurar cors
app.use(cors());

//Convertir body a objeto js
app.use(express.json());

//Servir archivos estáticos del frontend
app.use(express.static('frontend'));

//Servir imágenes subidas como archivos estáticos
app.use('/imagenes', express.static('imagenes'));

//Crear rutas
const rutas_articulo = require("./rutas/articulo");
app.use("/api", rutas_articulo);
```

**Capturas sugeridas:** 
- *Terminal mostrando el servidor iniciado con todos los logs de conexión y configuración*
- *Process Monitor mostrando los procesos Node.js activos y su consumo de recursos*
- *Network tab mostrando las peticiones de archivos estáticos siendo servidas correctamente*
- *Console mostrando la secuencia completa de inicialización del servidor paso a paso*
- *Task Manager o htop mostrando el rendimiento del servidor en tiempo real*

El servidor está configurado con middleware esencial para CORS, parsing de JSON, servicio de archivos estáticos tanto para el frontend como para las imágenes subidas, y enrutamiento centralizado de la API.

### **Configuración Completa del Servidor con Monitoreo**

```javascript
const { conexion } = require("./basededatos/conexion");
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

// Configuración de variables de entorno
require('dotenv').config();

console.log("🚀 =====================================");
console.log("🚀 Iniciando Servidor de Blog Social");
console.log("🚀 =====================================");

// Información del sistema
console.log("💻 Información del Sistema:");
console.log(`   📅 Fecha: ${new Date().toISOString()}`);
console.log(`   🖥️ Plataforma: ${process.platform}`);
console.log(`   📊 Versión Node: ${process.version}`);
console.log(`   💾 Memoria inicial: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`);
console.log(`   🏠 Directorio: ${process.cwd()}`);

// Configurar manejo de errores no capturados
process.on('uncaughtException', (error) => {
    console.error('💥 Error no capturado:', error);
    console.error('💥 Stack:', error.stack);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('💥 Promesa rechazada no manejada:', reason);
    console.error('💥 En:', promise);
});

// Conectar a la base de datos
conexion();

// Crear servidor Express
const app = express();
const puerto = process.env.PORT || 3901;

// Configuración de CORS avanzada
const corsOptions = {
    origin: function (origin, callback) {
        // Lista de dominios permitidos
        const allowedOrigins = [
            'http://localhost:3000',
            'http://localhost:3901',
            'http://127.0.0.1:3901',
            'http://localhost:8080'
        ];

        // Permitir peticiones sin origin (aplicaciones móviles, Postman, etc.)
        if (!origin) return callback(null, true);

        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            console.log(`🚫 CORS: Origen no permitido: ${origin}`);
            callback(new Error('No permitido por CORS'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
    credentials: true,
    maxAge: 86400 // 24 horas de cache de preflight
};

app.use(cors(corsOptions));
console.log("✅ CORS configurado");

// Middleware de parsing
app.use(express.json({ 
    limit: '10mb',
    extended: true 
}));

app.use(express.urlencoded({ 
    limit: '10mb',
    extended: true 
}));

console.log("✅ Middleware de parsing configurado");

// Middleware de logging personalizado
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.originalUrl;
    const ip = req.ip || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'] || 'Unknown';

    console.log(`🌐 [${timestamp}] ${method} ${url}`);
    console.log(`   📍 IP: ${ip}`);
    console.log(`   🖥️ User-Agent: ${userAgent.substring(0, 50)}...`);

    // Medir tiempo de respuesta
    const start = Date.now();
    
    res.on('finish', () => {
        const duration = Date.now() - start;
        const statusCode = res.statusCode;
        const contentLength = res.get('Content-Length') || 0;
        
        const statusEmoji = statusCode >= 200 && statusCode < 300 ? '✅' : 
                           statusCode >= 400 && statusCode < 500 ? '⚠️' : '❌';
        
        console.log(`${statusEmoji} [${timestamp}] ${method} ${url} - ${statusCode} - ${duration}ms - ${contentLength}B`);
        
        // Log de rendimiento para requests lentos
        if (duration > 1000) {
            console.log(`🐌 Request lento detectado: ${duration}ms para ${url}`);
        }
    });

    next();
});

// Crear directorios necesarios si no existen
const directoriosRequeridos = [
    './imagenes',
    './imagenes/articulos',
    './frontend',
    './logs'
];

directoriosRequeridos.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`📁 Directorio creado: ${dir}`);
    } else {
        console.log(`📁 Directorio existente: ${dir}`);
    }
});

// Middleware de archivos estáticos con configuración avanzada
const staticOptions = {
    maxAge: '1d', // Cache de 1 día
    etag: true,
    lastModified: true,
    setHeaders: (res, path, stat) => {
        // Headers personalizados para diferentes tipos de archivos
        if (path.endsWith('.html')) {
            res.set('Cache-Control', 'no-cache');
        } else if (path.match(/\.(jpg|jpeg|png|gif|svg)$/)) {
            res.set('Cache-Control', 'public, max-age=86400');
        } else if (path.match(/\.(css|js)$/)) {
            res.set('Cache-Control', 'public, max-age=3600');
        }
    }
};

// Servir frontend
app.use('/', express.static('frontend', staticOptions));
console.log("✅ Archivos estáticos del frontend configurados");

// Servir imágenes con headers optimizados
app.use('/imagenes', express.static('imagenes', {
    ...staticOptions,
    maxAge: '7d', // Cache más largo para imágenes
    setHeaders: (res, path, stat) => {
        res.set('Cache-Control', 'public, max-age=604800'); // 7 días
        res.set('Access-Control-Allow-Origin', '*');
    }
}));
console.log("✅ Servicio de imágenes configurado");

// Middleware de monitoreo de salud
app.use('/health', (req, res, next) => {
    const healthCheck = {
        timestamp: new Date().toISOString(),
        status: 'OK',
        uptime: process.uptime(),
        memory: {
            used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
            total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
            external: Math.round(process.memoryUsage().external / 1024 / 1024)
        },
        cpu: process.cpuUsage(),
        version: process.version,
        platform: process.platform
    };

    res.status(200).json(healthCheck);
});

// Cargar rutas de la API
const rutas_articulo = require("./rutas/articulo");
app.use("/api", rutas_articulo);
console.log("✅ Rutas de la API cargadas");

// Ruta principal con información del sistema
app.get("/", (req, res) => {
    console.log("ℹ️ Petición de información del sistema");
    
    const info = {
        nombre: "API Blog Social",
        version: "1.0.0",
        descripcion: "API REST para sistema de blog con múltiples imágenes",
        autor: "Sistema de Desarrollo",
        endpoints: {
            api: "/api",
            salud: "/health",
            documentacion: "/docs",
            frontend: "/"
        },
        estadisticas: {
            uptime: `${Math.floor(process.uptime())} segundos`,
            memoria: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`,
            pid: process.pid,
            timestamp: new Date().toISOString()
        },
        configuracion: {
            puerto: puerto,
            entorno: process.env.NODE_ENV || 'development',
            cors: 'habilitado',
            archivos_estaticos: 'habilitado',
            base_datos: 'MongoDB Local'
        }
    };

    // Enviar como HTML si es navegador, JSON si es API
    const acceptHeader = req.headers.accept || '';
    
    if (acceptHeader.includes('text/html')) {
        res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Blog Social API</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 40px; background: #f5f5f5; }
                    .container { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
                    h1 { color: #333; } pre { background: #f8f8f8; padding: 15px; border-radius: 5px; overflow-x: auto; }
                    .status { color: #27ae60; font-weight: bold; }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>🚀 ${info.nombre}</h1>
                    <p class="status">✅ Servidor funcionando correctamente</p>
                    <p><strong>Versión:</strong> ${info.version}</p>
                    <p><strong>Descripción:</strong> ${info.descripcion}</p>
                    
                    <h3>📊 Estadísticas del Sistema</h3>
                    <ul>
                        <li><strong>Tiempo activo:</strong> ${info.estadisticas.uptime}</li>
                        <li><strong>Memoria utilizada:</strong> ${info.estadisticas.memoria}</li>
                        <li><strong>Process ID:</strong> ${info.estadisticas.pid}</li>
                        <li><strong>Última actualización:</strong> ${info.estadisticas.timestamp}</li>
                    </ul>
                    
                    <h3>🔗 Endpoints Disponibles</h3>
                    <ul>
                        <li><a href="/api/listar">GET /api/listar</a> - Listar artículos</li>
                        <li><a href="/api/test">GET /api/test</a> - Prueba de API</li>
                        <li><a href="/health">GET /health</a> - Estado del servidor</li>
                    </ul>
                    
                    <h3>📋 Configuración</h3>
                    <pre>${JSON.stringify(info.configuracion, null, 2)}</pre>
                </div>
            </body>
            </html>
        `);
    } else {
        res.status(200).json(info);
    }
});

// Ruta de prueba para endpoints
app.get("/probando", (req, res) => {
    console.log("🧪 Ejecutando endpoint de prueba");

    const datosPrueba = [
        {
            curso: "Master en React",
            autor: "Carlos Arias", 
            url: "www.stscloud.com.gt",
            timestamp: new Date().toISOString()
        },
        {
            curso: "API REST con Node.js",
            autor: "Carlos Arias",
            url: "www.stscloud.com.gt",
            timestamp: new Date().toISOString()
        }
    ];

    return res.status(200).json({
        status: "success",
        mensaje: "Endpoint de prueba funcionando correctamente",
        datos: datosPrueba,
        servidor: {
            uptime: process.uptime(),
            memoria: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
            timestamp: new Date().toISOString()
        }
    });
});

// Middleware para rutas no encontradas
app.use('*', (req, res) => {
    console.log(`⚠️ Ruta no encontrada: ${req.method} ${req.originalUrl}`);
    
    res.status(404).json({
        status: 'error',
        mensaje: 'Endpoint no encontrado',
        ruta: req.originalUrl,
        metodo: req.method,
        sugerencias: [
            'Verifica la URL',
            'Consulta la documentación en /api/test',
            'Revisa que el método HTTP sea correcto'
        ],
        endpoints_disponibles: [
            'GET /',
            'GET /api/listar',
            'GET /api/test',
            'GET /health'
        ]
    });
});

// Middleware de manejo de errores global
app.use((error, req, res, next) => {
    console.error('💥 Error global capturado:', error.message);
    console.error('💥 Stack completo:', error.stack);
    
    // No exponer detalles del error en producción
    const isDevelopment = process.env.NODE_ENV === 'development';
    
    res.status(error.status || 500).json({
        status: 'error',
        mensaje: isDevelopment ? error.message : 'Error interno del servidor',
        timestamp: new Date().toISOString(),
        requestId: req.headers['x-request-id'],
        detalle: isDevelopment ? error.stack : undefined
    });
});

// Iniciar servidor
const servidor = app.listen(puerto, () => {
    console.log("✅ ====================================");
    console.log(`✅ Servidor iniciado exitosamente`);
    console.log(`✅ Puerto: ${puerto}`);
    console.log(`✅ URL: http://localhost:${puerto}`);
    console.log(`✅ API: http://localhost:${puerto}/api`);
    console.log(`✅ Salud: http://localhost:${puerto}/health`);
    console.log(`✅ PID: ${process.pid}`);
    console.log(`✅ Entorno: ${process.env.NODE_ENV || 'development'}`);
    console.log("✅ ====================================");
    
    // Monitoreo de memoria cada 30 segundos
    setInterval(() => {
        const memUsage = process.memoryUsage();
        const memUsedMB = Math.round(memUsage.heapUsed / 1024 / 1024);
        const memTotalMB = Math.round(memUsage.heapTotal / 1024 / 1024);
        
        if (memUsedMB > 100) { // Alerta si usa más de 100MB
            console.log(`⚠️ Uso de memoria alto: ${memUsedMB}MB / ${memTotalMB}MB`);
        } else {
            console.log(`📊 Memoria: ${memUsedMB}MB / ${memTotalMB}MB - Uptime: ${Math.floor(process.uptime())}s`);
        }
    }, 30000);
});

// Manejo graceful del cierre del servidor
process.on('SIGTERM', () => {
    console.log('📴 Señal SIGTERM recibida, cerrando servidor...');
    servidor.close(() => {
        console.log('✅ Servidor cerrado correctamente');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('📴 Señal SIGINT recibida (Ctrl+C), cerrando servidor...');
    servidor.close(() => {
        console.log('✅ Servidor cerrado correctamente');
        process.exit(0);
    });
});

// Exportar para testing
module.exports = app;
```

**Captura sugerida:** *Monitor de sistema mostrando gráficos en tiempo real del uso de CPU, memoria y red del servidor Node.js*

## 🏗️ Diagrama de Arquitectura

```dot
digraph BlogArchitecture {
    rankdir=TB;
    node [style=filled, fontname="Arial"];
    
    // Frontend Layer
    subgraph cluster_frontend {
        label="🎨 Frontend Layer";
        color=lightblue;
        style=filled;
        fillcolor=lightcyan;
        
        HTML [label="HTML5\n(index.html)", fillcolor=orange];
        CSS [label="CSS3\n(Styles)", fillcolor=orange];
        JS [label="JavaScript\n(DOM + Events)", fillcolor=orange];
    }
    
    // API Layer
    subgraph cluster_api {
        label="🔗 API REST Layer";
        color=lightgreen;
        style=filled;
        fillcolor=lightgreen;
        
        EXPRESS [label="Express.js\n(index.js)", fillcolor=green];
        CORS [label="CORS\nMiddleware", fillcolor=green];
        STATIC [label="Static Files\nMiddleware", fillcolor=green];
        MULTER [label="Multer\n(File Upload)", fillcolor=green];
    }
    
    // Business Logic Layer
    subgraph cluster_business {
        label="🧠 Business Logic Layer";
        color=yellow;
        style=filled;
        fillcolor=lightyellow;
        
        ROUTES [label="Routes\n(rutas/articulo.js)", fillcolor=gold];
        CONTROLLERS [label="Controllers\n(controladores/articulo.js)", fillcolor=gold];
        HELPERS [label="Helpers\n(helpers/validar.js)", fillcolor=gold];
    }
    
    // Data Layer
    subgraph cluster_data {
        label="🗄️ Data Layer";
        color=red;
        style=filled;
        fillcolor=mistyrose;
        
        MODEL [label="Mongoose Model\n(modelos/articulo.js)", fillcolor=pink];
        MONGOOSE [label="Mongoose ODM\n(Connection)", fillcolor=pink];
        MONGODB [label="MongoDB\n(mi_blog)", fillcolor=red];
    }
    
    // File System
    subgraph cluster_files {
        label="📁 File System";
        color=purple;
        style=filled;
        fillcolor=lavender;
        
        IMAGES [label="Images Storage\n(imagenes/articulos/)", fillcolor=plum];
        FRONTEND_FILES [label="Frontend Files\n(frontend/)", fillcolor=plum];
    }
    
    // External Tools
    subgraph cluster_external {
        label="🛠️ External Tools";
        color=gray;
        style=filled;
        fillcolor=lightgray;
        
        POSTMAN [label="Postman\n(API Testing)", fillcolor=silver];
        BROWSER [label="Web Browser\n(Client)", fillcolor=silver];
        MONGODB_COMPASS [label="MongoDB Compass\n(DB Management)", fillcolor=silver];
    }
    
    // Connections
    BROWSER -> HTML [label="HTTP Request"];
    HTML -> CSS;
    HTML -> JS;
    
    JS -> EXPRESS [label="API Calls\n(fetch)"];
    EXPRESS -> CORS;
    EXPRESS -> STATIC;
    EXPRESS -> MULTER;
    EXPRESS -> ROUTES;
    
    ROUTES -> CONTROLLERS [label="Route Handler"];
    CONTROLLERS -> HELPERS [label="Data Validation"];
    CONTROLLERS -> MODEL [label="Data Operations"];
    
    MODEL -> MONGOOSE [label="Schema Definition"];
    MONGOOSE -> MONGODB [label="Database Connection"];
    
    MULTER -> IMAGES [label="File Upload"];
    STATIC -> FRONTEND_FILES [label="Serve Static"];
    STATIC -> IMAGES [label="Serve Images"];
    
    POSTMAN -> EXPRESS [label="API Testing"];
    MONGODB_COMPASS -> MONGODB [label="DB Management"];
    
    // Data flow indicators
    EXPRESS -> JS [label="JSON Response", style=dashed, color=blue];
    CONTROLLERS -> EXPRESS [label="Response Data", style=dashed, color=blue];
    MONGODB -> MODEL [label="Query Results", style=dashed, color=blue];
}
```

**Captura sugerida:** *Diagrama renderizado mostrando la arquitectura completa del sistema con todas las conexiones entre componentes.*

## 🎯 Conclusiones

### **Eficiencia y Escalabilidad**

La arquitectura implementada en el Sistema de Blog Social demuestra un enfoque robusto y escalable para el desarrollo de aplicaciones web modernas. La separación clara de responsabilidades mediante el patrón MVC facilita enormemente el mantenimiento y la extensión del código base. El uso de MongoDB como base de datos NoSQL proporciona la flexibilidad necesaria para manejar contenido dinámico y estructuras de datos complejas como el array de imágenes por artículo. La implementación de middleware especializado como Multer para la gestión de archivos y CORS para el manejo de peticiones cross-origin establece una base sólida para futuras expansiones. El sistema de validación centralizado en helpers asegura la integridad de los datos tanto en el frontend como en el backend, reduciendo significativamente la posibilidad de errores en producción.

### **Experiencia de Usuario y Funcionalidad**

La interfaz de usuario desarrollada con tecnologías web estándar (HTML5, CSS3, JavaScript) ofrece una experiencia moderna y atractiva que rivaliza con las aplicaciones más populares del mercado. El sistema de modales para la visualización de imágenes, combinado con efectos de animación CSS3 y un diseño responsivo, crea una experiencia de usuario inmersiva y profesional. La funcionalidad de múltiples imágenes por artículo, junto con la capacidad de gestionar individualmente cada archivo, proporciona un nivel de control granular que satisface las necesidades de usuarios avanzados. El sistema de validación en tiempo real y los mensajes de feedback inmediato mejoran significativamente la usabilidad de la aplicación. La implementación de características como la edición de artículos existentes y la eliminación selectiva de imágenes demuestra un entendimiento profundo de los requerimientos del usuario final.

### **Arquitectura Técnica y Mejores Prácticas**

El proyecto ejemplifica la implementación correcta de una API RESTful siguiendo los estándares de la industria y las mejores prácticas de desarrollo. La estructuración modular del código, con separación clara entre rutas, controladores, modelos y helpers, facilita la colaboración en equipo y el mantenimiento a largo plazo. El uso de tecnologías consolidadas como Express.js, Mongoose y MongoDB garantiza estabilidad, rendimiento y una amplia base de soporte de la comunidad. La implementación de manejo de errores robusto, logging detallado y documentación completa de la API establece un estándar profesional para el desarrollo. El sistema de configuración flexible y la preparación para diferentes entornos (desarrollo, pruebas, producción) demuestran una visión arquitectónica madura y preparada para escalar según las necesidades del negocio.

---

**Documento creado:** 5 de Septiembre, 2025  
**Versión:** 1.0  
**Autor:** Sistema de Documentación Técnica  
**Tecnologías:** Node.js, Express.js, MongoDB, HTML5, CSS3, JavaScript

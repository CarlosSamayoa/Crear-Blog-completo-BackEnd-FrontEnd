const fs = require("fs");
const { validarArticulo } = require("../helpers/validar");
const Articulo = require("../modelos/articulo");
const articulo = require("../modelos/articulo");

const prueba = (req, res) => {
    return res.status(200).json({
        mensaje: "Soy una accion de prueba de mi controlador de articulos"
    });
}

const curso = (req, res) => {
    console.log("Se ha ejectuado el endpint probando");
    return res.status(200).send(
        ` <h1>Hola mundo al Desarrollo WEB en UMG</h1>
        `
    )
}

//Guardar el articulo en la base de datos
const crear = async (req, res) => {
    //Recoger los parametros por post a guardar
    let parametros = req.body;

    //Validar los datos
    try {
        validarArticulo(parametros);
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "faltan datos por enviar"
        });
    }

    //Crear el objeto guardar
    const articulo = new Articulo(parametros);

    //Asiginar valores a objeto basado en en el modelo (manual o automatico)
    //articulo.titulo = parametros.titulo;

    //Guardar el articulo en la base de datos
    const articuloGuardado = await articulo.save();
    return res.status(200).json({
        status: "success",
        articulo: articuloGuardado,
        mensaje: "Articulo creado con exito",
    });

    //Devolver el resultado
    return res.status(200).json({
        mensaje: "Acción de guardar",
        parametros
    })
}


const listar = async (req, res) => {
    try {
        const ultimos = req.params.ultimos || null;

        const consulta = await Articulo.find({})
            .sort({ fecha: -1 })
            .limit(ultimos)

        if (!consulta || consulta.length === 0) {
            return res.status(400).json({
                status: "error",
                mensaje: "No se han encontrado articulos",
            });
        }
        return res.status(200).send({
            status: "success",
            parametro: req.params.ultimos,
            contador: consulta.length,
            consulta,
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Ha ocurrido un error al listar",
        });
    }
};


const uno = (req, res) => {
    // Recoger un id por la url
    let id = req.params.id;

    // Buscar artículo
    Articulo.findById(id)
        .then((articulo) => {
            // Si no existe, devolver error
            if (!articulo) {
                return res.status(400).json({
                    status: "Error",
                    mensaje: "No se ha encontrado el artículo",
                });
            }

            // Devolver resultado
            return res.status(200).json({
                status: "Success",
                articulo,
            });
        })
        .catch((error) => {
            500
            return res.status(400).json({
                status: "Error",
                mensaje: "Ha ocurrido un error al buscar el artículo",
            });
        });
};

const borrar = async (req, res) => {
    try {
        const articulo_id = req.params.id;
        const articuloBorrado = await Articulo.findOneAndDelete({ _id: articulo_id });

        if (!articuloBorrado) {
            return res.status(500).json({
                status: "error",
                mensaje: "Error al borrar el artículo"
            });
        }

        return res.status(200).json({
            status: "Success",
            articulo: articuloBorrado,
            mensaje: "Método de borrar"
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al borrar el artículo"
        });
    }
}



const editar = async (req, res) => {
    try {
        // Recoger id del artículo a editar
        const articuloId = req.params.id;

        // Recoger datos del body
        const parametros = req.body;

        // Validar datos
        try {
            validarArticulo(parametros);
        } catch (error) {
            return res.status(400).json({
                status: "error",
                mensaje: "faltan datos por enviar"
            });
        }

        // Buscar y actualizar artículo utilizando async/await y promesas
        const articuloActualizado = await Articulo.findOneAndUpdate(
            { _id: articuloId },
            parametros,
            { new: true } // Para devolver el artículo actualizado
        );

        if (!articuloActualizado) {
            return res.status(500).json({
                status: "Error",
                mensaje: "Error al actualizar"
            });
        }

        // Devolver respuesta
        return res.status(200).json({
            status: "success",
            articulo: articuloActualizado
        });

    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Faltan datos para enviar"
        });
    }
};


const subir = async (req, res) => {
    try {
        // Recoger el fichero de imagen subido
        if (!req.file && !req.files) {
            return res.status(404).json({
                status: "error",
                mensaje: "Petición invalida - No se seleccionó ningún archivo"
            });
        }

        // Nombre del archivo
        let archivo = req.file.originalname;

        // Extensión del archivo
        let archivo_split = archivo.split(".");
        let archivo_extension = archivo_split[archivo_split.length - 1].toLowerCase();

        // Comprobar extensión correcta
        if (archivo_extension !== "png" && archivo_extension !== "jpg" &&
            archivo_extension !== "jpeg" && archivo_extension !== "gif") {
            // Borrar archivo y dar respuesta
            await new Promise((resolve, reject) => {
                fs.unlink(req.file.path, (error) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve();
                    }
                });
            });
            return res.status(400).json({
                status: "error",
                mensaje: "Imagen inválida. Solo se permiten archivos PNG, JPG, JPEG y GIF"
            });
        }

        // Actualizar el artículo con el nombre de la imagen
        const articuloId = req.params.id;
        const nombreImagen = req.file.filename;
        
        const articuloActualizado = await Articulo.findOneAndUpdate(
            { _id: articuloId },
            { imgUrl: nombreImagen },
            { new: true }
        );

        if (!articuloActualizado) {
            // Borrar archivo si no se puede actualizar el artículo
            await new Promise((resolve, reject) => {
                fs.unlink(req.file.path, (error) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve();
                    }
                });
            });
            
            return res.status(404).json({
                status: "error",
                mensaje: "Artículo no encontrado"
            });
        }

        return res.status(200).json({
            status: "success",
            mensaje: "Imagen subida correctamente",
            articulo: articuloActualizado,
            archivo: {
                nombre_original: archivo,
                nombre_guardado: nombreImagen,
                extension: archivo_extension,
                ruta: `imagenes/articulos/${nombreImagen}`
            }
        });
        
    } catch (error) {
        // Intentar borrar el archivo si hay error
        if (req.file) {
            try {
                fs.unlinkSync(req.file.path);
            } catch (unlinkError) {
                console.log("Error al borrar archivo:", unlinkError);
            }
        }
        
        return res.status(500).json({
            status: "error",
            mensaje: "Error en el servidor al subir la imagen"
        });
    }
};

const subirImagenes = async (req, res) => {
    try {
        // Verificar que se subieron archivos
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                status: "error",
                mensaje: "No se subieron archivos"
            });
        }

        const articuloId = req.params.id;
        const imagenesSubidas = [];
        const errores = [];

        // Procesar cada archivo
        for (let i = 0; i < req.files.length; i++) {
            const file = req.files[i];
            
            // Validar extensión
            let archivo_split = file.originalname.split(".");
            let archivo_extension = archivo_split[archivo_split.length - 1].toLowerCase();

            if (archivo_extension !== "png" && archivo_extension !== "jpg" &&
                archivo_extension !== "jpeg" && archivo_extension !== "gif") {
                
                // Borrar archivo inválido
                try {
                    fs.unlinkSync(file.path);
                } catch (unlinkError) {
                    console.log("Error al borrar archivo:", unlinkError);
                }
                
                errores.push(`${file.originalname}: formato no válido`);
                continue;
            }

            // Agregar imagen válida
            imagenesSubidas.push({
                nombre: file.filename,
                ruta: `imagenes/articulos/${file.filename}`,
                original: file.originalname
            });
        }

        // Si no hay imágenes válidas
        if (imagenesSubidas.length === 0) {
            return res.status(400).json({
                status: "error",
                mensaje: "No se subieron imágenes válidas",
                errores: errores
            });
        }

        // Actualizar el artículo con las nuevas imágenes
        const articuloActualizado = await Articulo.findOneAndUpdate(
            { _id: articuloId },
            { 
                $push: { 
                    imagenes: { $each: imagenesSubidas } 
                }
            },
            { new: true }
        );

        if (!articuloActualizado) {
            // Borrar archivos si no se puede actualizar el artículo
            imagenesSubidas.forEach(img => {
                try {
                    fs.unlinkSync(`./imagenes/articulos/${img.nombre}`);
                } catch (unlinkError) {
                    console.log("Error al borrar archivo:", unlinkError);
                }
            });
            
            return res.status(404).json({
                status: "error",
                mensaje: "Artículo no encontrado"
            });
        }

        return res.status(200).json({
            status: "success",
            mensaje: `${imagenesSubidas.length} imágenes subidas correctamente`,
            articulo: articuloActualizado,
            imagenes_subidas: imagenesSubidas,
            errores: errores.length > 0 ? errores : null
        });
        
    } catch (error) {
        // Intentar borrar los archivos si hay error
        if (req.files) {
            req.files.forEach(file => {
                try {
                    fs.unlinkSync(file.path);
                } catch (unlinkError) {
                    console.log("Error al borrar archivo:", unlinkError);
                }
            });
        }
        
        return res.status(500).json({
            status: "error",
            mensaje: "Error en el servidor al subir las imágenes"
        });
    }
};

// Eliminar imagen específica de un artículo
const eliminarImagen = async (req, res) => {
    try {
        const articuloId = req.params.id;
        const imagenNombre = decodeURIComponent(req.params.imagenNombre); // Decodificar caracteres especiales

        console.log('Eliminando imagen:', { articuloId, imagenNombre }); // Debug

        if (!articuloId || !imagenNombre) {
            console.log('Faltan parámetros:', { articuloId, imagenNombre });
            return res.status(400).json({
                status: "error",
                mensaje: "Faltan parámetros requeridos"
            });
        }

        // Buscar el artículo
        const articulo = await Articulo.findById(articuloId);
        
        if (!articulo) {
            console.log('Artículo no encontrado:', articuloId);
            return res.status(404).json({
                status: "error",
                mensaje: "Artículo no encontrado"
            });
        }

        console.log('Artículo encontrado:', articulo.titulo);
        console.log('Imágenes actuales:', articulo.imagenes?.map(img => img.nombre) || []);

        // Buscar la imagen en el array
        const imagenIndex = articulo.imagenes ? 
            articulo.imagenes.findIndex(img => img.nombre === imagenNombre) : -1;
        
        if (imagenIndex === -1) {
            console.log('Imagen no encontrada en el artículo:', imagenNombre);
            return res.status(404).json({
                status: "error",
                mensaje: "Imagen no encontrada en el artículo"
            });
        }

        console.log('Imagen encontrada en índice:', imagenIndex);

        // Eliminar el archivo físico
        try {
            const rutaArchivo = `./imagenes/articulos/${imagenNombre}`;
            console.log('Intentando eliminar archivo:', rutaArchivo);
            fs.unlinkSync(rutaArchivo);
            console.log('Archivo eliminado exitosamente');
        } catch (unlinkError) {
            console.log("Advertencia: Error al borrar archivo físico:", unlinkError);
            // Continuar aunque el archivo no se pueda eliminar
        }

        // Eliminar la imagen del array
        articulo.imagenes.splice(imagenIndex, 1);
        
        // Guardar el artículo actualizado
        await articulo.save();

        console.log('Imagen eliminada del artículo exitosamente');

        return res.status(200).json({
            status: "success",
            mensaje: "Imagen eliminada correctamente",
            articulo: articulo
        });

    } catch (error) {
        console.error("Error al eliminar imagen:", error);
        return res.status(500).json({
            status: "error",
            mensaje: "Error en el servidor al eliminar la imagen",
            error: error.message
        });
    }
};

module.exports = {
    prueba,
    curso,
    crear,
    listar,
    uno,
    borrar,
    editar,
    subir,
    subirImagenes,
    eliminarImagen
}
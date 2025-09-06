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

//Cargo las rutas
app.use("/api", rutas_articulo);

//Rutas de prueba hardcodeadas
app.get("/probando", (req, res) => {
    console.log("Se ha ejecutado el endpoint probando");

    return res.status(200).json([{
        curso: "Master en React",
        autor: "Carlos Arias",
        url: "www.stscloud.com.gt"
    },
    {
        curso: "Master en React",
        autor: "Carlos Arias",
        url: "www.stscloud.com.gt"
    },
    ]);
});


app.get("/", (req, res) => {
    console.log("Se ha ejecutado el endpoint de información");

    return res.status(200).json({
        mensaje: "🚀 API REST Blog - Servidor funcionando correctamente",
        version: "1.0.0",
        servidor: "Node.js + Express",
        baseDatos: "MongoDB",
        puerto: 3900,
        frontend: "http://localhost:3900/index.html",
        endpoints: {
            prueba: {
                "GET /probando": "Endpoint de prueba con datos estáticos",
                "GET /api/ruta-de-prueba": "Prueba del controlador de artículos",
                "GET /api/curso": "Información del curso"
            },
            articulos: {
                "POST /api/crear": {
                    descripcion: "Crear un nuevo artículo",
                    body: {
                        titulo: "string (requerido, min 5 caracteres)",
                        contenido: "string (requerido)"
                    }
                },
                "GET /api/listar": "Listar todos los artículos (ordenados por fecha)",
                "GET /api/articulo/:id": "Obtener un artículo específico por ID",
                "PUT /api/actualizar/:id": {
                    descripcion: "Actualizar un artículo existente",
                    body: {
                        titulo: "string (requerido, min 5 caracteres)",
                        contenido: "string (requerido)"
                    }
                },
                "DELETE /api/borrar/:id": "Eliminar un artículo por ID",
                "POST /api/subir-imagen/:id": {
                    descripcion: "Subir imagen para un artículo",
                    body: "form-data con campo 'file0'",
                    formatos: ["PNG", "JPG", "JPEG", "GIF"]
                }
            }
        },
        ejemplos: {
            crear_articulo: {
                url: "POST http://localhost:3900/api/crear",
                headers: { "Content-Type": "application/json" },
                body: {
                    titulo: "Mi primer artículo",
                    contenido: "Este es el contenido de mi artículo"
                }
            },
            listar_articulos: {
                url: "GET http://localhost:3900/api/listar"
            },
            obtener_articulo: {
                url: "GET http://localhost:3900/api/articulo/{ID_DEL_ARTICULO}"
            }
        },
        recursos: {
            frontend: "http://localhost:3900/index.html",
            documentacion: "Ver README.md del proyecto",
            postman: "Importar postman_collection.json",
            repositorio: "Proyecto de desarrollo web UMG"
        }
    });
});

//Crear servidor y escucha de peticiones 
app.listen(puerto, () => {
    console.log("Servidor corriendo en el puerto: " + puerto);
}
)
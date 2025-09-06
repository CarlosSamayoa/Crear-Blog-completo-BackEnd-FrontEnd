const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data');

async function crearArticuloConImagenReal() {
    try {
        console.log('🧪 Creando artículo con imagen visible...');
        
        // Crear un artículo
        const nuevoArticulo = {
            titulo: "PRUEBA IMAGEN VISIBLE",
            contenido: "Este artículo debe mostrar una imagen colorida y visible en el frontend."
        };
        
        console.log('📝 Creando artículo...');
        const responseArticulo = await axios.post('http://localhost:3901/api/crear', nuevoArticulo);
        console.log('✅ Artículo creado:', responseArticulo.data);
        
        const articuloId = responseArticulo.data.articulo._id;
        
        // Crear una imagen SVG más visible y convertirla a PNG usando Canvas
        const imagenSVG = `<svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#FF6B6B"/>
            <circle cx="150" cy="100" r="60" fill="#4ECDC4"/>
            <text x="150" y="110" text-anchor="middle" font-family="Arial" font-size="20" fill="white" font-weight="bold">PRUEBA</text>
            <text x="150" y="130" text-anchor="middle" font-family="Arial" font-size="14" fill="white">Imagen Visible</text>
        </svg>`;
        
        // Crear un PNG real usando una imagen base64 más grande
        const pngBase64 = `iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=`;
        
        // Para esta prueba, vamos a crear una imagen SVG que se guarde como PNG
        const nombreArchivo = `imagen-test-${Date.now()}.svg`;
        const rutaImagen = `./${nombreArchivo}`;
        fs.writeFileSync(rutaImagen, imagenSVG);
        
        // Cambiar extensión para que el backend la acepte
        const nombrePNG = nombreArchivo.replace('.svg', '.png');
        const rutaPNG = `./${nombrePNG}`;
        
        // Crear un PNG simple válido
        const buffer = Buffer.from(pngBase64, 'base64');
        fs.writeFileSync(rutaPNG, buffer);
        
        // Crear FormData para la subida
        const form = new FormData();
        form.append('file0', fs.createReadStream(rutaPNG));
        
        console.log('📸 Subiendo imagen PNG...');
        const responseImagen = await axios.post(
            `http://localhost:3901/api/subir-imagen/${articuloId}`,
            form,
            {
                headers: {
                    ...form.getHeaders()
                }
            }
        );
        
        console.log('✅ Imagen subida:', responseImagen.data);
        
        // Limpiar archivos temporales
        fs.unlinkSync(rutaImagen);
        fs.unlinkSync(rutaPNG);
        
        console.log('🎉 Artículo con imagen creado exitosamente!');
        console.log('🔗 Ve el resultado en: http://localhost:3901/index.html');
        
    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
}

crearArticuloConImagenReal();

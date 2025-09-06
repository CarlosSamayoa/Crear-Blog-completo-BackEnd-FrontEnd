// Script para probar la subida de imágenes
const FormData = require('form-data');
const fs = require('fs');
const axios = require('axios');

const probarSubidaImagen = async () => {
    try {
        console.log('🧪 Probando subida de imagen...');
        
        // Primero crear un artículo
        const nuevoArticulo = {
            titulo: "Artículo con imagen de prueba",
            contenido: "Este es un artículo para probar la subida de imágenes."
        };
        
        console.log('📝 Creando artículo...');
        const responseArticulo = await axios.post('http://localhost:3901/api/crear', nuevoArticulo);
        console.log('✅ Artículo creado:', responseArticulo.data);
        
        const articuloId = responseArticulo.data.articulo._id;
        
        // Crear un archivo PNG simple (1x1 pixel transparente)
        const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';
        const buffer = Buffer.from(pngBase64, 'base64');
        const rutaImagen = './imagen-prueba.png';
        fs.writeFileSync(rutaImagen, buffer);
        
        // Crear FormData para la subida
        const form = new FormData();
        form.append('file0', fs.createReadStream(rutaImagen));
        
        console.log('📸 Subiendo imagen...');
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
        
        // Limpiar archivo temporal
        if (fs.existsSync(rutaImagen)) {
            fs.unlinkSync(rutaImagen);
        }
        
        console.log('🎉 Prueba completada exitosamente!');
        
    } catch (error) {
        console.error('❌ Error en la prueba:', error.response?.data || error.message);
    }
};

// Solo ejecutar si axios está disponible
try {
    probarSubidaImagen();
} catch (error) {
    console.log('💡 Para ejecutar este script instala axios: npm install axios');
}

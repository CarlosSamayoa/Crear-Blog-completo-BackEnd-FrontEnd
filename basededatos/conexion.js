const mongoose = require("mongoose");

// Conexión simple para MongoDB local (sin autenticación)
const MONGO_URI = 'mongodb://localhost:27017/mi_blog';

// Conexión con usuario administrador (si tienes configurado)
// const MONGO_URI = 'mongodb://admin:1234@localhost:27017/mi_blog?authSource=admin';

const conexion = async() => {
    try{
        await mongoose.connect(MONGO_URI);
        console.log('✅ Conectado a MongoDB');
        console.log('🔗 Base de datos: mi_blog');
        console.log('📡 URI:', MONGO_URI);
    }catch(error){
        console.error('❌ Error al conectar a MongoDB:', error.message);
        console.log('💡 Sugerencia: Asegúrate de que MongoDB esté corriendo');
        // No terminar el proceso para poder seguir desarrollando
        // throw new Error("No se ha podido conectar a la base de datos");
    }
}

module.exports = {
    conexion
}
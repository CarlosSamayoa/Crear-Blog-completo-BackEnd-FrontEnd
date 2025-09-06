const mongoose = require('mongoose');

const verificarMongoDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/mi_blog');
        console.log('✅ Conectado a MongoDB');
        
        // Listar todas las bases de datos
        const admin = mongoose.connection.db.admin();
        const databases = await admin.listDatabases();
        console.log('📊 Bases de datos disponibles:');
        databases.databases.forEach(db => {
            console.log(`  - ${db.name} (${db.sizeOnDisk} bytes)`);
        });
        
        // Listar colecciones en mi_blog
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log('\n📁 Colecciones en "mi_blog":');
        collections.forEach(col => {
            console.log(`  - ${col.name}`);
        });
        
        // Contar documentos en la colección articulos
        const ArticuloSchema = new mongoose.Schema({
            titulo: String,
            contenido: String,
            fecha: Date,
            imgUrl: String
        });
        const Articulo = mongoose.model('Articulo', ArticuloSchema, 'articulos');
        const count = await Articulo.countDocuments();
        console.log(`\n📄 Documentos en "articulos": ${count}`);
        
        // Obtener algunos documentos
        const articulos = await Articulo.find().limit(5);
        console.log('\n📝 Artículos encontrados:');
        articulos.forEach((art, index) => {
            console.log(`  ${index + 1}. Título: "${art.titulo}"`);
            console.log(`      ID: ${art._id}`);
            console.log(`      Contenido: "${art.contenido}"`);
            console.log(`      Imagen: "${art.imgUrl}"`);
            console.log(`      Fecha: ${art.fecha}`);
            console.log('');
        });
        
        await mongoose.disconnect();
        console.log('\n🔌 Desconectado de MongoDB');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
};

verificarMongoDB();

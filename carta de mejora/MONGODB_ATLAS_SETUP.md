# 🌐 Configuración de MongoDB Atlas

## 📋 Pasos para configurar MongoDB Atlas

### 1. Crear cuenta en MongoDB Atlas
1. Ve a [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Haz clic en "Try Free"
3. Regístrate con tu email o Google/GitHub
4. Verifica tu email

### 2. Crear un nuevo proyecto
1. En el dashboard, haz clic en "New Project"
2. Nombre del proyecto: `blog-api-project`
3. Haz clic en "Next" y luego "Create Project"

### 3. Crear un cluster
1. Haz clic en "Build a Database"
2. Selecciona "FREE" (M0 Sandbox)
3. Selecciona un proveedor cloud (recomendado: AWS)
4. Selecciona una región cercana (ejemplo: US East)
5. Nombre del cluster: `blog-cluster`
6. Haz clic en "Create"

### 4. Configurar seguridad
1. **Crear usuario de base de datos:**
   - Username: `bloguser`
   - Password: `blogpass123` (o genera una automática)
   - Guarda estas credenciales de forma segura

2. **Configurar acceso de red:**
   - Haz clic en "Add IP Address"
   - Selecciona "Add My Current IP Address"
   - O selecciona "Allow Access from Anywhere" (0.0.0.0/0) para desarrollo

### 5. Obtener string de conexión
1. Haz clic en "Connect"
2. Selecciona "Connect your application"
3. Driver: Node.js, Version: 4.1 or later
4. Copia el connection string, debería verse así:
   ```
   mongodb+srv://bloguser:blogpass123@blog-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 6. Configurar variables de entorno (recomendado)
Crea un archivo `.env` en la raíz del proyecto:

```env
# MongoDB Atlas Configuration
MONGODB_URI=mongodb+srv://bloguser:blogpass123@blog-cluster.xxxxx.mongodb.net/mi_blog?retryWrites=true&w=majority
PORT=3900
NODE_ENV=development
```

### 7. Instalar dotenv
```bash
npm install dotenv
```

### 8. Configuración final
Tu string de conexión completo será:
```
mongodb+srv://bloguser:blogpass123@blog-cluster.xxxxx.mongodb.net/mi_blog?retryWrites=true&w=majority
```

Reemplaza:
- `bloguser` por tu username
- `blogpass123` por tu password
- `xxxxx` por tu cluster específico
- `mi_blog` es el nombre de tu base de datos

### ⚠️ Notas importantes:
- Guarda tus credenciales de forma segura
- No subas el archivo `.env` a repositorios públicos
- El tier gratuito tiene límites de 512MB de almacenamiento
- Perfecto para desarrollo y pruebas

### 🔧 Troubleshooting común:
- Si no puedes conectar, verifica la configuración de IP
- Asegúrate de que el usuario tenga permisos de lectura/escritura
- Verifica que el string de conexión esté correcto
- Si usas caracteres especiales en la password, encódalos en URL

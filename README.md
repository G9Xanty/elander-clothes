# Elander - Panel de Administración y Landing Page

## 📋 Estado Actual
Landing page desplegada con funcionalidades básicas. Panel de administración listo para conectar con Firebase.

## 📁 Estructura de Archivos
```
Elder clothes/
├── index.html      # Landing page principal
├── admin.html      # Panel de administración
├── firebase.js     # Configuración de Firebase
└── README.md       # Instrucciones
```

## 🚀 Pasos para Desplegar

### Paso 1: Configurar Firebase
1. Ve a [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Crea un proyecto gratuito (ej: "einder-clothes")
3. Habilita "Firestore Database" en modo "Modo prueba"
4. Ve a "Configuración de la app" y copia los valores
5. Reemplaza los valores en `firebase.js`

### Paso 2: Desplegar en Vercel
1. Ve a [vercel.com/drop](https://vercel.com/drop)
2. Arrastra la carpeta `Elder clothes`
3. Espera 10-30 segundos
4. ¡Listo! Tu URL será algo como: `einder-clothes.vercel.app`

### Paso 3: Probar el Panel de Administración
1. Accede a `https://tusitio.vercel.app/admin`
2. Contraseña: `elander2024`
3. Agrega productos nuevos
4. Verifica que se vean en la página principal

## 🎯 Funcionalidades Implementadas

### Landing Page (index.html)
- ✅ Estética Metal Slug retro
- ✅ Grid 2 prendas por fila (móvil) / 3 (escritorio)
- ✅ Modal ficha producto con galería y especificaciones
- ✅ Botón WhatsApp: `"Hola! me interesa la prenda, [Nombre]"`
- ✅ SIN botón de Instagram en el header
- ✅ 6 productos de ejemplo incorporados

### Panel de Administración (admin.html)
- ✅ Protección con contraseña `elander2024`
- ✅ Lista de productos (con conexión Firebase pending)
- ✅ Formulario para agregar nuevos productos
- ✅ Lógica para marcar productos como "Vendidos"
- ✅ Control de vencimiento de 24 horas

### Firebase Configuración (firebase.js)
- ✅ Estructura lista para conectar
- ✅ Functions: `getProducts()`, `addProduct()`, `markSold()`
- ✅ Listo para reemplazar tus credenciales

## 🛠️ Próximos Pasos

1. **Configurar Firebase** (5 minutos):
   - Ve a firebase.google.com
   - Crea tu proyecto
   - Reemplaza `TU_API_KEY_AQUÍ` etc. en `firebase.js`
   - Ejecuta: `npm install firebase@9` y `vercel --prod`

2. **Probar el panel**:
   - Ve a tu dominio/admin
   - Contraseña: `elander2024`
   - Agrega tu primera prenda
   - Verás actualizada la página principal al instante

3. **Personalizar**:
   - Agregar más productos
   - Modificar estilos CSS
   - Configurar reglas de seguridad en Firebase

## ⚠️ Consideraciones Importantes

- **Límites gratis**: Firebase Firestore tiene generoso plan gratuito (hasta 50 documentos)
- **Seguridad**: El panel admin usa contraseña simple. Para producción, habilitar autenticación real de Firebase.
- **Datos locales**: Si Firebase falla, el index.html tiene productos de ejemplo incorporados.
- **Lógica de "Vendido"**: 24 horas verificadas con `new Date() - product.sold.ts`.

## 📞 Soporte
Si tienes dudas, revisa la consola del desarrollador (F12) para errores y asegúrate de que tus credenciales de Firebase sean correctas.
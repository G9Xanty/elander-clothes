// CONFIGURACIÓN DE FIREBASE
// 1. Ve a https://console.firebase.google.com/
// 2. Crea un proyecto gratuito (ej: "einder-clothes")
// 2. Ve a "Build" -> "Firestore Database" -> "Crear base de datos"
// 3. Selecciona modo "Modo prueba"
// 4. Copia tu configuración desde la sección "Configuración de la app"
// 5. Reemplaza los valores abajo

// Tu configuración de Firebase (reemplaza los valores entre comillas)
const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUÍ",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO_ID",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Exportar Firestore para usar en otros módulos
const db = firebase.firestore();

// Helper functions for admin panel
async function getProducts() {
  const snapshot = await db.collection('products').get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

async function addProduct(data) {
  await db.collection('products').add(data);
}

async function markSold(productId) {
  await db.collection('products').doc(productId).update({ sold: firebase.firestore.FieldValue.serverTimestamp() });
}

// Para usar en el admin.html:
// const db = firebase.firestore();
// getProducts().then(products => { /* mostrar en UI */ });
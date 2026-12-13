// CONFIGURACIÓN DE FIREBASE v9 (Modular)
// 1. Ve a https://console.firebase.google.com/
// 2. Crea un proyecto gratuito (ej: "einder-clothes")
// 3. Ve a "Build" -> "Firestore Database" -> "Crear base de datos"
// 4. Selecciona modo "Modo prueba"
// 5. Ve a Configuración de la app (icono de engranaje) -> "Aplicar Firebase a tu app web"
// 6. Copia el objeto de configuración que aparece y pégalo abajo

// TU CONFIGURACIÓN DE FIREBASE - REEMPLAZA los valores de abajo con los tuyos:
const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUÍ",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO_ID",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};

// INICIALIZACIÓN FIREBASE v9 (modular)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-firestore.js";

initializeApp(firebaseConfig);
export const db = getFirestore();

// ===== FUNCIONES PARA GESTIONAR PRODUCTOS EN FIRESTORE =====

// 1. Obtener todos los productos ordenados por fecha (los más nuevos primero)
export async function getProducts() {
  try {
    const productsCollection = collection(db, "products");
    const query = query(productsCollection, orderBy("timestamp", "desc"));
    const snapshot = await getDocs(query);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      // Formatear fecha de venta si existe
      ...(doc.data().sold && {
        sold: {
          ts: doc.data().sold.toDate ? doc.data().sold.toDate() : new Date(doc.data().sold),
          formatted: formatVentaFecha(doc.data().sold)
        }
      })
    }));
  } catch (error) {
    console.error("Error al obtener productos:", error);
    return [];
  }
}

// 2. Agregar un nuevo producto
export async function addProduct(data) {
  try {
    await addDoc(collection(db, "products"), {
      ...data,
      timestamp: serverTimestamp(),
      sold: null
    });
  } catch (error) {
    console.error("Error al agregar producto:", error);
    throw error;
  }
}

// 3. Marcar un producto como vendido
export async function markSold(productId) {
  try {
    const productRef = doc(db, "products", productId);
    const now = new Date();
    await updateDoc(productRef, {
      sold: {
        ts: now,
        formatted: formatVentaFecha(now)
      }
    });
  } catch (error) {
    console.error("Error al marcar como vendido:", error);
    throw error;
  }
}

// Helper: Formatear fecha de venta en formato legible
function formatVentaFecha(fecha) {
  const date = typeof fecha === "object" ? fecha : new Date(fecha);
  return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()} ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
}

// Helper: Verificar si está vendido (menos de 24 horas)
export function estaVendidoHoy(producto) {
  if (!producto.sold || !producto.sold.ts) return false;
  const diff = new Date() - new Date(producto.sold.ts);
  return diff < 24 * 60 * 60 * 1000; // Menos de 24 horas en milisegundos
}

// Helper: Obtener tiempo restante si está vendido
export function tiempoRestanteVenta(producto) {
  if (!producto.sold || !producto.sold.ts) return null;
  const diff = new Date() - new Date(producto.sold.ts);
  const horas = Math.floor(diff / (1000 * 60 * 60));
  const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return {
    horas,
    minutos,
    texto: horas > 0 ? `${horas}h ${minutos}m` : `${minutos}m`
  };
}

// Exportar helpers útiles para el HTML
export { formatVentaFecha, estaVendidoHoy, tiempoRestanteVenta };
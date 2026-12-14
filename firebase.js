// ============================================================
// firebase.js — Conexión a Firebase Firestore + CRUD de "prendas"
// ============================================================
// ⚠️ IMPORTANTE: reemplaza los valores "PEGA_..." por el objeto
// firebaseConfig real de tu proyecto.
// Consola Firebase > Configuración del proyecto > Tus apps > Web.
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/9.6.0/firebase-firestore.js";

// 👇 PEGA AQUÍ TU OBJETO firebaseConfig REAL
const firebaseConfig = {
  apiKey: "AIzaSyAKhG2EMmQxfX5zgQAOobjB4HLkztb_NRQ",
  authDomain: "elander-closet.firebaseapp.com",
  projectId: "elander-closet",
  storageBucket: "elander-closet.firebasestorage.app",
  messagingSenderId: "149810082902",
  appId: "1:149810082902:web:921cfb15454f85229bb7f7",
  measurementId: "G-RDRCPMQDJY"
};

const configurado = !Object.values(firebaseConfig).some((v) =>
  String(v).startsWith("PEGA_")
);

export const firebaseConfigurado = configurado;
export const COLECCION = "prendas";

let app = null;
export let db = null;

if (configurado) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

function asegurarConfig() {
  if (!db) {
    throw new Error(
      "Firebase no está configurado. Pega tu firebaseConfig real en firebase.js."
    );
  }
}

// Convierte un Timestamp de Firestore (o string/Date) a Date
function aFecha(valor) {
  if (!valor) return null;
  if (typeof valor.toDate === "function") return valor.toDate();
  const d = new Date(valor);
  return Number.isNaN(d.getTime()) ? null : d;
}

// ============================================================
// CREAR
// ============================================================
export async function addPrenda(prenda) {
  asegurarConfig();

  const nombre = (prenda.nombre || "").trim();
  const precioTexto = String(prenda.precio ?? "").trim();
  const soloNumero = precioTexto.replace(/[^\d]/g, "");
  const precio = Number(soloNumero);
  if (!nombre || !soloNumero || !Number.isFinite(precio)) {
    throw new Error("Nombre y precio son obligatorios.");
  }

  const fotos = Array.isArray(prenda.fotos)
    ? prenda.fotos.filter((u) => typeof u === "string" && u.trim()).slice(0, 4)
    : [];

  const ref = await addDoc(collection(db, COLECCION), {
    nombre,
    precio: Math.round(precio),
    talla: (prenda.talla || "").trim(),
    marca: (prenda.marca || "").trim(),
    detalles: (prenda.detalles || "").trim(),
    fotos,
    vendido: false,
    fechaVenta: null,
    creado: serverTimestamp()
  });

  return ref.id;
}

// ============================================================
// LEER
// ============================================================
export async function getPrendas() {
  asegurarConfig();

  const snap = await getDocs(collection(db, COLECCION));
  const lista = snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      ...data,
      fechaVenta: aFecha(data.fechaVenta)
    };
  });

  // Disponibles primero; luego las vendidas más recientes.
  lista.sort((a, b) => {
    if (!!a.vendido !== !!b.vendido) return a.vendido ? 1 : -1;
    const fa = a.fechaVenta ? a.fechaVenta.getTime() : 0;
    const fb = b.fechaVenta ? b.fechaVenta.getTime() : 0;
    return fb - fa;
  });

  return lista;
}

// ============================================================
// ACTUALIZAR: marcar como vendido
// ============================================================
export async function marcarVendido(id) {
  asegurarConfig();
  await updateDoc(doc(db, COLECCION, id), {
    vendido: true,
    fechaVenta: serverTimestamp()
  });
}

// ============================================================
// BORRAR
// ============================================================
export async function eliminarPrenda(id) {
  asegurarConfig();
  await deleteDoc(doc(db, COLECCION, id));
}

// ============================================================
// REGLAS DE VISIBILIDAD (24 horas)
// ============================================================
const HORA_MS = 60 * 60 * 1000;

// ¿Se vendió hace menos de 24 horas?
export function estaVendidoHoy(prenda) {
  if (!prenda || !prenda.vendido || !prenda.fechaVenta) return false;
  return Date.now() - prenda.fechaVenta.getTime() < 24 * HORA_MS;
}

// ¿Debe mostrarse en el catálogo?
//  - No vendida: sí.
//  - Vendida hace menos de 24h: sí (con overlay VENDIDO).
//  - Vendida hace 24h o más: no.
export function visibleEnCatalogo(prenda) {
  if (!prenda || !prenda.vendido) return true;
  if (!prenda.fechaVenta) return true;
  return Date.now() - prenda.fechaVenta.getTime() < 24 * HORA_MS;
}

// Horas transcurridas desde la venta (o null)
export function horasDesdeVenta(prenda) {
  if (!prenda || !prenda.fechaVenta) return null;
  return (Date.now() - prenda.fechaVenta.getTime()) / HORA_MS;
}

export { aFecha };

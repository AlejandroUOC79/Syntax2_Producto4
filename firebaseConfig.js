import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getDatabase, connectDatabaseEmulator } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBq5wShYV-RRXaY-EWza-DoMZFiJR9Jxgw",
  authDomain: "uocproducto4syntax2.firebaseapp.com", 
  projectId: "uocproducto4syntax2",                 
  storageBucket: "uocproducto4syntax2.firebasestorage.app",
  messagingSenderId: "681589601697",
  appId: "1:681589601697:web:2bfc784f3b2bcc87b247e0"
};

// Inicializamos la aplicación de Firebase
const app = initializeApp(firebaseConfig);

// 1. Exportación de Firestore 
export const db = getFirestore(app);

// 2. Inicialización y exportación de la Realtime Database
export const rtdb = getDatabase(app);

// Forzamos a la app móvil a conectarse al emulador local (Puerto 9000)
connectDatabaseEmulator(rtdb, "localhost", 9000);
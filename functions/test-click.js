const { initializeApp } = require("firebase/app");
const { getDatabase, ref, push, set, connectDatabaseEmulator } = require("firebase/database");

// Configuración idéntica a tu proyecto local
const firebaseConfig = {
  projectId: "uocproducto4syntax2",
  databaseURL: "http://127.0.0.1:9000?ns=uocproducto4syntax2"
};

const app = initializeApp(firebaseConfig);
const rtdb = getDatabase(app);

// Forzamos la conexión directa al puerto 9000 de tu Mac Mini
connectDatabaseEmulator(rtdb, "127.0.0.1", 9000);

async function simularClickJugador() {
  console.log("🚀 Simulando pulsación de tarjeta de jugador en la app móvil...");
  try {
    const notificacionesRef = ref(rtdb, 'notificaciones');
    const nuevaNotificacionRef = push(notificacionesRef);
    
    await set(nuevaNotificacionRef, {
      jugadorConsultado: "Michael Jordan (Prueba de Integración)",
      timestamp: Date.now()
    });
    
    console.log("✅ Datos inyectados con éxito en la Realtime Database local.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error en la simulación:", error);
    process.exit(1);
  }
}

simularClickJugador();
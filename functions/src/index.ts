import { onValueWritten, onValueUpdated } from "firebase-functions/v2/database";
import * as admin from "firebase-admin";

admin.initializeApp();

export const enviarNotificacionPush = onValueWritten("/notificaciones/{id}", async (event) => {
  const payload = {
    topic: "usuarios", // 👈 Indicamos el topic directamente aquí en la v2
    notification: {
      title: "Actualización de la Base de Datos",
      body: "Se ha producido un cambio o nueva escritura en el sistema.",
    }
  };

  try {
    // Método moderno unificado de Firebase Admin SDK v13+
    const response = await admin.messaging().send(payload);
    console.log("Notificación push enviada con éxito:", response);
  } catch (error) {
    console.error("Error al enviar la notificación push:", error);
  }
});

// 2. EVENTO ONUPDATE (onValueUpdated en v2)
// Se dispara ÚNICAMENTE cuando un dato ya existente es modificado
export const enviarNotificacionPorActualizacion = onValueUpdated("/notificaciones/{id}", async (event) => {
  const payload = {
    topic: "usuarios",
    notification: {
      title: "Actualización de la Base de Datos",
      body: "Un registro existente ha sido modificado.",
    }
  };

  try {
    const response = await admin.messaging().send(payload);
    console.log("Push de actualización enviado:", response);
  } catch (error) {
    console.error("Error en actualización:", error);
  }
});
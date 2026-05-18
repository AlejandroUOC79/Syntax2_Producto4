import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { TouchableOpacity, Text, View, Alert } from "react-native";

// 1. IMPORTACIONES DE FIREBASE
import firebase from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';

/* 2. INICIALIZACIÓN FORZADA CON CREDENCIALES DIRECTAS
if (firebase.apps.length === 0) {
  try {
    firebase.initializeApp({
      projectId: "uocproducto4syntax2", 
      appId: "1:342413789711:android:326088747f0e1cd00d717a", // <-- Aquí pon tu App ID real
      apiKey: "AIzaSyCYYHBgasxj6R9JgZSXGldxGFjYB6-CXhI",   // <-- Aquí pon tu API Key real
      messagingSenderId: "342413789711"                 // <-- Aquí pon tu Sender ID real
    });
    console.log("¡Firebase inicializado a la fuerza en BasketTech!");
  } catch (error) {
    console.log("Error en inicialización forzada:", error);
  }
}*/
// 2. INICIALIZACIÓN LIMPIA Y DIRECTA (Android lee automáticamente el google-services.json nativo)
if (firebase.apps.length === 0) {
  firebase.initializeApp();
}


import Inicio from "./src/screens/HomeScreen";
import Detalle from "./src/screens/Detalle";
import Reproductor from "./src/screens/Reproductor";

const Stack = createStackNavigator();

    // Configuración de Firebase (reemplaza con tus propias credenciales)

export default function App() {

    useEffect(() => {
      // 1. Solicitar permisos para notificaciones
      const requestUserPermission = async () => {
        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (enabled) {
          console.log('Estatus de autorización:', authStatus);
          getFcmToken();
        }
    };

    // 2. Obtener el Token del dispositivo
      const getFcmToken = async () => {
            try {
              const fcmToken = await messaging().getToken();
              if (fcmToken) {
                console.log('Tu Token de Firebase para Alejandro:', fcmToken);
              }
            } catch (error) {
              console.log("Error al obtener el token:", error);
            }
          };

    requestUserPermission();

      // 3. OYENTE 1: Aplicación en primer plano (Foreground)
      // PONEMOS EL LLAMADO A messaging() AQUÍ ADENTRO, DONDE ES SEGURO
      const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
        Alert.alert(
          remoteMessage.notification?.title || 'Nueva Notificación (BasketTech)',
          remoteMessage.notification?.body || 'Has recibido un mensaje nuevo'
        );
      });

      // 4. OYENTE 2: Aplicación en segundo plano (Background)
      const unsubscribeNotificationOpened = messaging().onNotificationOpenedApp(remoteMessage => {
        console.log('La app se abrió desde segundo plano por una notificación:', remoteMessage.notification);
      });

      // 5. OYENTE 3: Aplicación cerrada por completo (Quit state)
      messaging()
        .getInitialNotification()
        .then(remoteMessage => {
          if (remoteMessage) {
            console.log('La app se abrió estando cerrada gracias a una notificación:', remoteMessage.notification);
          }
        });

    // Limpieza de los receptores cuando el componente se desmonte
    return () => {
      unsubscribeOnMessage();
      unsubscribeNotificationOpened();
    };
  }, []);

  return (
    <NavigationContainer style={{ backgroundColor: "#00000000", height: 300 }}>
      <Stack.Navigator
        screenOptions={({ navigation }) => ({
          headerMode: "float",
          headerTransparent: true,
          headerBackground: () => (
            <View
              style={{
                backgroundColor: "#e69520",
                flex: 1,
                borderBottomLeftRadius: 15,
                borderBottomRightRadius: 15,
                height: 100,
                elevation: 5,
                shadowColor: "#000",
                shadowOpacity: 0.3,
                shadowOffset: { width: 0, height: 2 },
              }}
            />
          ),
          headerTintColor: "#fff",
          headerTitleAlign: "center",
          headerShown: true, 
          headerRight: () => (
            <TouchableOpacity
              onPress={() => navigation.navigate("Inicio")}
              style={{ marginRight: 15 }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>Inicio</Text>
            </TouchableOpacity>
          ),
        })}
      >
        <Stack.Screen
          name="Inicio"
          component={Inicio}
          options={{ title: "BasketTech - Retos" }}
        />
        <Stack.Screen
          name="Detalle"
          component={Detalle}
          options={{ title: "Detalle del Jugador" }}
        />
        <Stack.Screen
          name="Reproductor"
          component={Reproductor}
          options={{ title: "Vídeo Highlights" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
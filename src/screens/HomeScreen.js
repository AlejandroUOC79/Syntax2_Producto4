import React, { useState, useEffect } from 'react';
import { FlatList, View, Text, Image, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { collection, getDocs } from "firebase/firestore";
// 1. Importamos tanto 'db' (Firestore) como 'rtdb' (Realtime Database) desde tu configuración
import { db, rtdb } from '../../firebaseConfig'; 
// 2. Importamos los métodos necesarios para escribir en la Realtime Database
import { ref, push, set } from "firebase/database"; 

const BasketTechApp = ({ navigation }) => { 
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = {
    primary: '#7c4dff',
    accent: '#e69520',
    background: '#0000002d',
    borde: '#f8f9fa',
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "jugadores"));
      const playersList = querySnapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id,
      }));
      setPlayers(playersList);
      setLoading(false);
    } catch (error) {
      console.error("Error al buscar:", error); 
      setLoading(false);
    }
  };

  // 3. Creamos una función para manejar el click, guardar en RTDB y luego navegar
  const handlePlayerPress = async (player) => {
    try {
      // Indicamos la ruta '/notificaciones' en el emulador local
      const notificacionesRef = ref(rtdb, 'notificaciones');
      // Generamos una nueva clave única (un nuevo ID) dentro de ese nodo
      const nuevaNotificacionRef = push(notificacionesRef);
      
      // Escribimos los datos que activarán tu Cloud Function local
      await set(nuevaNotificacionRef, {
        jugadorConsultado: player.nombre,
        timestamp: Date.now()
      });
      console.log("Evento de notificación registrado en el emulador local.");
    } catch (error) {
      console.error("Error al escribir en Realtime Database:", error);
    } finally {
      // Haya ido bien o mal la escritura, navegamos al detalle para no romper la experiencia
      navigation.navigate('Detalle', { player });
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: COLORS.borde }]}
      // 4. Cambiamos la llamada directa por nuestra nueva función manejadora
      onPress={() => handlePlayerPress(item)} 
    >
      <Image source={{ uri: item.img }} style={styles.image} />
      <Text style={[styles.name, { color: COLORS.primary }]}>{item.nombre}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 50 }}>
        <ActivityIndicator size="large" color="#7c4dff" />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <FlatList
        data={players}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 5, paddingVertical: 100 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, borderRadius: 15, overflow: 'hidden', borderWidth: 1, borderColor: "#8a8a8a", marginHorizontal: 10 },
  image: { width: 100, height: 100 },
  name: { marginLeft: 20, fontSize: 20, fontWeight: 'bold' }
});

export default BasketTechApp;
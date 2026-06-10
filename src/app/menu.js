import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Menu() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.perfil}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
          }}
          style={styles.foto}
        />

        <Text style={styles.nombre}>
          {auth.currentUser?.email?.split("@")[0]}
        </Text>

        <Text style={styles.correo}>{auth.currentUser?.email}</Text>
      </View>

      <TouchableOpacity
        style={styles.opcion}
        onPress={() => router.push("/inicio")}
      >
        <Text style={styles.texto}>🏠 Inicio</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.opcion}
        onPress={() => router.push("/categorias")}
      >
        <Text style={styles.texto}>📦 Categorías</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.opcion}
        onPress={() => router.push("/agregarproducto")}
      >
        <Text style={styles.texto}>➕ Agregar Producto</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.opcion}
        onPress={() => router.push("/ajustes")}
      >
        <Text style={styles.texto}>⚙ Ajustes</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.salir}
        onPress={async () => {
          try {
            await signOut(auth);

            Alert.alert("Sesión cerrada", "Hasta pronto");

            router.replace("/");
          } catch (error) {
            Alert.alert("Error", "No se pudo cerrar sesión");
          }
        }}
      >
        <Text style={styles.textoSalir}>🚪 Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F9",
    paddingTop: 60,
  },

  perfil: {
    alignItems: "center",
    marginBottom: 40,
  },

  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  nombre: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
  },

  correo: {
    color: "gray",
  },

  opcion: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 18,
    borderRadius: 12,
  },

  texto: {
    fontSize: 18,
    fontWeight: "600",
  },

  salir: {
    backgroundColor: "#DC2626",
    margin: 20,
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },

  textoSalir: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

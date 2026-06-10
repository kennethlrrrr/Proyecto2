import { useEffect, useState } from "react";

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { doc, getDoc } from "firebase/firestore";

import { signOut } from "firebase/auth";

import { auth, db } from "../firebase";

import { useRouter } from "expo-router";

export default function Ajustes() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");

  const [correo, setCorreo] = useState("");

  useEffect(() => {
    cargarUsuario();
  }, []);

  const cargarUsuario = async () => {
    try {
      const uid = auth.currentUser.uid;

      const consulta = await getDoc(doc(db, "usuarios", uid));

      if (consulta.exists()) {
        setNombre(consulta.data().nombre);

        setCorreo(consulta.data().correo);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const cerrarSesion = async () => {
    await signOut(auth);

    router.replace("/");
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
          }}
          style={styles.foto}
        />

        <Text style={styles.nombre}>{nombre}</Text>

        <Text style={styles.correo}>{correo}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.titulo}>Cuenta</Text>

        <TouchableOpacity style={styles.opcion}>
          <Text style={styles.texto}>👤 Editar perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.opcion}>
          <Text style={styles.texto}>🔒 Seguridad</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.titulo}>Estadísticas</Text>

        <TouchableOpacity style={styles.opcion}>
          <Text style={styles.texto}>📦 Productos agregados</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.opcion}>
          <Text style={styles.texto}>📄 Reportes generados</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.titulo}>Aplicación</Text>

        <TouchableOpacity style={styles.opcion}>
          <Text style={styles.texto}>🌙 Tema oscuro</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.opcion}>
          <Text style={styles.texto}>ℹ Acerca de StoreApp</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.botonCerrar} onPress={cerrarSesion}>
        <Text style={styles.textoCerrar}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  header: {
    alignItems: "center",
    padding: 30,
    backgroundColor: "#2563EB",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  nombre: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFF",
  },

  correo: {
    color: "#E5E7EB",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#FFF",
    margin: 15,
    borderRadius: 20,
    padding: 15,
    elevation: 5,
  },

  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  opcion: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },

  texto: {
    fontSize: 16,
  },

  botonCerrar: {
    backgroundColor: "#DC2626",
    margin: 20,
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },

  textoCerrar: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 18,
  },
});

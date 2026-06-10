import { useState } from "react";

import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";

import { auth, db } from "../firebase";

import { useRouter } from "expo-router";

export default function Registro() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const registrar = async () => {
    alert("Entró a registrar");

    if (nombre === "" || correo === "" || password === "") {
      alert("Completa todos los campos");
      return;
    }

    try {
      alert("Intentando crear usuario");

      const usuario = await createUserWithEmailAndPassword(
        auth,
        correo,
        password,
      );

      alert("Usuario creado");

      await setDoc(doc(db, "usuarios", usuario.user.uid), {
        nombre,
        correo,
        uid: usuario.user.uid,
      });

      alert("Guardado en Firestore");

      Alert.alert("Éxito", "Cuenta creada correctamente");

      router.replace("/");
    } catch (error) {
      console.log(error);

      alert(error.code + "\n" + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Crear Cuenta </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Correo"
        value={correo}
        onChangeText={setCorreo}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.boton} onPress={registrar}>
        <Text style={styles.textoBoton}>Crear Cuenta </Text>{" "}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    width: "100%",
    maxWidth: 320,
    height: 55,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 10,
  },

  boton: {
    width: "100%",
    maxWidth: 320,
    height: 55,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },

  textoBoton: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});

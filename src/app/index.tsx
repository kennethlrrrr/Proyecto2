import { useState } from "react";

import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";

import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "expo-router";
import { auth } from "../firebase";

export default function Login() {
  const router = useRouter();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const iniciarSesion = async () => {
    if (!correo || !password) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, correo, password);
      Alert.alert("¡Bienvenido!", "Inicio de sesión correcto");
      router.replace("/inicio");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        {/* Título centrado justo arriba del formulario */}
        <View style={styles.header}>
          <Text style={styles.title}>🛒 Aplicación de la tienda</Text>
          <Text style={styles.subtitle}>Inicia sesión para continuar</Text>
        </View>

        <View style={styles.formContainer}>
          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            value={correo}
            onChangeText={setCorreo}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.boton} onPress={iniciarSesion}>
            <Text style={styles.textoBoton}>Iniciar Sesión</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botonRegistro}
            onPress={() => router.push("/registro")}
          >
            <Text style={styles.textoBotonRegistro}>Crear Cuenta</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A132F",
  },
  keyboardView: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#94A3B8",
    marginTop: 8,
    textAlign: "center",
  },
  formContainer: {
    alignItems: "center",
  },
  input: {
    width: "100%",
    maxWidth: 320,
    height: 55,
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 18,
    color: "#1E2937",
  },
  boton: {
    width: "100%",
    maxWidth: 320,
    height: 55,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    marginTop: 10,
  },
  botonRegistro: {
    width: "100%",
    maxWidth: 320,
    height: 55,
    backgroundColor: "#475569",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    marginTop: 14,
  },
  textoBoton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 17.5,
  },
  textoBotonRegistro: {
    color: "white",
    fontWeight: "600",
    fontSize: 17,
  },
});
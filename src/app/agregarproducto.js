import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
} from "react-native";

import { useRouter } from "expo-router";

import { addDoc, collection } from "firebase/firestore";

import { auth, db } from "../firebase";

export default function AgregarProducto() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState("");
  const [cantidad, setCantidad] = useState("");

  const guardarProducto = async () => {
    if (
      !nombre.trim() ||
      !precio.trim() ||
      !categoria.trim() ||
      !descripcion.trim() ||
      !imagen.trim()
    ) {
      Alert.alert("Campos incompletos", "Completa toda la información");
      return;
    }

    try {
      const uid = auth.currentUser?.uid || "anonimo";

      console.log("Guardando producto...");

      await addDoc(collection(db, "productos"), {
        nombre,
        precio: Number(precio),
        categoria,
        descripcion,
        imagen,
        usuarioId: uid,
        fecha: new Date().toISOString(),
      });

      Alert.alert("Producto guardado", `${nombre} fue agregado correctamente`);

      setNombre("");
      setPrecio("");
      setCategoria("");
      setDescripcion("");
      setImagen("");

      router.replace("/inicio");
    } catch (error) {
      console.log("ERROR FIRESTORE:");
      console.log(error);

      Alert.alert("Error al guardar", error.message || "Ocurrió un error");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Agregar Producto</Text>

      <Text style={styles.subtitulo}>
        Registra nuevos productos en la tienda
      </Text>

      <TextInput
        placeholder="Nombre del producto"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        placeholder="Cantidad"
        keyboardType="numeric"
        style={styles.input}
        value={cantidad}
        onChangeText={setCantidad}
      />

      <TextInput
        placeholder="Precio"
        keyboardType="numeric"
        style={styles.input}
        value={precio}
        onChangeText={setPrecio}
      />

      <TextInput
        placeholder="Categoría"
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
      />

      <TextInput
        placeholder="URL de la imagen"
        style={styles.input}
        value={imagen}
        onChangeText={setImagen}
      />

      <TextInput
        placeholder="Descripción"
        multiline
        value={descripcion}
        onChangeText={setDescripcion}
        style={[styles.input, styles.descripcion]}
      />

      <TouchableOpacity style={styles.boton} onPress={guardarProducto}>
        <Text style={styles.textoBoton}>Guardar Producto</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },

  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
    color: "#111827",
  },

  subtitulo: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 10,
    marginBottom: 30,
    fontSize: 16,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },

  descripcion: {
    height: 120,
    textAlignVertical: "top",
  },

  boton: {
    backgroundColor: "#2563EB",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 40,
  },

  textoBoton: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

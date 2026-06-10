import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import { addDoc, collection } from "firebase/firestore";
import { auth, db } from "../firebase";

export default function Producto() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const { nombre, precio, imagen, categoria, descripcion, cantidad } = params;

  const agregarAlCarrito = async () => {
    try {
      if (!auth.currentUser) {
        Alert.alert("Error", "No hay usuario logueado");
        return;
      }

      const uid = auth.currentUser.uid;

      await addDoc(collection(db, "agregados"), {
        nombre,
        precio: Number(precio),
        categoria,
        imagen,
        descripcion,
        cantidad: Number(cantidad || 1),
        usuarioId: uid,
        fecha: new Date().toISOString(),
      });

      Alert.alert("Listo", `${nombre} fue agregado`);
    } catch (error) {
      console.log(error);
      Alert.alert("Error", error.message);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Detalle</Text>

        <View style={styles.headerDot} />
      </View>

      <View style={styles.imagenPanel}>
        <Image source={{ uri: imagen }} style={styles.imagen} />
      </View>

      <View style={styles.info}>
        <View style={styles.etiqueta}>
          <Text style={styles.etiquetaTexto}>
            {categoria || "Producto tecnologico"}
          </Text>
        </View>

        <Text style={styles.nombre}>{nombre || "Sin nombre"}</Text>

        <View style={styles.precioFila}>
          <Text style={styles.precio}>${precio || "0"}</Text>
          <Text style={styles.cantidad}>Disponible: {cantidad || "1"}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.titulo}>Caracteristicas</Text>
        <Text style={styles.descripcion}>
          {descripcion || "Sin descripcion registrada para este producto."}
        </Text>

        <TouchableOpacity style={styles.boton} onPress={agregarAlCarrito}>
          <Text style={styles.textoBoton}>Agregar al carrito</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101828",
  },

  header: {
    paddingTop: 42,
    paddingHorizontal: 20,
    paddingBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#1D2939",
    justifyContent: "center",
    alignItems: "center",
  },

  backText: {
    color: "#FFFFFF",
    fontSize: 34,
    lineHeight: 38,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },

  headerDot: {
    width: 42,
    height: 42,
  },

  imagenPanel: {
    marginHorizontal: 20,
    height: 315,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 7,
  },

  imagen: {
    width: "92%",
    height: "92%",
    resizeMode: "contain",
  },

  info: {
    backgroundColor: "#FFFFFF",
    marginTop: 22,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 36,
    minHeight: 330,
  },

  etiqueta: {
    alignSelf: "flex-start",
    backgroundColor: "#E0F2FE",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 14,
  },

  etiquetaTexto: {
    color: "#026AA2",
    fontWeight: "bold",
    fontSize: 13,
  },

  nombre: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    lineHeight: 34,
  },

  precioFila: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  precio: {
    fontSize: 30,
    color: "#039855",
    fontWeight: "bold",
  },

  cantidad: {
    color: "#667085",
    fontSize: 14,
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: "#EAECF0",
    marginVertical: 22,
  },

  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
  },

  descripcion: {
    marginTop: 10,
    fontSize: 16,
    color: "#475467",
    lineHeight: 24,
  },

  boton: {
    backgroundColor: "#2E90FA",
    padding: 16,
    borderRadius: 16,
    marginTop: 28,
    alignItems: "center",
  },

  textoBoton: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});

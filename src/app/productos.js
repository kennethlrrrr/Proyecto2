import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const screenWidth = Dimensions.get("window").width;
const cardWidth = (screenWidth - 58) / 2;

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

export default function ProductosPorCategoria() {
  const router = useRouter();
  const { categoria } = useLocalSearchParams();

  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  const cargarProductos = useCallback(async () => {
    try {
      setCargando(true);

      const snapshot = await getDocs(collection(db, "productos"));
      const categoriaActual = normalizar(categoria);

      const lista = snapshot.docs
        .map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }))
        .filter((producto) => normalizar(producto.categoria) === categoriaActual);

      setProductos(lista);
    } catch (error) {
      console.log(error);
    } finally {
      setCargando(false);
    }
  }, [categoria]);

  useEffect(() => {
    Promise.resolve().then(cargarProductos);
  }, [cargarProductos]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.titulo}>{categoria || "Productos"}</Text>
          <Text style={styles.subtitulo}>Productos encontrados</Text>
        </View>

        <View style={styles.headerSpace} />
      </View>

      {cargando ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#2E90FA" />
          <Text style={styles.loadingText}>Cargando productos...</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {productos.length === 0 ? (
            <View style={styles.vacio}>
              <Text style={styles.vacioTitulo}>No hay productos</Text>
              <Text style={styles.vacioTexto}>
                Agrega productos con esta categoria para que aparezcan aqui.
              </Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {productos.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.85}
                  style={styles.card}
                  onPress={() =>
                    router.push({
                      pathname: "/producto",
                      params: { ...item },
                    })
                  }
                >
                  <View style={styles.imagenCaja}>
                    <Image source={{ uri: item.imagen }} style={styles.imagen} />
                  </View>

                  <Text style={styles.nombre} numberOfLines={2}>
                    {item.nombre}
                  </Text>

                  <Text style={styles.precio}>${item.precio || 0}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </ScrollView>
      )}
    </View>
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
    paddingBottom: 20,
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

  headerSpace: {
    width: 42,
    height: 42,
  },

  titulo: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitulo: {
    color: "#98A2B3",
    fontSize: 13,
    textAlign: "center",
    marginTop: 3,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "#D0D5DD",
    marginTop: 12,
    fontSize: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  card: {
    width: cardWidth,
    height: cardWidth * 0.98,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 10,
    marginBottom: 16,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.17,
    shadowRadius: 12,
    elevation: 5,
  },

  imagenCaja: {
    width: "100%",
    height: cardWidth * 0.52,
    borderRadius: 14,
    backgroundColor: "#EEF2F6",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  imagen: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  nombre: {
    color: "#111827",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 18,
    marginTop: 9,
    minHeight: 36,
  },

  precio: {
    color: "#039855",
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 4,
  },

  vacio: {
    marginHorizontal: 24,
    marginTop: 80,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
  },

  vacioTitulo: {
    color: "#111827",
    fontSize: 20,
    fontWeight: "bold",
  },

  vacioTexto: {
    color: "#667085",
    textAlign: "center",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
});

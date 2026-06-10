import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";

const screenWidth = Dimensions.get("window").width;
const cardWidth = (screenWidth - 58) / 2;

export default function Categorias() {
  const router = useRouter();

  const categorias = [
    {
      id: 1,
      nombre: "Tecnologia",
      icono: "⌘",
      color: "#2E90FA",
      fondo: "#E0F2FE",
    },
    {
      id: 2,
      nombre: "Gaming",
      icono: "▣",
      color: "#7C3AED",
      fondo: "#F3E8FF",
    },
    {
      id: 3,
      nombre: "Audio",
      icono: "♪",
      color: "#039855",
      fondo: "#D1FADF",
    },
    {
      id: 4,
      nombre: "Smartwatch",
      icono: "◷",
      color: "#DC2626",
      fondo: "#FEE2E2",
    },
    {
      id: 5,
      nombre: "Accesorios",
      icono: "⌁",
      color: "#EA580C",
      fondo: "#FFEDD5",
    },
    {
      id: 6,
      nombre: "Ofertas",
      icono: "%",
      color: "#CA8A04",
      fondo: "#FEF3C7",
    },
  ];

  const abrirCategoria = (categoria) => {
    router.push({
      pathname: "/productos",
      params: { categoria },
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.titulo}>Categorias</Text>
          <Text style={styles.subtitulo}>Elige una seccion</Text>
        </View>

        <View style={styles.headerSpace} />
      </View>

      <View style={styles.grid}>
        {categorias.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.85}
            style={styles.card}
            onPress={() => abrirCategoria(item.nombre)}
          >
            <View style={[styles.iconoCaja, { backgroundColor: item.fondo }]}>
              <Text style={[styles.icono, { color: item.color }]}>
                {item.icono}
              </Text>
            </View>

            <Text style={styles.nombre}>{item.nombre}</Text>
            <Text style={styles.verProductos}>Ver productos</Text>
          </TouchableOpacity>
        ))}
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
    paddingBottom: 22,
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
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#FFFFFF",
  },

  subtitulo: {
    textAlign: "center",
    color: "#98A2B3",
    marginTop: 3,
    fontSize: 14,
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
    height: cardWidth * 0.92,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 16,
    padding: 14,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.17,
    shadowRadius: 12,
    elevation: 5,
  },

  iconoCaja: {
    width: 58,
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  icono: {
    fontSize: 31,
    fontWeight: "bold",
  },

  nombre: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  verProductos: {
    color: "#667085",
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
  },
});

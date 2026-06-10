import { useEffect, useState } from "react";

import {
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";

import { collection, getDocs } from "firebase/firestore";

import { db } from "../firebase";

const screenWidth = Dimensions.get("window").width;
const cardWidth = (screenWidth - 54) / 2;

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

export default function Inicio() {
  const router = useRouter();

  const [menuVisible, setMenuVisible] = useState(false);
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const [slideAnim] = useState(
    () => new Animated.Value(-Dimensions.get("window").width * 0.75),
  );

  const abrirMenu = () => {
    setMenuVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const cerrarMenu = () => {
    Animated.timing(slideAnim, {
      toValue: -Dimensions.get("window").width * 0.75,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setMenuVisible(false));
  };

  async function cargarProductos() {
    try {
      const querySnapshot = await getDocs(collection(db, "productos"));

      const lista = querySnapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }));

      setProductos(lista);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    Promise.resolve().then(cargarProductos);
  }, []);

  const productosFiltrados = productos.filter((producto) => {
    const textoBusqueda = normalizar(busqueda);

    if (!textoBusqueda) {
      return true;
    }

    const datosProducto = normalizar(
      `${producto.nombre} ${producto.categoria} ${producto.descripcion}`,
    );

    return datosProducto.includes(textoBusqueda);
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton} onPress={abrirMenu}>
            <Text style={styles.menuText}>☰</Text>
          </TouchableOpacity>

          <View>
            <Text style={styles.titulo}>Tech Store</Text>
            <Text style={styles.subtitulo}>Productos tecnologicos</Text>
          </View>

          <View style={styles.logo}>
            <Text style={styles.logoText}>⌁</Text>
          </View>
        </View>

        <View style={styles.buscador}>
          <TextInput
            placeholder="Buscar producto..."
            style={styles.input}
            placeholderTextColor="#9CA3AF"
            value={busqueda}
            onChangeText={setBusqueda}
          />
          <Text style={styles.lupa}>⌕</Text>
        </View>

        <Text style={styles.seccionTitulo}>Catalogo</Text>

        {productosFiltrados.length === 0 ? (
          <View style={styles.sinResultados}>
            <Text style={styles.sinResultadosTitulo}>
              No se encontraron productos
            </Text>
            <Text style={styles.sinResultadosTexto}>
              Intenta buscar con otro nombre o categoria.
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
          {productosFiltrados.map((item) => (
            <TouchableOpacity
              style={styles.card}
              key={item.id}
              activeOpacity={0.85}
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

              <View style={styles.infoContainer}>
                <Text style={styles.nombre} numberOfLines={2}>
                  {item.nombre}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
          </View>
        )}
      </ScrollView>

      {menuVisible && (
        <View style={styles.overlay}>
          <TouchableOpacity
            style={styles.fondoOscuro}
            activeOpacity={1}
            onPress={cerrarMenu}
          />

          <Animated.View
            style={[
              styles.menuLateral,
              { transform: [{ translateX: slideAnim }] },
            ]}
          >
            <View style={styles.perfil}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
                }}
                style={styles.foto}
              />
              <Text style={styles.nombrePerfil}>Usuario</Text>
              <Text style={styles.correoPerfil}>usuario@gmail.com</Text>
            </View>

            <TouchableOpacity style={styles.opcionMenu} onPress={cerrarMenu}>
              <Text style={styles.textoMenu}>Inicio</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.opcionMenu}
              onPress={() => {
                cerrarMenu();
                router.push("/categorias");
              }}
            >
              <Text style={styles.textoMenu}>Categorias</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.opcionMenu}
              onPress={() => {
                cerrarMenu();
                router.push("/agregarproducto");
              }}
            >
              <Text style={styles.textoMenu}>Agregar producto</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.opcionMenu}
              onPress={() => {
                cerrarMenu();
                router.push("/agregados");
              }}
            >
              <Text style={styles.textoMenu}>Administrar productos</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.opcionMenu}
              onPress={() => {
                cerrarMenu();
                router.push("/ajustes");
              }}
            >
              <Text style={styles.textoMenu}>Ajustes</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botonCerrar} onPress={cerrarMenu}>
              <Text style={styles.textoCerrar}>Cerrar menu</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 42,
    paddingBottom: 18,
  },

  menuButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#1D2939",
    justifyContent: "center",
    alignItems: "center",
  },

  menuText: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  titulo: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },

  subtitulo: {
    color: "#98A2B3",
    textAlign: "center",
    marginTop: 2,
    fontSize: 13,
  },

  logo: {
    width: 42,
    height: 42,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 14,
    backgroundColor: "#2E90FA",
  },

  logoText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  buscador: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 16,
    marginBottom: 22,
    height: 52,
  },

  input: {
    flex: 1,
    height: 52,
    color: "#111827",
    fontSize: 15,
  },

  lupa: {
    fontSize: 24,
    color: "#667085",
  },

  seccionTitulo: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginBottom: 14,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 28,
  },

  card: {
    width: cardWidth,
    height: cardWidth * 1.02,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 10,
    marginBottom: 16,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 5,
  },

  imagenCaja: {
    width: "100%",
    height: cardWidth * 0.58,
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

  infoContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 3,
  },

  nombre: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    lineHeight: 18,
  },

  sinResultados: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginHorizontal: 20,
    marginTop: 8,
    padding: 24,
    alignItems: "center",
  },

  sinResultadosTitulo: {
    color: "#111827",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  sinResultadosTexto: {
    color: "#667085",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
    textAlign: "center",
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    zIndex: 999,
  },

  fondoOscuro: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.65)",
  },

  menuLateral: {
    width: "75%",
    height: "100%",
    backgroundColor: "#1D2939",
    paddingTop: 60,
  },

  perfil: {
    alignItems: "center",
    marginBottom: 30,
  },

  foto: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },

  nombrePerfil: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
    color: "#FFFFFF",
  },

  correoPerfil: {
    color: "#98A2B3",
  },

  opcionMenu: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#344054",
  },

  textoMenu: {
    fontSize: 18,
    fontWeight: "600",
    color: "#E4E7EC",
  },

  botonCerrar: {
    backgroundColor: "#2E90FA",
    margin: 20,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  textoCerrar: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});

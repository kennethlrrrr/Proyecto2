import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

import { auth, db } from "../firebase";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";

export default function Agregados() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [modalAgregar, setModalAgregar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [modalImprimir, setModalImprimir] = useState(false);

  const [productoActual, setProductoActual] = useState(null);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState("");
  const [cantidad, setCantidad] = useState("");

  useEffect(() => {
    cargarProductos();
  }, []);

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setCategoria("");
    setDescripcion("");
    setImagen("");
    setCantidad("");
    setProductoActual(null);
  };

  async function cargarProductos() {
    try {
      setCargando(true);

      const snapshot = await getDocs(collection(db, "productos"));

      const lista = snapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }));

      setProductos(lista);
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "No se pudieron cargar los productos");
    } finally {
      setCargando(false);
    }
  }

  const abrirAgregar = () => {
    limpiarFormulario();
    setModalAgregar(true);
  };

  const guardarProducto = async () => {
    if (
      !nombre.trim() ||
      !precio.trim() ||
      !categoria.trim() ||
      !descripcion.trim() ||
      !imagen.trim() ||
      !cantidad.trim()
    ) {
      Alert.alert("Campos incompletos", "Completa toda la informacion");
      return;
    }

    try {
      const uid = auth.currentUser?.uid || "anonimo";

      await addDoc(collection(db, "productos"), {
        nombre,
        precio: Number(precio),
        categoria,
        descripcion,
        imagen,
        cantidad: Number(cantidad),
        usuarioId: uid,
        fecha: new Date().toISOString(),
      });

      Alert.alert("Producto agregado", "El producto fue guardado correctamente");

      setModalAgregar(false);
      limpiarFormulario();
      cargarProductos();
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "No se pudo agregar el producto");
    }
  };

  const abrirEditar = (producto) => {
    setProductoActual(producto);
    setNombre(producto.nombre || "");
    setPrecio(String(producto.precio || ""));
    setCategoria(producto.categoria || "");
    setDescripcion(producto.descripcion || "");
    setImagen(producto.imagen || "");
    setCantidad(String(producto.cantidad || ""));
    setModalEditar(true);
  };

  const guardarCambios = async () => {
    if (!productoActual) return;

    if (
      !nombre.trim() ||
      !precio.trim() ||
      !categoria.trim() ||
      !descripcion.trim() ||
      !imagen.trim() ||
      !cantidad.trim()
    ) {
      Alert.alert("Campos incompletos", "Completa toda la informacion");
      return;
    }

    try {
      await updateDoc(doc(db, "productos", productoActual.id), {
        nombre,
        precio: Number(precio),
        categoria,
        descripcion,
        imagen,
        cantidad: Number(cantidad),
      });

      Alert.alert("Producto actualizado", "Los cambios fueron guardados");

      setModalEditar(false);
      limpiarFormulario();
      cargarProductos();
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "No se pudieron guardar los cambios");
    }
  };

  const abrirEliminar = (producto) => {
    setProductoActual(producto);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    if (!productoActual) return;

    try {
      await deleteDoc(doc(db, "productos", productoActual.id));

      Alert.alert("Producto eliminado", "El producto fue eliminado correctamente");

      setModalEliminar(false);
      limpiarFormulario();
      cargarProductos();
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "No se pudo eliminar el producto");
    }
  };

  const abrirImprimir = (producto) => {
    setProductoActual(producto);
    setModalImprimir(true);
  };

  const generarHTMLProducto = (producto) => {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 28px;
              color: #111827;
            }

            .ticket {
              border: 2px solid #2563EB;
              border-radius: 14px;
              padding: 22px;
            }

            h1 {
              text-align: center;
              color: #2563EB;
              margin-bottom: 6px;
            }

            .subtitulo {
              text-align: center;
              color: #6B7280;
              margin-bottom: 24px;
            }

            img {
              width: 100%;
              max-height: 260px;
              object-fit: cover;
              border-radius: 12px;
              margin-bottom: 18px;
            }

            .fila {
              margin-bottom: 12px;
              font-size: 16px;
            }

            .label {
              font-weight: bold;
              color: #374151;
            }

            .precio {
              font-size: 24px;
              color: #059669;
              font-weight: bold;
            }
          </style>
        </head>

        <body>
          <div class="ticket">
            <h1>Producto Tecnologico</h1>
            <p class="subtitulo">Ficha de producto</p>

            ${
              producto.imagen
                ? `<img src="${producto.imagen}" />`
                : ""
            }

            <div class="fila">
              <span class="label">Producto:</span> ${producto.nombre || ""}
            </div>

            <div class="fila">
              <span class="label">Categoria:</span> ${producto.categoria || ""}
            </div>

            <div class="fila precio">
              $${producto.precio || 0}
            </div>

            <div class="fila">
              <span class="label">Cantidad:</span> ${producto.cantidad || 0}
            </div>

            <div class="fila">
              <span class="label">Descripcion:</span> ${producto.descripcion || ""}
            </div>

            <div class="fila">
              <span class="label">Fecha:</span> ${new Date().toLocaleDateString()}
            </div>
          </div>
        </body>
      </html>
    `;
  };

  const generarHTMLProductos = () => {
    const filas = productos
      .map(
        (producto) => `
          <tr>
            <td>${producto.nombre || ""}</td>
            <td>${producto.categoria || ""}</td>
            <td>$${producto.precio || 0}</td>
            <td>${producto.cantidad || 0}</td>
            <td>${producto.descripcion || ""}</td>
          </tr>
        `,
      )
      .join("");

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 24px;
              color: #111827;
            }

            h1 {
              text-align: center;
              color: #2563EB;
              margin-bottom: 6px;
            }

            .subtitulo {
              text-align: center;
              color: #6B7280;
              margin-bottom: 24px;
            }

            table {
              width: 100%;
              border-collapse: collapse;
            }

            th {
              background-color: #2563EB;
              color: white;
              padding: 10px;
              font-size: 13px;
            }

            td {
              border: 1px solid #D1D5DB;
              padding: 9px;
              font-size: 12px;
            }

            tr:nth-child(even) {
              background-color: #F3F4F6;
            }

            .total {
              margin-top: 20px;
              font-weight: bold;
              text-align: right;
            }
          </style>
        </head>

        <body>
          <h1>Productos Tecnologicos</h1>
          <p class="subtitulo">Reporte de productos registrados</p>

          <table>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Categoria</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Descripcion</th>
              </tr>
            </thead>

            <tbody>
              ${filas}
            </tbody>
          </table>

          <p class="total">Total de productos: ${productos.length}</p>
        </body>
      </html>
    `;
  };

  const compartirPDF = async (html, titulo) => {
    const { uri } = await Print.printToFileAsync({ html });

    await Sharing.shareAsync(uri, {
      mimeType: "application/pdf",
      dialogTitle: titulo,
      UTI: "com.adobe.pdf",
    });
  };

  const imprimirProductoPDF = async () => {
    try {
      if (!productoActual) return;

      await compartirPDF(
        generarHTMLProducto(productoActual),
        `Producto ${productoActual.nombre}`,
      );
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "No se pudo generar el PDF del producto");
    }
  };

  const imprimirTodosPDF = async () => {
    try {
      if (productos.length === 0) {
        Alert.alert("Sin productos", "No hay productos para imprimir");
        return;
      }

      await compartirPDF(generarHTMLProductos(), "Reporte de productos");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "No se pudo generar el PDF");
    }
  };

  if (cargando) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Cargando productos...</Text>
      </View>
    );
  }

  return (
    <>
      <ScrollView style={styles.container}>
        <Text style={styles.titulo}>Productos Tecnologicos</Text>

        <TouchableOpacity style={styles.botonAgregar} onPress={abrirAgregar}>
          <Text style={styles.textoBoton}>Agregar producto</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonPDF} onPress={imprimirTodosPDF}>
          <Text style={styles.textoBoton}>Imprimir PDF de productos</Text>
        </TouchableOpacity>

        {productos.length === 0 ? (
          <View style={styles.vacio}>
            <Text style={styles.textoVacio}>No hay productos registrados</Text>
          </View>
        ) : (
          productos.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.imagen }} style={styles.imagen} />

              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.categoria}>Categoria: {item.categoria}</Text>
              <Text style={styles.descripcion}>{item.descripcion}</Text>
              <Text style={styles.precio}>${item.precio}</Text>
              <Text style={styles.cantidad}>Cantidad: {item.cantidad || 0}</Text>

              <View style={styles.botones}>
                <TouchableOpacity
                  style={styles.editar}
                  onPress={() => abrirEditar(item)}
                >
                  <Text style={styles.textoBoton}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.eliminar}
                  onPress={() => abrirEliminar(item)}
                >
                  <Text style={styles.textoBoton}>Eliminar</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.imprimir}
                onPress={() => abrirImprimir(item)}
              >
                <Text style={styles.textoBoton}>Imprimir PDF</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>

      <Modal visible={modalAgregar} transparent animationType="slide">
        <View style={styles.modalFondo}>
          <View style={styles.modal}>
            <Text style={styles.modalTitulo}>Agregar Producto</Text>

            <FormularioProducto
              nombre={nombre}
              setNombre={setNombre}
              precio={precio}
              setPrecio={setPrecio}
              categoria={categoria}
              setCategoria={setCategoria}
              descripcion={descripcion}
              setDescripcion={setDescripcion}
              imagen={imagen}
              setImagen={setImagen}
              cantidad={cantidad}
              setCantidad={setCantidad}
              styles={styles}
            />

            <TouchableOpacity style={styles.botonModalAzul} onPress={guardarProducto}>
              <Text style={styles.textoBoton}>Guardar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botonModalGris}
              onPress={() => setModalAgregar(false)}
            >
              <Text style={styles.textoBoton}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={modalEditar} transparent animationType="slide">
        <View style={styles.modalFondo}>
          <View style={styles.modal}>
            <Text style={styles.modalTitulo}>Editar Producto</Text>

            <FormularioProducto
              nombre={nombre}
              setNombre={setNombre}
              precio={precio}
              setPrecio={setPrecio}
              categoria={categoria}
              setCategoria={setCategoria}
              descripcion={descripcion}
              setDescripcion={setDescripcion}
              imagen={imagen}
              setImagen={setImagen}
              cantidad={cantidad}
              setCantidad={setCantidad}
              styles={styles}
            />

            <TouchableOpacity style={styles.botonModalAzul} onPress={guardarCambios}>
              <Text style={styles.textoBoton}>Guardar cambios</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botonModalGris}
              onPress={() => setModalEditar(false)}
            >
              <Text style={styles.textoBoton}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={modalEliminar} transparent animationType="fade">
        <View style={styles.modalFondo}>
          <View style={styles.modal}>
            <Text style={styles.modalTitulo}>Eliminar Producto</Text>

            <Text style={styles.textoConfirmacion}>
              Deseas eliminar el producto {productoActual?.nombre}?
            </Text>

            <TouchableOpacity style={styles.botonModalRojo} onPress={confirmarEliminar}>
              <Text style={styles.textoBoton}>Si, eliminar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botonModalGris}
              onPress={() => setModalEliminar(false)}
            >
              <Text style={styles.textoBoton}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={modalImprimir} transparent animationType="slide">
        <View style={styles.modalFondo}>
          <View style={styles.modal}>
            <Text style={styles.modalTitulo}>Imprimir Producto</Text>

            <Text style={styles.ticket}>Producto: {productoActual?.nombre}</Text>
            <Text style={styles.ticket}>Categoria: {productoActual?.categoria}</Text>
            <Text style={styles.ticket}>Precio: ${productoActual?.precio}</Text>
            <Text style={styles.ticket}>Cantidad: {productoActual?.cantidad || 0}</Text>
            <Text style={styles.ticket}>
              Descripcion: {productoActual?.descripcion}
            </Text>

            <TouchableOpacity style={styles.imprimir} onPress={imprimirProductoPDF}>
              <Text style={styles.textoBoton}>Generar PDF</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botonModalGris}
              onPress={() => setModalImprimir(false)}
            >
              <Text style={styles.textoBoton}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

function FormularioProducto({
  nombre,
  setNombre,
  precio,
  setPrecio,
  categoria,
  setCategoria,
  descripcion,
  setDescripcion,
  imagen,
  setImagen,
  cantidad,
  setCantidad,
  styles,
}) {
  return (
    <>
      <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />

      <TextInput
        placeholder="Precio"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
        style={styles.input}
      />

      <TextInput
        placeholder="Categoria"
        value={categoria}
        onChangeText={setCategoria}
        style={styles.input}
      />

      <TextInput
        placeholder="Cantidad"
        value={cantidad}
        onChangeText={setCantidad}
        keyboardType="numeric"
        style={styles.input}
      />

      <TextInput
        placeholder="URL de imagen"
        value={imagen}
        onChangeText={setImagen}
        style={styles.input}
      />

      <TextInput
        placeholder="Descripcion"
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
        style={[styles.input, styles.descripcionInput]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 15,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 20,
    textAlign: "center",
    color: "#111827",
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
  },

  loadingText: {
    fontSize: 18,
    color: "#6B7280",
  },

  botonAgregar: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },

  botonPDF: {
    backgroundColor: "#059669",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  vacio: {
    alignItems: "center",
    marginTop: 50,
  },

  textoVacio: {
    fontSize: 18,
    color: "#6B7280",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 15,
    marginBottom: 20,
    elevation: 4,
  },

  imagen: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
  },

  nombre: {
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 12,
    color: "#111827",
  },

  categoria: {
    fontSize: 15,
    marginTop: 5,
    color: "#4B5563",
  },

  descripcion: {
    fontSize: 15,
    marginTop: 6,
    color: "#6B7280",
  },

  precio: {
    color: "#059669",
    fontSize: 20,
    marginTop: 8,
    fontWeight: "bold",
  },

  cantidad: {
    fontSize: 15,
    marginTop: 4,
    color: "#111827",
    fontWeight: "600",
  },

  botones: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  editar: {
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 10,
    width: "48%",
    alignItems: "center",
  },

  eliminar: {
    backgroundColor: "#DC2626",
    padding: 12,
    borderRadius: 10,
    width: "48%",
    alignItems: "center",
  },

  imprimir: {
    backgroundColor: "#059669",
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
    alignItems: "center",
  },

  textoBoton: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  modalFondo: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 20,
  },

  modal: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
  },

  modalTitulo: {
    fontSize: 23,
    fontWeight: "bold",
    marginBottom: 18,
    textAlign: "center",
    color: "#111827",
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
  },

  descripcionInput: {
    height: 90,
    textAlignVertical: "top",
  },

  botonModalAzul: {
    backgroundColor: "#2563EB",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
  },

  botonModalRojo: {
    backgroundColor: "#DC2626",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },

  botonModalGris: {
    backgroundColor: "#6B7280",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  textoConfirmacion: {
    textAlign: "center",
    fontSize: 17,
    color: "#374151",
  },

  ticket: {
    fontSize: 16,
    marginBottom: 8,
    color: "#111827",
  },
});

import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBSkDuopML01n5dVn_IGtvupYl2MkN-jJg",
  authDomain: "fir-proyectoken.firebaseapp.com",
  projectId: "fir-proyectoken",
  storageBucket: "fir-proyectoken.firebasestorage.app",
  messagingSenderId: "561486253129",
  appId: "1:561486253129:web:3da51601d6277c08bb0398",
};

const productos = [
  {
    id: "tech-laptop-ultra",
    nombre: "Laptop Ultra 14",
    precio: 15999,
    categoria: "Tecnologia",
    cantidad: 8,
    descripcion:
      "Laptop ligera con pantalla Full HD, procesador rapido y bateria de larga duracion.",
    imagen:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop",
  },
  {
    id: "tech-tablet-pro",
    nombre: "Tablet Pro 11",
    precio: 8499,
    categoria: "Tecnologia",
    cantidad: 12,
    descripcion:
      "Tablet con pantalla amplia, ideal para clases, diseno, videos y trabajo diario.",
    imagen:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop",
  },
  {
    id: "tech-monitor-27",
    nombre: "Monitor 27 pulgadas",
    precio: 5299,
    categoria: "Tecnologia",
    cantidad: 10,
    descripcion:
      "Monitor grande con buena resolucion para estudiar, programar o jugar.",
    imagen:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop",
  },
  {
    id: "gaming-console-x",
    nombre: "Consola GameBox X",
    precio: 11999,
    categoria: "Gaming",
    cantidad: 5,
    descripcion:
      "Consola de videojuegos con graficos modernos y almacenamiento amplio.",
    imagen:
      "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800&auto=format&fit=crop",
  },
  {
    id: "gaming-keyboard-rgb",
    nombre: "Teclado RGB Mecanico",
    precio: 1499,
    categoria: "Gaming",
    cantidad: 20,
    descripcion:
      "Teclado mecanico con luces RGB, teclas comodas y respuesta rapida.",
    imagen:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800&auto=format&fit=crop",
  },
  {
    id: "gaming-mouse-pro",
    nombre: "Mouse Gamer Pro",
    precio: 899,
    categoria: "Gaming",
    cantidad: 25,
    descripcion:
      "Mouse gamer ergonomico con sensor preciso y botones configurables.",
    imagen:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop",
  },
  {
    id: "audio-headphones-air",
    nombre: "Audifonos Air Bass",
    precio: 1299,
    categoria: "Audio",
    cantidad: 18,
    descripcion:
      "Audifonos inalambricos con sonido potente y estuche de carga compacto.",
    imagen:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop",
  },
  {
    id: "audio-speaker-mini",
    nombre: "Bocina Bluetooth Mini",
    precio: 799,
    categoria: "Audio",
    cantidad: 22,
    descripcion:
      "Bocina portatil con conexion Bluetooth, buen volumen y bateria recargable.",
    imagen:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop",
  },
  {
    id: "audio-mic-stream",
    nombre: "Microfono Stream",
    precio: 1899,
    categoria: "Audio",
    cantidad: 9,
    descripcion:
      "Microfono de escritorio para grabaciones, clases en linea y transmisiones.",
    imagen:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop",
  },
  {
    id: "watch-sport-fit",
    nombre: "Smartwatch Sport Fit",
    precio: 1999,
    categoria: "Smartwatch",
    cantidad: 16,
    descripcion:
      "Reloj inteligente con medicion de actividad, notificaciones y pantalla tactil.",
    imagen:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop",
  },
  {
    id: "watch-elegant-series",
    nombre: "Smartwatch Elegant",
    precio: 2499,
    categoria: "Smartwatch",
    cantidad: 11,
    descripcion:
      "Smartwatch con diseno elegante, modos deportivos y bateria de larga duracion.",
    imagen:
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&auto=format&fit=crop",
  },
  {
    id: "acc-power-bank",
    nombre: "Power Bank 10000",
    precio: 699,
    categoria: "Accesorios",
    cantidad: 30,
    descripcion:
      "Bateria portatil para cargar celular, tablet u otros dispositivos por USB.",
    imagen:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&auto=format&fit=crop",
  },
  {
    id: "offer-camera-web",
    nombre: "Camara Web HD",
    precio: 599,
    categoria: "Ofertas",
    cantidad: 14,
    descripcion:
      "Camara web en oferta con imagen HD para videollamadas y clases en linea.",
    imagen:
      "https://images.unsplash.com/photo-1589401806207-2381455bce79?w=800&auto=format&fit=crop",
  },
];

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

for (const producto of productos) {
  const { id, ...datos } = producto;

  await setDoc(doc(db, "productos", id), {
    ...datos,
    usuarioId: "seed",
    fecha: new Date().toISOString(),
  });

  console.log(`Producto guardado: ${datos.nombre}`);
}

console.log("Listo: 13 productos agregados o actualizados.");

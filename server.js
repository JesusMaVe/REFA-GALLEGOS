const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const app = express();

// --- CONFIGURACIÓN ---
app.use(cors());

const JWT_SECRET = process.env.JWT_SECRET || 'refaccionaria-gallegos-secret-2026';

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(express.static('public'));

// --- CONEXIÓN A MONGODB ---
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/refaccionaria_gallegos';

mongoose.connect(mongoUri)
    .then(() => console.log('✅ Conectado a MongoDB'))
    .catch(err => console.error('❌ Error de conexión:', err));

// --- MODELOS (Esquemas) ---

const ProductoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    marca: { type: String, default: 'Genérica' },
    sku: String,
    precio_venta: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    categoria: { type: String, default: 'General' }, 
    imagen: String 
});

const UsuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    rol: { type: String, default: 'cliente' }, 
    fecha_registro: { type: Date, default: Date.now }
});

const PedidoSchema = new mongoose.Schema({
    fecha: { type: Date, default: Date.now },
    cliente_email: String,
    cliente_nombre: String,
    total: Number,
    items: Array,
    estado: { type: String, default: 'registrado' }, 
    metodo_pago: String
});

const Producto = mongoose.model('Producto', ProductoSchema);
const Usuario = mongoose.model('Usuario', UsuarioSchema);
const Pedido = mongoose.model('Pedido', PedidoSchema);

// --- MIDDLEWARE ---

function requireAdmin(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ mensaje: 'No autorizado' });
    try {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET);
        if (decoded.rol !== 'admin') return res.status(403).json({ mensaje: 'Acceso denegado' });
        req.usuario = decoded;
        next();
    } catch {
        res.status(401).json({ mensaje: 'Token inválido' });
    }
}

// --- RUTAS DE API ---

// 1. LOGIN
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    console.log(`🔍 Intento de login: ${email}`);

    try {
        const usuario = await Usuario.findOne({ email });
        if (usuario && await bcrypt.compare(password, usuario.password)) {
            const token = jwt.sign(
                { email: usuario.email, rol: usuario.rol, nombre: usuario.nombre },
                JWT_SECRET,
                { expiresIn: '24h' }
            );
            console.log("✅ Acceso concedido:", usuario.nombre, `(${usuario.rol})`);
            return res.json({
                mensaje: usuario.rol === 'admin' ? 'Bienvenido Admin' : 'Bienvenido',
                rol: usuario.rol,
                nombre: usuario.nombre,
                email: usuario.email,
                token
            });
        }
        console.warn("⚠️ Credenciales incorrectas para:", email);
        res.status(401).json({ mensaje: 'Credenciales incorrectas' });
    } catch (error) {
        console.error("❌ Error en login:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor' });
    }
});

// 2. REGISTRO
app.post('/api/registro', async (req, res) => {
    const { nombre, email, password } = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!nombre || nombre.trim().length < 2) return res.status(400).json({ mensaje: 'Nombre muy corto' });
    if (!emailRegex.test(email)) return res.status(400).json({ mensaje: 'Email inválido' });
    if (!password || password.length < 6) return res.status(400).json({ mensaje: 'Contraseña debe tener al menos 6 caracteres' });
    
    try {
        const existente = await Usuario.findOne({ email });
        if(existente) {
            return res.status(400).json({ mensaje: "El correo ya está registrado" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const nuevoUsuario = new Usuario({ nombre, email, password: hashedPassword, rol: 'cliente' });
        await nuevoUsuario.save();
        res.json({ mensaje: "Cuenta creada exitosamente", usuario: nuevoUsuario });
    } catch (error) {
        console.error("❌ Error en registro:", error);
        res.status(500).json({ mensaje: "Error en el registro" });
    }
});

// 3. PRODUCTOS (CRUD)
app.get('/api/productos', async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener productos" });
    }
});

app.post('/api/productos', async (req, res) => {
    try {
        const nuevo = new Producto(req.body);
        await nuevo.save();
        res.json({ mensaje: "Producto agregado", id: nuevo._id });
    } catch (error) {
        console.error("❌ Error guardando producto:", error);
        res.status(500).json({ mensaje: "Error al guardar producto" });
    }
});

app.put('/api/productos/:id', async (req, res) => {
    try {
        await Producto.findByIdAndUpdate(req.params.id, req.body);
        res.json({ mensaje: "Producto actualizado" });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al actualizar" });
    }
});

app.delete('/api/productos/:id', async (req, res) => {
    try {
        await Producto.findByIdAndDelete(req.params.id);
        res.json({ mensaje: "Producto eliminado" });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al eliminar" });
    }
});

// 4. PEDIDOS
app.post('/api/pedidos', async (req, res) => {
    try {
        const nuevoPedido = new Pedido(req.body);
        
        if (req.body.items && req.body.items.length > 0) {
            for (const item of req.body.items) {
                const cantidad = item.cantidad || 1;
                await Producto.updateOne({ _id: item._id }, { $inc: { stock: -cantidad } });
            }
        }

        await nuevoPedido.save();
        res.json({ mensaje: "Pedido registrado", id: nuevoPedido._id });
    } catch (error) {
        console.error("❌ Error en pedido:", error);
        res.status(500).json({ mensaje: "Error al registrar el pedido" });
    }
});

app.get('/api/mis-pedidos', async (req, res) => {
    try {
        const pedidos = await Pedido.find({ cliente_email: req.query.email }).sort({ fecha: -1 });
        res.json(pedidos);
    } catch (error) {
        res.status(500).json({ mensaje: "Error historial" });
    }
});

// 5. ADMIN DASHBOARD
app.get('/api/admin/pedidos', requireAdmin, async (req, res) => {
    try {
        const pedidos = await Pedido.find().sort({ fecha: -1 });
        res.json(pedidos);
    } catch (error) {
        res.status(500).json({ mensaje: "Error admin pedidos" });
    }
});

app.put('/api/admin/pedidos/:id', requireAdmin, async (req, res) => {
    try {
        await Pedido.findByIdAndUpdate(req.params.id, { estado: req.body.estado });
        res.json({ mensaje: "Estado actualizado" });
    } catch (error) {
        res.status(500).json({ mensaje: "Error actualizando estado" });
    }
});

app.get('/api/admin/analisis', requireAdmin, async (req, res) => {
    try {
        const pedidos = await Pedido.find();
        let totalVentas = 0;
        let ventasHoy = 0;
        const hoy = new Date().toDateString();

        pedidos.forEach(p => {
            totalVentas += (p.total || 0);
            if(p.fecha && new Date(p.fecha).toDateString() === hoy) ventasHoy += (p.total || 0);
        });

        res.json({ totalVentas, ventasHoy, cantidadPedidos: pedidos.length });
    } catch (error) {
        console.error("Error analisis:", error);
        res.status(500).json({ mensaje: "Error analisis" });
    }
});

// --- RUTA PRINCIPAL (FRONTEND) ---
// Esto entrega tu index.html cuando entras a la página principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- INICIAR SERVIDOR ---
const PORT = process.env.PORT || 3000; 
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});

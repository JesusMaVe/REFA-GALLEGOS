const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/refaccionaria_gallegos';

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

const Producto = mongoose.model('Producto', ProductoSchema);
const Usuario = mongoose.model('Usuario', UsuarioSchema);

const productos = [
    { nombre: "Válvula PVC", marca: "Genérica", sku: "VAL-PVC-001", precio_venta: 85, stock: 25, categoria: "Refrigeración", imagen: "PRODUCTOS/valvulapvc.jpg" },
    { nombre: "Termostato de Motor", marca: "Gates", sku: "TER-GAT-001", precio_venta: 320, stock: 15, categoria: "Motor", imagen: "PRODUCTOS/termostatodemotor.jpg" },
    { nombre: "Soporte de Motor", marca: "LUK", sku: "SOP-LUK-001", precio_venta: 890, stock: 8, categoria: "Motor", imagen: "PRODUCTOS/soportemotor.jpg" },
    { nombre: "Switch de Luces", marca: "Bosch", sku: "SWL-BOS-001", precio_venta: 450, stock: 20, categoria: "Eléctrico", imagen: "PRODUCTOS/switch-de-luces.jpg" },
    { nombre: "Switch de Puerta", marca: "Bosch", sku: "SWP-BOS-001", precio_venta: 380, stock: 18, categoria: "Eléctrico", imagen: "PRODUCTOS/switch-de-puerta.jpg" },
    { nombre: "Terminales Eléctricas", marca: "Genérica", sku: "TER-ELE-001", precio_venta: 45, stock: 100, categoria: "Eléctrico", imagen: "PRODUCTOS/terminales.jpg" },
    { nombre: "Sensor de Oxígeno Lambda", marca: "Bosch", sku: "SOX-BOS-001", precio_venta: 1250, stock: 12, categoria: "Sensor", imagen: "PRODUCTOS/sensor-de-oxigeno-lambda.jpg" },
    { nombre: "Rodamiento de Rueda", marca: "SKF", sku: "RDW-SKF-001", precio_venta: 580, stock: 30, categoria: "Suspensión", imagen: "PRODUCTOS/rodamiento de rueda.jpg" },
    { nombre: "Sensor de Gasolina", marca: "Bosch", sku: "SGA-BOS-001", precio_venta: 890, stock: 14, categoria: "Sensor", imagen: "PRODUCTOS/sensordegasolina.jpg" },
    { nombre: "Rotores y Tambores", marca: "Brembo", sku: "ROT-BRM-001", precio_venta: 1650, stock: 10, categoria: "Frenos", imagen: "PRODUCTOS/rotores-y-tambores.jpg" },
    { nombre: "Perilla Tipo Pelota de Golf", marca: "Genérica", sku: "PER-GLF-001", precio_venta: 220, stock: 35, categoria: "Interior", imagen: "PRODUCTOS/perilla-tipo-pelota-de-golf.jpg" },
    { nombre: "Repuestos de Caliper", marca: "Brembo", sku: "CAL-BRM-001", precio_venta: 450, stock: 20, categoria: "Frenos", imagen: "PRODUCTOS/repuestosdecaliper.jpg" },
    { nombre: "Líquido de Frenos DOT 4", marca: "Brembo", sku: "LFR-BRM-001", precio_venta: 180, stock: 50, categoria: "Frenos", imagen: "PRODUCTOS/liquido-de-frenos.jpg" },
    { nombre: "Regulador de Voltaje", marca: "Bosch", sku: "RGV-BOS-001", precio_venta: 750, stock: 12, categoria: "Eléctrico", imagen: "PRODUCTOS/reguladorvoltaje.jpg" },
    { nombre: "Lámpara LED H4", marca: "Philips", sku: "LED-H4-001", precio_venta: 650, stock: 25, categoria: "Iluminación", imagen: "PRODUCTOS/lamparaledh4.jpg" },
    { nombre: "Kit de Distribución", marca: "Gates", sku: "KIT-GAT-001", precio_venta: 2850, stock: 6, categoria: "Motor", imagen: "PRODUCTOS/kitdedistribuicion.jpg" },
    { nombre: "Kit de Fundas de Asientos", marca: "Genérica", sku: "FND-ASI-001", precio_venta: 1200, stock: 15, categoria: "Interior", imagen: "PRODUCTOS/kit-de-fundas-de-asientos.jpg" },
    {nombre: "Juego de Cable de Bujías", marca: "NGK", sku: "CBU-NGK-001", precio_venta: 480, stock: 22, categoria: "Encendido", imagen: "PRODUCTOS/juegodecabledebujias.jpg" },
    { nombre: "Juego de 4 Copas", marca: "Genérica", sku: "COP-4PZ-001", precio_venta: 850, stock: 18, categoria: "Accesorios", imagen: "PRODUCTOS/juego-de-4-copas.jpg" },
    { nombre: "Galón de Anticongelante", marca: "Mobil", sku: "ANT-MOB-001", precio_venta: 320, stock: 40, categoria: "Refrigeración", imagen: "PRODUCTOS/galon-de-anticongelante.jpg" },
    { nombre: "Funda para Volante Mediana", marca: "Genérica", sku: "FND-VOL-001", precio_venta: 380, stock: 28, categoria: "Interior", imagen: "PRODUCTOS/funda-para-volante-mediana.jpg" },
    { nombre: "Filtro de Gasolina", marca: "Gates", sku: "FG-GAT-001", precio_venta: 185, stock: 45, categoria: "Filtros", imagen: "PRODUCTOS/filtrodegasolina.jpg" },
    { nombre: "Filtro de Aire Alto Flujo", marca: "K&N", sku: "FA-KYN-001", precio_venta: 950, stock: 12, categoria: "Filtros", imagen: "PRODUCTOS/filtrodeairealtoflujo.jpg" },
    { nombre: "Disco de Freno Ventilado", marca: "Brembo", sku: "DFV-BRM-001", precio_venta: 890, stock: 20, categoria: "Frenos", imagen: "PRODUCTOS/discodefrenoventilado.jpg" },
    { nombre: "Filtro de Aceite Sintético", marca: "Mobil", sku: "FAS-MOB-001", precio_venta: 225, stock: 60, categoria: "Filtros", imagen: "PRODUCTOS/filtrodeaceitesintetico.jpg" },
    { nombre: "Consola Central de Madera", marca: "Genérica", sku: "CCM-MAD-001", precio_venta: 1450, stock: 8, categoria: "Interior", imagen: "PRODUCTOS/consola-central-de-madera.jpg" },
    { nombre: "Botella de Líquido de Transmisión", marca: "Mobil", sku: "BLT-MOB-001", precio_venta: 280, stock: 35, categoria: "Transmisión", imagen: "PRODUCTOS/botella-de-liquido-de-transmision.jpg" },
    { nombre: "Cilindro Maestro", marca: "Brembo", sku: "CMA-BRM-001", precio_venta: 1680, stock: 10, categoria: "Frenos", imagen: "PRODUCTOS/cilindro-maestro.jpg" },
    { nombre: "Caja de Dirección", marca: "Sachs", sku: "CDE-SAC-001", precio_venta: 3200, stock: 5, categoria: "Dirección", imagen: "PRODUCTOS/caja-de-direccion.jpg" },
    { nombre: "Buje de Pedal", marca: "Genérica", sku: "BPE-001", precio_venta: 95, stock: 40, categoria: "Accesorios", imagen: "PRODUCTOS/buje-de-pedal.jpg" },
    { nombre: "Boosters de Suspensión", marca: "Gabriel", sku: "BST-GAB-001", precio_venta: 1850, stock: 8, categoria: "Suspensión", imagen: "PRODUCTOS/boosters.jpg" },
    { nombre: "Bombilla de Flotador", marca: "Genérica", sku: "BFL-001", precio_venta: 65, stock: 50, categoria: "Eléctrico", imagen: "PRODUCTOS/bombilla-de-flotador.jpg" },
    { nombre: "Bomba de Agua", marca: "Gates", sku: "BAG-GAT-001", precio_venta: 1450, stock: 12, categoria: "Refrigeración", imagen: "PRODUCTOS/bombadeagua.jpg" },
    { nombre: "Bobina de Encendido", marca: "NGK", sku: "BDE-NGK-001", precio_venta: 680, stock: 18, categoria: "Encendido", imagen: "PRODUCTOS/bobinadeencendido.jpg" },
    { nombre: "Birlos", marca: "Genérica", sku: "BIR-001", precio_venta: 35, stock: 80, categoria: "Accesorios", imagen: "PRODUCTOS/birlos.jpg" },
    { nombre: "Batería de Gel", marca: "MSI", sku: "BTG-MSI-001", precio_venta: 2450, stock: 10, categoria: "Eléctrico", imagen: "PRODUCTOS/bateriadegel.jpg" },
    { nombre: "Base de Batería", marca: "Genérica", sku: "BBA-001", precio_venta: 420, stock: 25, categoria: "Eléctrico", imagen: "PRODUCTOS/base-de-bateria.jpg" },
    { nombre: "Balatas Cerámicas Delanteras", marca: "Brembo", sku: "BCD-BRM-001", precio_venta: 780, stock: 30, categoria: "Frenos", imagen: "PRODUCTOS/balatasceramicasdelanteras.jpg" },
    { nombre: "Bayoneta de Aceite", marca: "Genérica", sku: "BAY-001", precio_venta: 120, stock: 35, categoria: "Motor", imagen: "PRODUCTOS/bayoneta.jpg" },
    { nombre: "Arnés de Cableado", marca: "Bosch", sku: "ARN-BOS-001", precio_venta: 1680, stock: 8, categoria: "Eléctrico", imagen: "PRODUCTOS/arnes.jpg" },
    { nombre: "Árbol de Levas", marca: "SKF", sku: "ALV-SKF-001", precio_venta: 2890, stock: 6, categoria: "Motor", imagen: "PRODUCTOS/arbol-de-levas-de-motor-arbomex.jpg" },
    { nombre: "Amortiguador de Gas", marca: "Gabriel", sku: "AMG-GAB-001", precio_venta: 980, stock: 16, categoria: "Suspensión", imagen: "PRODUCTOS/amortiguador de gas.jpg" },
    { nombre: "Aceite Multigrado 10W-40", marca: "Mobil", sku: "ACM-MOB-001", precio_venta: 385, stock: 50, categoria: "Lubricantes", imagen: "PRODUCTOS/aceitemultigrado.jpg" },
    { nombre: "Agua Desionizada", marca: "Genérica", sku: "AGD-001", precio_venta: 55, stock: 60, categoria: "Refrigeración", imagen: "PRODUCTOS/agua-desionizada.jpg" },
    { nombre: "Adaptador de Boca", marca: "Genérica", sku: "ADB-001", precio_venta: 45, stock: 70, categoria: "Accesorios", imagen: "PRODUCTOS/adaptador-de-boca.jpg" },
    { nombre: "Acumuladores", marca: "MSI", sku: "ACU-MSI-001", precio_venta: 2100, stock: 15, categoria: "Eléctrico", imagen: "PRODUCTOS/acumuladores.jpg" },
    { nombre: "Mangueras de Freno", marca: "Gates", sku: "MFR-GAT-001", precio_venta: 320, stock: 25, categoria: "Frenos", imagen: "PRODUCTOS/ManguerasdeFreno.jpg" },
    { nombre: "Líquido de Frenos DOT 3", marca: "Brembo", sku: "LFD-BRM-001", precio_venta: 165, stock: 45, categoria: "Frenos", imagen: "PRODUCTOS/liquido de frenos.jpg" }
];

async function seed() {
    try {
        await mongoose.connect(mongoUri);
        console.log('Conectado a MongoDB');

        await Producto.deleteMany({});
        console.log('Productos anteriores eliminados');

        await Producto.insertMany(productos);
        console.log(`${productos.length} productos agregados exitosamente`);

        await Usuario.deleteMany({});
        console.log('Usuarios anteriores eliminados');

        const adminPassword = await bcrypt.hash('12345', 10);
        await Usuario.create({
            nombre: 'Administrador',
            email: 'cesafrapu@gmail.com',
            password: adminPassword,
            rol: 'admin'
        });
        console.log('Usuario admin creado: cesafrapu@gmail.com / 12345');

        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

seed();

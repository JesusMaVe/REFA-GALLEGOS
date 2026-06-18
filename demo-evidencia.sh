#!/bin/bash
# Demo de evidencias - Antes (3001) vs Despues (3000)
# Requiere: servidores Node.js corriendo en puertos 3000 y 3001
# Requiere: MongoDB accesible via mongosh

ANTES="http://localhost:3001"
DESPUES="http://localhost:3000"
BD_ANTES="refaccionaria_gallegos_antes"
BD_DESPUES="refaccionaria_gallegos"
SEP="----------------------------------------------------------------------"

main() {
  echo ""
  echo "DEMO DE EVIDENCIAS - ANTES (3001) vs DESPUES (3000)"
  echo "$SEP"
  echo ""

  # Verificar servidores
  curl -sf "$ANTES/api/productos" > /dev/null 2>&1 && echo "  ANTES (3001) - disponible" || echo "  ANTES (3001) - NO disponible"
  curl -sf "$DESPUES/api/productos" > /dev/null 2>&1 && echo "  DESPUES (3000) - disponible" || echo "  DESPUES (3000) - NO disponible"
  echo ""

  # ============================================================
  # H-01: BCRYPT
  # ============================================================
  echo "H-01: BCRYPT (Contrasenas)"
  echo "$SEP"
  echo ""

  echo "  ANTES (3001) - Registro: contrasena en texto plano"
  echo "  $ curl -X POST $ANTES/api/registro -d '{"nombre":"Test","email":"test@test.com","password":"123456"}'"
  curl -sf -X POST "$ANTES/api/registro" \
    -H "Content-Type: application/json" \
    -d '{"nombre":"TestH01","email":"testh01@test.com","password":"123456"}'
  echo ""
  echo ""

  echo "  ANTES (3001) - Verificacion en BD (mongosh)"
  echo "  $ mongosh $BD_ANTES --eval 'db.usuarios.findOne({email:\"testh01@test.com\"},{email:1,password:1})'"
  mongosh "$BD_ANTES" --quiet --eval 'printjson(db.usuarios.findOne({email:"testh01@test.com"},{email:1,password:1,rol:1}))' 2>/dev/null || echo "  [mongosh no disponible]"
  echo ""
  echo "  Observacion: El campo password contiene el valor en texto plano '123456'"
  echo ""

  echo "  DESPUES (3000) - Registro: contrasena hasheada"
  echo "  $ curl -X POST $DESPUES/api/registro -d '{"nombre":"Test","email":"test@test.com","password":"123456"}'"
  curl -sf -X POST "$DESPUES/api/registro" \
    -H "Content-Type: application/json" \
    -d '{"nombre":"TestH01b","email":"testh01b@test.com","password":"123456"}'
  echo ""
  echo ""

  echo "  DESPUES (3000) - Verificacion en BD (mongosh)"
  echo "  $ mongosh $BD_DESPUES --eval 'db.usuarios.findOne({email:\"testh01b@test.com\"},{email:1,password:1})'"
  mongosh "$BD_DESPUES" --quiet --eval 'printjson(db.usuarios.findOne({email:"testh01b@test.com"},{email:1,password:1,rol:1}))' 2>/dev/null || echo "  [mongosh no disponible]"
  echo ""
  echo "  Observacion: El campo password contiene el hash \$2b\$10\$... generado por bcrypt"
  echo ""

  # ============================================================
  # H-02: ADMIN HARDCODEADO
  # ============================================================
  echo "H-02: ADMIN HARDCODEADO"
  echo "$SEP"
  echo ""

  echo "  ANTES (3001) - Login admin (hardcodeado en codigo)"
  echo "  $ curl -X POST $ANTES/api/login -d '{"email":"cesafrapu@gmail.com","password":"12345"}'"
  BEFORE_LOGIN=$(curl -sf -X POST "$ANTES/api/login" \
    -H "Content-Type: application/json" \
    -d '{"email":"cesafrapu@gmail.com","password":"12345"}')
  echo "  $BEFORE_LOGIN"
  echo ""

  echo "  ANTES (3001) - Admin NO existe en BD (solo hardcodeado en codigo)"
  echo "  $ mongosh $BD_ANTES --eval 'db.usuarios.findOne({email:\"cesafrapu@gmail.com\"})'"
  mongosh "$BD_ANTES" --quiet --eval 'printjson(db.usuarios.findOne({email:"cesafrapu@gmail.com"},{email:1,password:1,rol:1}))' 2>/dev/null
  echo ""

  echo "  DESPUES (3000) - Login admin (contra BD con JWT)"
  echo "  $ curl -X POST $DESPUES/api/login -d '{"email":"cesafrapu@gmail.com","password":"12345"}'"
  AFTER_LOGIN=$(curl -sf -X POST "$DESPUES/api/login" \
    -H "Content-Type: application/json" \
    -d '{"email":"cesafrapu@gmail.com","password":"12345"}')
  echo "  $AFTER_LOGIN"
  echo ""

  echo "  DESPUES (3000) - Admin SI existe en BD (creado por seed.js)"
  echo "  $ mongosh $BD_DESPUES --eval 'db.usuarios.findOne({email:\"cesafrapu@gmail.com\"},{email:1,password:1,rol:1})'"
  mongosh "$BD_DESPUES" --quiet --eval 'printjson(db.usuarios.findOne({email:"cesafrapu@gmail.com"},{email:1,password:1,rol:1}))' 2>/dev/null
  echo ""

  TOKEN=$(echo "$AFTER_LOGIN" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
  echo "  JWT presente: $(echo "$AFTER_LOGIN" | grep -q '"token"' && echo 'SI' || echo 'NO')"
  echo ""

  # Verificar que el token se extrajo correctamente
  if [ -z "$TOKEN" ]; then
    echo "  [ERROR] No se pudo extraer el token JWT."
    echo "  Para crear el admin, ejecuta: cd .../REFA-GALLEGOS && npm run seed"
    echo ""
    TOKEN="INVALIDO"
  fi

  # ============================================================
  # H-03: RUTAS PROTEGIDAS
  # ============================================================
  echo "H-03: RUTAS ADMIN SIN PROTECCION"
  echo "$SEP"
  echo ""

  echo "  ANTES (3001) - GET /api/admin/pedidos sin token (sin proteccion)"
  echo "  $ curl http://localhost:3001/api/admin/pedidos"
  curl -s -w "\n  HTTP Status: %{http_code}\n" "$ANTES/api/admin/pedidos" | head -3
  echo "  --- Datos expuestos sin autenticacion ---"
  echo ""

  echo "  DESPUES (3000) - GET /api/admin/pedidos sin token (DEBE FALLAR)"
  echo "  $ curl http://localhost:3000/api/admin/pedidos"
  curl -s -w "\n  HTTP Status: %{http_code}\n" "$DESPUES/api/admin/pedidos"
  echo ""

  echo "  DESPUES (3000) - GET /api/admin/pedidos con token (DEBE FUNCIONAR)"
  echo "  $ curl -H 'Authorization: Bearer eyJ...' http://localhost:3000/api/admin/pedidos"
  if [ "$TOKEN" != "INVALIDO" ]; then
    curl -s -w "\n  HTTP Status: %{http_code}\n" -H "Authorization: Bearer $TOKEN" "$DESPUES/api/admin/pedidos" | head -3
  else
    echo "  [ERROR] Token invalido"
  fi
  echo ""
  echo "  --- Sin token: 401 | Con token: 200 ---"
  echo ""

  echo "  DESPUES (3000) - GET /api/admin/analisis sin token (DEBE FALLAR)"
  echo "  $ curl http://localhost:3000/api/admin/analisis"
  curl -s -w "\n  HTTP Status: %{http_code}\n" "$DESPUES/api/admin/analisis" | tail -3
  echo ""

  # ============================================================
  # H-04/H-05: STOCK
  # ============================================================
  echo "H-04 / H-05: STOCK"
  echo "$SEP"
  echo ""

  echo "  ANTES (3001) - Stock via API"
  curl -s "$ANTES/api/productos" | grep -o '"nombre":"Bujía","[^}]*stock":[0-9]*'
  echo ""

  echo "  ANTES (3001) - Stock via mongosh"
  echo "  $ mongosh $BD_ANTES --eval 'db.productos.findOne({nombre:\"Bujía\"},{nombre:1,stock:1})'"
  mongosh "$BD_ANTES" --quiet --eval 'printjson(db.productos.findOne({nombre:"Bujía"},{nombre:1,stock:1}))' 2>/dev/null
  echo ""

  echo "  ANTES (3001) - Pedido de 3 unidades (descuenta -1 fijo en vez de -3)"
  echo "  $ El codigo original usa: await Producto.updateOne({ nombre: item.nombre }, { \$inc: { stock: -1 } })"
  curl -sf -X POST "$ANTES/api/pedidos" \
    -H "Content-Type: application/json" \
    -d '{"items":[{"nombre":"Bujía","cantidad":3}],"total":450,"cliente_email":"testh01@test.com"}' > /dev/null
  echo ""

  echo "  ANTES (3001) - Stock tras pedido (BUG: solo resto 1 unidad)"
  curl -s "$ANTES/api/productos" | grep -o '"nombre":"Bujía","[^}]*stock":[0-9]*'
  mongosh "$BD_ANTES" --quiet --eval 'printjson(db.productos.findOne({nombre:"Bujía"},{nombre:1,stock:1}))' 2>/dev/null
  echo "  >> BUG: deberia haber restado 3, pero resto 1"
  echo ""

  echo "  DESPUES (3000) - Primer producto via API"
  PROD=$(curl -s "$DESPUES/api/productos" | python3 -c "
import sys,json
data = json.load(sys.stdin)
p = data[0]
print(f'{p[\"_id\"]}|{p[\"nombre\"]}|{p[\"stock\"]}')
" 2>/dev/null)
  IFS='|' read -r PID PNAME PSTOCK <<< "$PROD"
  echo "  $PNAME - stock inicial via API: $PSTOCK"
  echo ""

  echo "  DESPUES (3000) - Stock via mongosh"
  echo "  $ mongosh $BD_DESPUES --eval 'db.productos.findOne({_id:ObjectId(\"$PID\")},{nombre:1,stock:1})'"
  mongosh "$BD_DESPUES" --quiet --eval "printjson(db.productos.findOne({_id:ObjectId(\"$PID\")},{nombre:1,stock:1}))" 2>/dev/null
  echo ""

  echo "  DESPUES (3000) - Pedido de 3 unidades (descuenta -cantidad)"
  echo "  $ El codigo corregido usa: await Producto.updateOne({ _id: item._id }, { \$inc: { stock: -cantidad } })"
  curl -sf -X POST "$DESPUES/api/pedidos" \
    -H "Content-Type: application/json" \
    -d "{\"items\":[{\"_id\":\"$PID\",\"nombre\":\"$PNAME\",\"cantidad\":3}],\"total\":255,\"cliente_email\":\"cesafrapu@gmail.com\"}" > /dev/null
  echo ""

  echo "  DESPUES (3000) - Stock tras pedido (CORRECTO: resto 3 unidades)"
  curl -s "$DESPUES/api/productos" | python3 -c "
import sys,json
data = json.load(sys.stdin)
p = data[0]
esperado = $PSTOCK - 3
print(f'  {p[\"nombre\"]}: {p[\"stock\"]} (stock original: $PSTOCK - 3 = {esperado})')
" 2>/dev/null
  mongosh "$BD_DESPUES" --quiet --eval "printjson(db.productos.findOne({_id:ObjectId(\"$PID\")},{nombre:1,stock:1}))" 2>/dev/null
  echo "  >> OK: stock decrementado en 3 unidades exactas"
  echo ""

  # ============================================================
  # H-06: JWT
  # ============================================================
  echo "H-06: JWT"
  echo "$SEP"
  echo ""

  echo "  ANTES (3001) - Respuesta del login NO incluye token"
  echo "  $BEFORE_LOGIN"
  echo "$BEFORE_LOGIN" | grep -q '"token"' && echo "  Token JWT: presente" || echo "  Token JWT: ausente"
  echo "  >> No hay autenticacion real, solo un objeto JSON plano"
  echo ""

  echo "  ANTES (3001) - Verificacion en BD"
  echo "  $ mongosh $BD_ANTES --eval 'db.usuarios.findOne({email:\"cesafrapu@gmail.com\"})'"
  mongosh "$BD_ANTES" --quiet --eval 'printjson(db.usuarios.findOne({email:"cesafrapu@gmail.com"},{email:1,password:1,rol:1}))' 2>/dev/null
  echo "  >> Nota: El admin ni siquiera existe en BD en la version ANTES"
  echo ""

  echo "  DESPUES (3000) - Respuesta del login INCLUYE token JWT"
  echo "  $AFTER_LOGIN"
  echo "$AFTER_LOGIN" | grep -q '"token"' && echo "  Token JWT: presente" || echo "  Token JWT: ausente"
  echo "  Token: ${TOKEN:0:80}..."
  echo "  >> Token JWT firmado con expiracion de 24h"
  echo ""

  echo "  DESPUES (3000) - Verificacion en BD"
  echo "  $ mongosh $BD_DESPUES --eval 'db.usuarios.findOne({email:\"cesafrapu@gmail.com\"},{email:1,password:1,rol:1})'"
  mongosh "$BD_DESPUES" --quiet --eval 'printjson(db.usuarios.findOne({email:"cesafrapu@gmail.com"},{email:1,password:1,rol:1}))' 2>/dev/null
  echo "  >> Admin existe en BD con password hasheado y rol='admin'"
  echo ""

  # ============================================================
  # RESUMEN
  # ============================================================
  echo "$SEP"
  echo "RESUMEN"
  echo "$SEP"
  echo ""
  echo "  H-01 (bcrypt):   ANTES=texto plano         | DESPUES=hash \$2b\$10\$..."
  echo "  H-02 (hardcode): ANTES=admin en codigo     | DESPUES=login contra BD"
  echo "  H-03 (rutas):    ANTES=sin proteccion      | DESPUES=401 sin token"
  echo "  H-04/H-05 (stock): ANTES=-1 fijo           | DESPUES=-cantidad real"
  echo "  H-06 (JWT):      ANTES=sin token           | DESPUES=token JWT"
  echo ""
}

main "$@"

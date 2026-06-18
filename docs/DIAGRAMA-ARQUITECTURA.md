# Diagrama de Arquitectura del Sistema

```mermaid
graph TB
    subgraph Cliente["Cliente (Navegador Web)"]
        UI["SPA - index.html<br/>HTML + CSS + JavaScript"]
        LS["localStorage<br/>JWT Token + Sesion"]
    end

    subgraph Servidor["Servidor Node.js (Express)"]
        API["API REST<br/>Puerto 3000"]
        MW["Middleware"]
        JWT["JWT Auth<br/>jsonwebtoken"]
        BCRYPT["bcrypt<br/>Hash Contrasenas"]
        CORS["cors"]
        
        subgraph Rutas["Rutas"]
            R_PUB["/api/productos<br/>GET publico"]
            R_AUTH["/api/login<br/>/api/registro"]
            R_ADMIN["/api/admin/*<br/>CRUD + Pedidos"]
            R_ORDERS["/api/comprar<br/>/api/pedidos"]
        end
        
        subgraph Modelos["Modelos Mongoose"]
            M_USR["Usuario<br/>nombre, email, password, rol"]
            M_PROD["Producto<br/>nombre, precio, stock, categoria"]
            M_PED["Pedido<br/>usuario, productos, total, estado"]
        end
    end

    subgraph DB["Base de Datos"]
        MONGO["MongoDB<br/>localhost:27017"]
        COL["refaccionaria_gallegos<br/>- usuarios<br/>- productos<br/>- pedidos"]
    end

    subgraph Testing["Pruebas E2E (Mocha + Selenium)"]
        T_AUTH["auth.test.js<br/>5 pruebas"]
        T_PROD["products.test.js<br/>7 pruebas"]
        T_ORD["orders.test.js<br/>6 pruebas"]
        POM["Page Objects<br/>Login, Register, Home,<br/>AdminDashboard, ClientPage"]
    end

    UI -->|"fetch() / XHR"| API
    API --> MW
    MW --> CORS
    MW --> JWT
    MW --> BCRYPT
    API --> R_PUB
    API --> R_AUTH
    API --> R_ADMIN
    API --> R_ORD
    R_ADMIN -->|"requireAdmin"| JWT
    R_PUB --> Modelos
    R_AUTH --> BCRYPT
    R_ADMIN --> Modelos
    R_ORD --> Modelos
    Modelos --> MONGO
    MONGO --> COL

    Testing -->|"Selenium WebDriver"| UI
    Testing --> POM
    T_AUTH --> API
    T_PROD --> API
    T_ORD --> API

    UI --> LS

    classDef client fill:#e1f5fe,stroke:#0288d1
    classDef server fill:#fff3e0,stroke:#f57c00
    classDef db fill:#e8f5e9,stroke:#388e3c
    classDef test fill:#fce4ec,stroke:#c62828
    classDef middleware fill:#f3e5f5,stroke:#7b1fa2

    class UI,LS client
    class API,MW,Rutas server
    class MONGO,COL db
    class Testing,POM test
    class JWT,BCRYPT,CORS middleware
```

## Flujo de datos

```mermaid
sequenceDiagram
    actor C as Cliente
    participant UI as SPA (index.html)
    participant API as API REST
    participant MW as Middleware
    participant DB as MongoDB

    C->>UI: Click "Iniciar Sesion"
    UI->>API: POST /api/login {email, password}
    API->>MW: bcrypt.compare()
    MW->>DB: findOne({email})
    DB-->>MW: usuario con hash
    MW-->>API: comparacion exitosa
    API->>MW: JWT.sign()
    MW-->>UI: {token, rol, nombre}
    UI->>UI: localStorage.setItem(token)

    C->>UI: Ver productos
    UI->>API: GET /api/productos
    API->>DB: find()
    DB-->>API: lista productos
    API-->>UI: JSON productos

    C->>UI: Agregar al carrito
    UI->>API: POST /api/comprar {productos:[{_id, cantidad}]}
    API->>MW: JWT.verify()
    MW-->>API: usuario autenticado
    API->>DB: updateMany({_id}, {$inc:{stock:-cantidad}})
    API->>DB: insertOne({pedido})
    DB-->>API: pedido creado
    API-->>UI: {ticket, total}
```

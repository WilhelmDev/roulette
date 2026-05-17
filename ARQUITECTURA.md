# Arquitectura - Aplicación Ruleta

## Stack

- **Frontend**: React 18+
- **Estilos**: Tailwind CSS
- **Base de Datos**: Supabase (PostgreSQL)
- **Formateador**: Prettier
- **TypeScript**: Para type-safety

## Estructura de Carpetas

```
src/
├── components/           # Componentes React
│   ├── Login.tsx
│   ├── Roulette.tsx
│   ├── Dashboard.tsx
│   └── common/           # Componentes reutilizables
├── services/             # Lógica de negocio
│   ├── supabase.ts       # Cliente de Supabase
│   ├── roulette.ts       # Lógica de ruleta
│   └── participants.ts   # Manejo de participantes
├── constants/
│   ├── prizes.ts         # Definición de premios
│   └── config.ts         # Configuración general
├── types/
│   └── index.ts          # TypeScript interfaces
├── hooks/                # Custom React hooks
│   └── useRoulette.ts
├── pages/                # Páginas principales
│   ├── LoginPage.tsx
│   ├── RoulettePage.tsx
│   └── DashboardPage.tsx
├── styles/
│   └── globals.css       # Estilos globales
└── App.tsx               # Punto de entrada
```

## Módulos Principales

### 1. Services (Escalabilidad)

**supabase.ts**: Inicializa cliente de Supabase
**roulette.ts**: Lógica para girar ruleta, calcular resultados
**participants.ts**: Crear participante, guardar resultado

### 2. Components (UI)

Componentes desmontables y reutilizables con props claros.

### 3. Hooks

Custom hooks para lógica de estado (login, giro de ruleta, etc.)

### 4. Constants

Premios y configuración centralizados para fácil modificación.

## Flujo de Datos

```
Login (mockeado) → Ruleta → Guardar en Supabase → Dashboard
```

## Próximas Fases

1. **Fase 1** (Actual): Login mockeado + Ruleta UI + Prettier
2. **Fase 2**: Integración con Supabase
3. **Fase 3**: Dashboard con datos reales
4. **Fase 4**: Autenticación real, validaciones

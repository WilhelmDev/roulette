# 🎡 Ruleta - Documentación del Proyecto

## Descripción General

Aplicación interactiva de ruleta para sorteos con:
- **Login mockeado** (nombre y teléfono)
- **Ruleta giratoria** con animación suave
- **Dashboard** (próxima fase) para ver resultados

## Stack Técnico

| Componente | Tecnología |
|-----------|-----------|
| Frontend | React 18 (dentro de Astro) |
| Framework | Astro 6.3+ |
| Estilos | Tailwind CSS 3.3+ |
| Base de Datos | Supabase (PostgreSQL) |
| Formateador | Prettier 3.1+ |
| Lenguaje | TypeScript 5.3+ |
| Package Manager | pnpm |

## Estructura de Carpetas

```
src/
├── components/          # Componentes React
│   ├── AppClient.tsx    # Orquestador principal
│   ├── Login.tsx        # Formulario de login
│   ├── Roulette.tsx     # Componente de ruleta
├── layouts/             # Layouts Astro
│   └── App.astro        # Layout principal con Tailwind
├── pages/               # Rutas (Astro)
│   └── index.astro      # Página de inicio
├── services/            # Lógica de negocio
│   ├── roulette.ts      # Lógica de giro de ruleta
│   └── supabase.ts      # Cliente y funciones de Supabase
├── constants/
│   └── prizes.ts        # Definición de premios (EDITABLE)
├── types/
│   └── index.ts         # TypeScript interfaces
└── styles/
    └── globals.css      # Estilos globales (Tailwind)
```

## Scripts Disponibles

```bash
pnpm dev       # Iniciar servidor de desarrollo
pnpm build     # Build para producción
pnpm preview   # Previsualizar build
pnpm format    # Formatear código con Prettier
```

## Premios (Configuración)

Los premios se definen en `src/constants/prizes.ts`:

```typescript
export const PRIZES: Prize[] = [
  { id: 1, name: "iPhone 15", color: "#FF6B6B" },
  { id: 2, name: "AirPods Pro", color: "#4ECDC4" },
  // Agregar más premios aquí
];
```

Cada premio requiere:
- `id`: Número único
- `name`: Nombre del premio
- `color`: Código hex del color en la ruleta

## Flujo de la Aplicación

```
1. Usuario abre la app
   ↓
2. Completa Login (mockeado)
   ↓
3. Ve la Ruleta
   ↓
4. Hace clic en "GIRAR"
   ↓
5. Ruleta gira 3 segundos (animación suave)
   ↓
6. Resultado se muestra
   ↓
7. Se guarda en Supabase (próxima fase)
   ↓
8. Se visualiza en Dashboard (próxima fase)
```

## Fases del Desarrollo

### ✅ Fase 1: Setup Base (COMPLETADA)
- [x] Estructurar proyecto Astro + React
- [x] Configurar Tailwind CSS
- [x] Configurar Prettier
- [x] Crear componentes: Login y Roulette
- [x] Animar la ruleta
- [x] Documentación base

### 🔄 Fase 2: Integración Supabase
- [x] Configurar cliente de Supabase
- [x] Variables de entorno (.env.local)
- [x] Crear tabla de participantes
- [x] Crear tabla de resultados
- [ ] Guardar resultados en DB

### ⏳ Fase 3: Dashboard
- [ ] Crear página de dashboard
- [ ] Listar todos los resultados
- [ ] Estadísticas de premios
- [ ] Filtros por fecha/premio

### ⏳ Fase 4: Mejoras Futuras
- [ ] Autenticación real (opcional)
- [ ] Validaciones de entrada
- [ ] Restricciones de uso (1 spin por usuario/día)
- [ ] Exportar resultados
- [ ] Admin panel

## Configuración de Supabase

### Paso 1: Crear proyecto en Supabase
1. Ve a [app.supabase.com](https://app.supabase.com)
2. Crea un nuevo proyecto
3. Copia las credenciales (URL y Anon Key)

### Paso 2: Configurar variables de entorno
Copia `.env.example` a `.env.local` y completa:
```env
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Paso 3: Crear tablas en Supabase
En el SQL Editor de Supabase, ejecuta:

```sql
-- Tabla de participantes
CREATE TABLE participants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

-- Tabla de resultados
CREATE TABLE roulette_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  participant_id UUID NOT NULL REFERENCES participants(id),
  prize_id INTEGER NOT NULL,
  prize_name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

-- Índices para mejor performance
CREATE INDEX idx_results_participant ON roulette_results(participant_id);
CREATE INDEX idx_results_created ON roulette_results(created_at);
```

### Uso en componentes
```typescript
import { saveParticipant, saveRouletteResult } from '@/services/supabase';

// Guardar participante
const participant = await saveParticipant(name, phone);

// Guardar resultado
await saveRouletteResult(participant.id, prizeId, prizeName);
```

## Notas Técnicas

- **React en Astro**: Los componentes `.tsx` se cargan con `client:load` en el layout
- **Tailwind**: Configurado con soporte para archivos `.astro` y `.tsx`
- **TypeScript**: Configuración estricta heredada de Astro
- **Prettier**: Incluye plugin para Astro files
- **Supabase**: Variables de entorno con prefijo `PUBLIC_` se exponen al cliente automáticamente

## Próximas Acciones

1. Ejecutar `pnpm dev` y verificar que todo funciona
2. Probar el flujo: Login → Ruleta
3. Comenzar con la integración de Supabase

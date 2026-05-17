# Reglas de la Ruleta

## Flujo General

1. **Login**: El usuario ingresa su nombre y teléfono (mockeado)
2. **Ruleta**: El usuario gira la ruleta y obtiene un premio
3. **Dashboard**: Visualización de todos los resultados del día/período

## Premios

Los premios son modificables desde el código en `src/constants/prizes.ts`.

Cada premio tiene:
- `id`: Identificador único
- `name`: Nombre del premio
- `color`: Color en la ruleta
- `probability`: Probabilidad de salir (0-1) - opcional para ruleta uniforme

Ejemplo:
```json
[
  { "id": 1, "name": "iPhone 15", "color": "#FF6B6B" },
  { "id": 2, "name": "AirPods Pro", "color": "#4ECDC4" },
  { "id": 3, "name": "Descuento 50%", "color": "#FFE66D" }
]
```

## Mecánica de la Ruleta

- La ruleta gira con animación suave
- Duración de giro: 3-5 segundos
- Resultado se guarda en Supabase con:
  - ID del participante
  - Premio obtenido
  - Timestamp
  - Información de contacto

## Dashboard

Muestra:
- Total de participantes
- Premios más ganados
- Premios menos ganados
- Última hora de actividad
- Filtros por fecha/premio

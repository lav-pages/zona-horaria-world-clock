# Plan: Zona Horaria (World Clock)

## Objetivo
Mostrar la hora actual en otras ciudades/países para facilitar agenda de llamadas.

## Alcance MVP (una sola página)
- Selector de zona horaria (IANA).
- Lista de relojes guardados (2–5 por defecto).
- Hora local + fecha en cada zona.
- Actualización en tiempo real.

## Flujo de usuario (1 paso)
1. Usuario selecciona zonas.
2. Ve horas comparadas al instante.

## Requisitos funcionales
- Soporte zonas IANA (ej. `America/Mexico_City`, `Europe/Madrid`).
- Mostrar desfase respecto a hora local.
- Actualización automática cada segundo.

## Requisitos no funcionales
- Render eficiente.
- Legibilidad alta para planificación.
- Sin backend (usar `Intl.DateTimeFormat`).

## Implementación sugerida
- Formateo con `Intl.DateTimeFormat` + `timeZone`.
- Estado de lista de zonas favoritas.
- Tick global cada 1s para refresco.

## Criterios de aceptación
- Horas mostradas correctas por zona.
- Se pueden agregar/quitar zonas sin errores.
- La hora local comparativa es coherente.

## Tareas de ejecución
1. Diseñar UI de selector + lista.
2. Implementar formateo por zona.
3. Crear loop de actualización.
4. Agregar gestión de favoritos.
5. Probar zonas con distinto DST.


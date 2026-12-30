# Mi 2027

Organizador personal para el año 2027: ingresos, egresos, tarjetas de crédito, tareas, proyectos, metas, un emprendimiento de uñas y el pago de un departamento.

Es una PWA: se abre como página web, se instala como app en el celular o la computadora y funciona sin internet.

## Qué hace

- Registra ingresos, gastos, gastos fijos y compras en cuotas, y calcula cuánto toca pagar cada mes.
- Muestra gráficos de gasto por categoría, saldo acumulado y avance de la deuda, con el efecto de cada amortización.
- Entiende frases escritas o dictadas, como "gasté 45 en taxi y recuérdame llamar a Ana mañana a las 3", y las separa en registros que la persona revisa antes de guardar.
- Abre Google Calendar con el evento ya escrito para cada tarea o pago con fecha.

## Privacidad

Los datos se guardan en el equipo de cada persona. La app no tiene servidor propio, cuentas, publicidad ni seguimiento, y su política de seguridad (CSP) impide que el código se conecte a otros sitios. El dictado usa el servicio de voz del navegador, y Google Calendar recibe un evento solo cuando la persona lo agrega.

## Cómo está hecha

HTML, CSS y JavaScript, sin librerías.

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La app completa: diseño, cálculos y pantallas |
| `manifest.webmanifest` | Nombre, íconos y colores que usa el celular al instalarla |
| `sw.js` | Guarda la app en el equipo para que abra sin internet |
| `fuentes/`, `iconos/` | Letras e íconos |

## Probarla en tu computadora

```
npx serve .
```

Luego abre la dirección que aparece en la terminal.

Desarrollada con apoyo de Claude, un asistente de IA.

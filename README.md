# CVA 1 — Calle, Voz y Acción
**Troll Cuba · Prototipo técnico para Android y navegador**

## Ejecutar
Requiere Node.js 20.19+ recomendado.
```bash
npm install
npm run dev
```
Para compilar: `npm run build`. El resultado se genera en `dist/`.

## Estado actual
Prototipo técnico con Three.js: escena 3D procedural, personaje y coche provisionales, diez NPCs con roles, estructura de 93 fichas de misiones en cinco capítulos, HUD, controles táctiles y teclado, audio sintetizado, guardado local y service worker.

**No es todavía un juego completo ni un APK nativo.** No se han terminado las mecánicas de conducción, interacción contextual, progresión de misiones, mapa regional, minimapa ni empaquetado APK. Las 93 misiones son fichas de datos, no 93 niveles terminados. Tampoco se ha validado todavía la compilación ni el funcionamiento offline en un Android real.

## Tripo y modelos 3D
El prototipo arranca sin modelos externos. En una fase posterior se podrán incorporar modelos originales exportados desde Tripo en formato GLB dentro de `public/assets/` e integrarlos con GLTFLoader. No guardar claves API en GitHub.

## Rendimiento y tamaño
El proyecto inicial es ligero y procedural. No se garantiza rendimiento fijo en todos los Android. El objetivo futuro de 980 MB no representa el tamaño actual.

## Privacidad
No hay registro ni servidor conectado. El progreso se guarda localmente en el navegador. Consulta `privacy-policy.md`.

## Créditos
- Diseño, música y programación: Alejandro Chacon Leyet.
- Producción adicional: Rafael Daniel Lopes Díaz y Lester Castañeda Serrano.
- Productora: Troll Cuba.

Obra original, no afiliada a Rockstar Games ni a Grand Theft Auto.
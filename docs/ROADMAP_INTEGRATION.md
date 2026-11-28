# Hoja de ruta consolidada — Fase Manager 0.189 / Fase Tracking 1.91
Fecha: 28/11/2026. Estado: integración utilizable en vista previa experimental, NO validación científica ni sustitución del motor estable.
 
## Acceso y trazabilidad
- Vista previa independiente: https://aanogom429-del.github.io/Fase-manager/tracking/ (despliegue Pages aún por comprobar).
- Código de la vista previa: main/tracking/index.html, commit b191e0c28592f1db5f216b20ee92b31dea0f0a91.
- Candidato verificado: 8879966c0099c828042566fa5dfba402e9bcea70; blob HTML 3cb4be8ad7db73acbadc7db4061ba6c2f2a22db4. Copia idéntica comprobada. HTML autocontenido.
- El index.html raíz de main conserva el blob 474c0f28d14d19d6bcf9b26b287142b0543fe769 (motor 0.148); PR #5 sigue en borrador; no se fusiona todo el laboratorio.
- CI Chromium: https://github.com/aanogom429-del/Fase-manager/actions/runs/46167596438 (success, desktop y viewport móvil). No equivale a Safari/iPad físico.
 
## Inventario recuperado y estado funcional
| Bloque | Estado | Evidencia / decisión |
|---|---|---|
| DFL, trayectorias, normalización y datos de balón/eventos | Referencias de calibración y evaluación | 7 partidos ya inspeccionados; 37 clips de 5s, 925 frames a 5 Hz; 24/6/7 clips train/validation/test exploratorio. No incluir pesos ni datos brutos en la vista pública. |
| Cinemática global | Activa por elección | Calibración de desplazamiento, velocidad y aceleración; motor original por defecto. |
| Perfiles nominales por puesto y ajuste lateral de apoyo | Ensayo opcional | No son capacidades máximas medidas ni reglas tácticas validadas. |
| Ruptura 0.153 y continuidad 0.173 | Ensayo activo conjunto opt-in | Activa ambas desde el panel; conserva restricciones locales de percepción, retorno al original. |
| Ridge, balón, accesibilidad, control espacial, receptores, espacios de fase | Diagnóstico/observación | No convertir automáticamente predicciones en órdenes. Las etiquetas radiales no equivalen a etiquetas funcionales de Seirul·lo. |
| Coordinación, tercer hombre, amplitud funcional, progresión, remate, intercepción causal 0.158 | Investigación; no promover | Cadenas A-B-C observadas no demuestran intención de tercer hombre; 0.158 no intervino en ensayo ampliado; no ganancia de tiros. |
| Modelo neuronal 1.23/1.49 | Importación local opcional de JSON, observación | Agregación fija de vecinos + MLP temporal; no ST-GNN completo. 140 ventanas/2685 predicciones, discrepancia JS/PyTorch máxima 2.56e-6 m; MAE exploratorio 0.5659 m vs Ridge 0.5382 m. Pesos entrenados no disponibles en repo público. |
| Matriz táctica | Cinco sistemas F11 disponibles | 4-3-3, 4-2-3-1, 4-4-2, 3-4-3, 3-5-2. Mantener cuatro momentos del juego, seis zonas y relaciones de apoyo/cooperación como marco de diseño, no como certificación de implementación total. |
 
## Evidencia reproducible registrada
- docs/manager-0-189-audit.json: 18 simulaciones, 750 s agregados, todas seguras; 4 escenarios x13 checkpoints exactos, observador on/off, pausa/reset y cuatro presets. Comparación global vs híbrido en 255 s por configuración: pérdidas 27 vs 23; contactos con destinatario previsto 121 vs 146; tiros 2 vs 0. Discrepancia espacial menor en ambos bloques híbridos (0.09378 vs 0.10757; 0.09780 vs 0.12501). No son partidos completos ni evidencia causal plena.
- docs/tracking-1-48-real-sequences.json: transición radial 2.06% test exploratorio vs 2.00% simulado, distribuciones distintas y condiciones no emparejadas.
- docs/tracking-1-49-neural-parity.json y docs/tracking-1-50-regression.json: paridad numérica, fixture de carga/descarga y regresiones del motor.
- docs/manager-joint-0-159-audit.json y docs/manager-0-179-audit.json: experimentos aislados, decisiones de no promoción y restricciones metodológicas.
- CI #86: smoke Playwright Chromium exitoso en escritorio y viewport móvil; 22 jugadores, activación de modos, carga y descarga del fixture, cinco sistemas, cinco escenas, pausa, retorno, sin errores JS recogidos. El informe 0.189 decía pendiente; este resultado posterior cierra esa puerta técnica.
 
## Próximas puertas de la hoja de ruta (no ejecutadas)
1. Verificar despliegue público real y Safari iPad; comprobar UI, rendimiento, reanudación y guardado/importación de escenas en dispositivo.
2. Evaluar partidos simulados más largos con semillas preregistradas, análisis de pérdidas, remates, progresión, distancias interjugadores, anchura/profundidad y estabilidad por sistema y fase. Comparar original, calibrado, ruptura, continuidad y combinación, separando ablaciones.
3. Incorporar partidos reales independientes no inspeccionados; congelar particiones por partido y protocolo. Comparar secuencias emparejadas por situación y estado del balón, no solo distribuciones marginales.
4. Etiquetado experto de espacios de fase de Seirul·lo, orientación, apoyos continuidad/seguridad, ruptura, amplitud, compensación, coordinación defensiva y transiciones; acuerdo interobservador. Conservar percepción limitada al jugador.
5. Evaluar receptores e intercepción causal, coordinación y finalización en escenarios específicos. Activar una intervención únicamente con beneficio reproducible y no degradación de forma colectiva, seguridad y producción ofensiva.
6. Comparar Ridge, velocidad constante y modelos temporales/espaciotemporales entrenados; ST-GNN real solo si mejora test independiente, coste y causalidad local. No usar información omnisciente ni llamar ST-GNN al MLP actual.
7. Candidata estable: repetir regresiones y pruebas reales de navegador, auditar resultados adversos, y solo entonces sustituir raíz y cerrar PR. La vista previa permite uso formativo y exploratorio mientras tanto; no es instrumento científico validado.
 
## Uso
Abrir la vista previa; desplegar «Fase Tracking 1.91 · integración conjunta»; pulsar «Iniciar motor conjunto calibrado» para calibración y observadores. Para investigar ruptura/continuidad, pulsar el botón específico. Elegir sistemas y velocidad. Reinicio/retorno recuperan motor original; el observador es independiente. El modo neuronal no necesita cargarse para utilizar el simulador.

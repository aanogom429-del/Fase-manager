# FASE MANAGER — Auditoría de estado 0.700

11 de diciembre de 2026. Alcance: inspección del HTML del laboratorio, presets, entradas históricas, hoja de ruta, pruebas sintéticas ejecutadas en esta entrega. No auditoría exhaustiva de todos los archivos ni validación externa. Motor del laboratorio: blob `571bb1b3e5d662a8c5d9519033282fa13ca3c2cc`, commit [9ee78d7](https://github.com/aanogom429-del/Fase-manager/commit/9ee78d72d7dfc39210e2ba2141525a104672049f).

## 1. Entrega 0.691–0.700

- 0.691–0.693: observador de primera y segunda recepción, motivo de cierre antes/después de primera recepción y episodios pendientes al exportar. No atribuir una cancelación genérica a un único motivo sin diagnóstico adicional.
- 0.694–0.695: modo 357 extiende el apoyo diagonal de seguridad 354 al vuelo raso dirigido al destinatario ancho del circuito ya iniciado (último enlace, balón a <=18 unidades). Usa la posición actual del destinatario, exige percepción local del apoyo respecto a balón y receptor, conserva filtros de seguridad, distancia, llegada y función; transfiere el destino temporal al episodio posterior y registra llegada <=1.5 al contacto. No modifica física, fuera de juego ni prioridad de cobertura.
- 0.696–0.700: modo 358 intenta orientar al receptor ancho durante vuelo/control conservando acceso al balón entrante, dirección de progresión y apoyo de seguridad observado recientemente. Memoria <=.5 s solo informa perfil, nunca autoriza pase. Exige espacio y trayectoria actual/proyectada suficientes. No fuerza el perfil si no hay solución angular compatible. Usa integración de giro y control existentes.
- pre695 = risk690 +357; integrate700 = pre695 +358. Son ensayos acumulativos de la rama 0.650–0.700, no unión de todos los experimentos. 0.700 mantiene 338/339, 348–358, no incorpora 340–347, 336/337 ni 332/335. Otros presets permanecen accesibles.

## 2. Resultados de la entrega

[lab_integrate_autonomous_700.cjs](../tests/lab_integrate_autonomous_700.cjs): 162 comprobaciones, 36 secuencias de 12 s, dos semillas, tres presets, ambos sentidos, dos contracasos. Misma geometría seleccionada durante desarrollo anterior, no muestra independiente. Solo update() tras inicialización. En cuatro casos abiertos por preset:

| Indicador | 0.670 | 0.690 | 0.700 |
|---|---:|---:|---:|
| Circuitos completos | 3 | 3 | 3 |
| Avance >=5 en 2 s | 0 | 3 | 3 |
| Avance máximo medio (3 completos) | 4.84 | 5.60 | 5.60 |
| Conservación a 2 s | 3 | 3 | 3 |
| Conservación a 4 s | 3 | 0 | 0 |
| Pérdidas observadas en episodio | 0 | 3 | 3 |
| Episodios pendientes | 0 | 0 | 0 |
| Pérdidas totales de ambos equipos | 2 | 7 | 8 |

La duración ampliada resuelve el anterior límite de observación: 0.670 conservó en los tres casos completos. 0.700 registra tres pasos de modificación anticipada del destino del apoyo, una llegada y 138 propuestas de perfil (33+42+63; no giros completados). No mejora la conservación ni la progresión frente a 0.690. Sin superioridad general.

[lab_integrate_geometry_700.cjs](../tests/lab_integrate_geometry_700.cjs): 33 comprobaciones, ocho secuencias de 12 s, dos perturbaciones preexistentes y ambos sentidos. Cada motor 0.690/700: cuatro inicios, cuatro primeras recepciones, cero segundas, cuatro cancelaciones tras primera recepción. El problema dominante en estos casos está antes de llegada al jugador ancho. No se generaliza.

[lab_integrate_cancel_700.cjs](../tests/lab_integrate_cancel_700.cjs): 49 comprobaciones, diez casos espejo con episodio posterior sembrado (no cambio completo). Dos descargas con lanzamiento y contacto real, conservación 2 y 4 s con update() durante 5 s; dos rechazos de enlace bloqueado, dos elecciones de conducción con presión estable, dos cancelaciones por bloqueo introducido después de preparar y dos por vencimiento inyectado. No prueba incidencia espontánea de esos casos durante partido.

[lab_integrate_700.cjs](../tests/lab_integrate_700.cjs): 723 comprobaciones, 60 secuencias de 8 s, cinco sistemas y ambos sentidos, 0.670/700: flank/alto-auto 13037, buildup/medio-auto 13038, supportEscape/bajo-recuperar 13039. Escena, presión, actitud y semilla no factoriales. Por preset: 111 pases y 32 pérdidas totales, cinco contactos con cruce geométrico, 25 continuidades a 2 s y 13 a 4 s del equipo inicial, cero inicios de circuito. Servicio 263: 10 rasos (10 contactos, 9 tiros posteriores), 5 aéreos (4 contactos, 1 intercepción, 4 tiros posteriores), 0 pases atrás. No es eficacia goleadora ni todos los centros posibles.

Regresiones HTML final: 259 PASS rechaces/blocajes/contrapresión, 71 PASS física/coberturas, 248 PASS portero (20 saques, 7/10 largos con segunda trayectoria). Total 1545 comprobaciones (162+33+49+723+578); no son 1545 escenarios independientes. 104 secuencias comparativas y 10 casos locales, además de regresiones. JavaScript con DOM simulado/adaptador de lectura, no CI Node completa ni navegador real. Sin prueba de todas las reglas de MP1–MP11 ni partidos completos.

## 3. Mapa de versiones y decisión

| Entrada/preset | Estado |
|---|---|
| index.html, 0.148 | pública histórica, no código de laboratorio reciente |
| lab/index.html, 0.261 | laboratorio histórico |
| tracking/index.html, 0.191 | interfaz de integración histórica; no equivalencia con motor táctico 0.700 demostrada |
| lab/experimental.html | archivo actual, encabezado 0.700, varios presets |
| 0.562 consolidated | botón Simulación libre; motor principal conservado |
| 0.610 progress610 | botón verde Probar nuevo motor; no apunta a 0.700 |
| 0.599 coach596 | referencia posicional y rechaces, modos 338/339 |
| 0.670 route670 | referencia experimental recomendada para circulación y conservación en la muestra |
| 0.690 risk690 | progreso con riesgo adaptativo |
| 0.695 pre695 | aísla anticipación de apoyo |
| 0.700 integrate700 | candidato de integración de rama, no promover |

Se han inspeccionado 44 definiciones de presets congeladas (más entradas auxiliares); no 44 motores independientes. Archivo de laboratorio de 580654 caracteres, 6388 líneas; hoja de ruta histórica supera 215000 caracteres. Coste creciente de mantenimiento. El número de versión es etiqueta de entrega, no porcentaje de finalización. No afirmar que los motores más recientes incluyan todas las mejoras previas. Enlace directo ?motor=700&v=700; no verificado despliegue. Consulta de runs push del commit sin resultados; consulta web del enlace no accesible desde herramienta; no prueba de sitio caído. Safari/iPhone no probado.

## 4. Estado funcional por áreas

- Física de balón, desaceleración, orientación, control y locomoción: implementadas en laboratorio, regresiones acotadas; parámetros aún no calibrados con datos reales.
- Reglas arbitrales: implementaciones previas, no se revalidó el conjunto entero.
- Cinco sistemas: presentes en ensayos; no completada matriz por posición, carril y momento.
- Organización ofensiva: amplitud/profundidad, apoyos y posiciones útiles implementados parcialmente; concentración y desorden no resueltos de forma global.
- Circulación: primer enlace y dos pases posibles; falla segundo enlace fuera de geometría elegida, conservación después de progresar insuficiente.
- Finalización: referencias, paredes, centros y pases atrás disponibles en código; evidencia parcial de recepción/tiro, no goles/calidad/ocupación exhaustiva; sin pases atrás en muestra actual.
- Organización defensiva: alturas y actitudes, presión/cobertura/repliegue, regresiones favorables acotadas; no se demuestra equilibrio en ataque y transición en partido completo.
- Portero: salida corta/larga y segunda trayectoria, 20 saques de regresión; no validación empírica.
- Tracking: archivo histórico 0.191 verificado; falta auditar flujo de datos, formatos, cobertura, sincronización y qué parámetros del motor actual dependen de datos. No declarar calibración integrada.
- Explicabilidad y análisis: inspectores, trazas y exportación de métricas; no decisión completa individual validada ni evaluación del entrenador.
- Etapa A (motor táctico/deportivo): en desarrollo, A1–A7 y MP1–MP11 abiertos o parciales.
- Etapa B (videojuego comercial) y C (iOS): pendientes. No confundir aplicación web con app nativa o producto comercial finalizado.

## 5. Plan de consolidación y criterios de cierre

No seguir promoviendo por etiquetas crecientes ni unir todos los modos sin comparación. Usar 0.670 como comparación de conservación, 0.599 como referencia espacial y 0.562 como control de regresión. Mantener 0.700 disponible para diagnóstico. Prioridades:

1. 0.701–0.710: diagnosticar segundo enlace en las ocho perturbaciones; separar prioridad de conducción/salida de presión, perfil, falta de visibilidad y riesgo. Revisar la colocación del segundo receptor y del apoyo de seguridad antes del primer pase. Ensayar una variante conservadora sobre 0.670 y ablar 353–358 individualmente; exigir que la ventaja no sacrifique conservación a 4 s.
2. 0.711–0.730: consolidación ofensiva por sistemas, apoyo extremo-lateral, área, centros/pases atrás, paredes y finalización; medir acciones reales, conectividad, separación y equilibrio.
3. 0.731–0.750: organización defensiva y transiciones, matriz MP1–MP11 y verificación cruzada con conservación; no dar fechas ni garantía de cierre por número de versión.
4. Banco de pruebas reproducible en CI, escenarios no seleccionados durante ajuste, semillas múltiples, partidos más largos, métricas por episodio y sistema, rendimiento en móvil y despliegue real.
5. Validar tracking de forma separada y diseñar contraste con datos reales, precisión de eventos/posiciones y parámetros del motor. Después considerar estudio formativo/entrenador.
6. Simplificar interfaz y documentación: una versión de referencia explícita, un candidato, archivo histórico, etiquetas de motor realmente activo. Separar registro histórico del resumen vigente. No promover sin evidencia de superioridad.

La rama sigue experimental. La prioridad es resolver eficacia colectiva y fiabilidad antes de añadir más funcionalidades o avanzar a B/C.

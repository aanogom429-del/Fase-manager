# Fase Manager — auditoría y continuidad 0.780

22 de diciembre de 2026. Base confirmada: rama `main`, commit `16860bf113922f613ae5d0dde2a265c4c3dcf6f8`; HTML de partida `5ab82e7f1786f3573431815d0716e39733562a16`. El HTML recuperado localmente coincide byte a byte con ese blob. La hoja de ruta aún encabezaba 0.760, mientras el código del 16 de diciembre ya ofrecía 0.765 y 0.770. El título del HTML decía 0.750 y el encabezado 0.700. Se corrigen estas etiquetas para identificar el laboratorio, no el motor seleccionado.

## Estado real

| Motor/área | Estado y decisión |
|---|---|
| Principal 0.562 | Motor de referencia en Simulación libre; intacto. |
| 0.610 | Botón verde experimental previo; intacto. |
| 0.670, 0.738 | Referencias experimentales de conservación y pase atrás/ataque, respectivamente; no son versiones completas acumulativas. |
| 0.749 | Referencia defensiva: relevos y trayectorias de cobertura. |
| 0.760 | Diagnóstico de cobertura limitada y transición; sin promoción. |
| 0.765 | Observador simétrico de recuperaciones; defensa749 +368. |
| 0.770 | Presión/contención/repliegue según acceso, cobertura y equilibrio; observe765 +369. Conservador dentro de los dos primeros segundos; no promover. |
| 0.780 | transition770 +370, ensayo optativo con diagnóstico en ambos comparadores y actualización selectiva de intención. |
| Organización ofensiva | Apoyo, amplitud, profundidad, circulación y salida de meta presentes; calidad de segundo enlace, paredes/tercer hombre, ocupación de área y conservación tras progresar pendientes de consolidación. |
| Física y reglamento | Implementaciones en laboratorio; no se ha revalidado toda la matriz de reglas ni calibrado parámetros con tracking real. |
| Tracking y espacios de fase | Observadores, exportación y modelos opcionales presentes; contraste externo, formatos/sincronización, validación de relación fase/intervención/ayuda/cooperación y utilidad formativa pendientes. |
| Producto | Etapa A en desarrollo; A1–A7 y MP1–MP11 no se dan por cerrados. Etapas B (producto comercial) y C (iOS nativo) pendientes. |

## Diagnóstico de la base 0.770

Repetición de `lab_transition_770.cjs` sobre HTML anterior, cuatro combinaciones escena/semilla: trap/13002 (6 s), progression/13065, finish/13064, flank/13101 (12 s). Ambas direcciones, alturas baja/replegar, media/auto y alta/recuperar. 48 secuencias (24 por motor), 288 comprobaciones. Pérdidas observadas 29 vs 15 para 0.765/0.770; recuperaciones <=2 s 10 vs 2; >2 y <=5 s 7 vs 2; expiradas 5 vs 5; pendientes 7 vs 6. Sin censuras. Las pérdidas son episodios endógenos de ambos equipos, no idénticas exposiciones; no interpretar menos pérdidas como efecto causal ni comparar tasas sin considerar censura y diferente posesión. Mala evidencia para promover 0.770. Las cifras de destino y actividad de 0.770 original coinciden con 0.770 instrumentado para las 18 secuencias comunes (trap, progression 13065 y finish): no es comparación de posiciones punto a punto.

## Bloque 0.771–0.780 implementado

- 0.771–0.776: observador común de los primeros dos segundos con poseedor contrario reconocido (modo 368). Por equipo, episodios con lectura, actitud efectiva, diferencia con el plan, prioridad de emergencia, proximidad del presionante <=3, cobertura real (>=3 detrás del balón, >=2 detrás del presionante, desvío transversal <=10), doble proximidad física de jugadores de campo, avance rival >=5 unidades longitudinales por episodio, diferencia final de destino longitudinal >2 respecto al destino conservador del bloque. Origen del episodio en contacto que cambia equipo. Los pasos observados no son eventos independientes ni causalidad; la cobertura descrita es geométrica, no protección demostrada. No hay lecturas de actitud durante vuelo sin poseedor. Exportación JSON auditoría, con las transiciones pendientes y revisión 0.780. La observación no altera política ni RNG.
- 0.777–0.780 (modo 370): en la primera lectura conservadora o degradación efectiva de actitud, si el presionante tiene un destino de intención vigente >2 unidades hacia la portería rival respecto al nuevo destino conservador, permite recalcular ese destino. No afecta al resto del bloque, órdenes explícitas, lecturas de emergencia, física, velocidad, posición, reglamento ni modelo de llegada. No actualiza repetidamente una misma actitud ni fuerza recuperar balón. Etiqueta 0.780 optativa y acceso por `?motor=780&v=780`. Lista de modos de arranque/compatibilidad actualizada.

## Comparativa reproducible 0.770 / 0.780

`tests/lab_transition_780.cjs`, 60 secuencias (30 por preset), 780 comprobaciones, 5 combinaciones, mismas tres alturas y dos sentidos: trap/13002 6 s; progression/13065, finish/13064, progression/13172, buildup/13173 12 s. Las dos últimas semillas se añaden en esta entrega. De las 60 secuencias, 24 usan las nuevas combinaciones. No son partidos completos ni muestra poblacional.

| Indicador | 0.770 | 0.780 |
|---|---:|---:|
| Episodios de pérdida | 30 | 30 |
| Recuperados <=2 s | 5 | 5 |
| Recuperados >2 y <=5 s | 5 | 5 |
| Vencidos | 9 | 9 |
| Censurados / pendientes | 0 / 11 | 0 / 11 |
| Lecturas efectivas (pasos) | 3982 | 3986 |
| Plan y actitud efectiva distintos por prioridad | 238 | 238 |
| Lecturas de emergencia | 200 | 200 |
| Proximidad física del presionante (pasos) | 1385 | 1428 |
| Cobertura geométrica física (pasos) | 1871 | 1895 |
| Doble proximidad física en ventana de transición (pasos) | 115 | 115 |
| Destino final más adelantado que consigna conservadora >2 (pasos) | 31 | 23 |
| Relecturas efectivas por modo 370 | 0 | 2 |
| Episodios con avance rival >=5 bajo posesión observada | 0 | 0 |
| Pérdidas / pases en ventana completa | 30 / 131 | 30 / 130 |
| Relevos rápidos / destinos duplicados | 0 / 0 | 0 / 0 |
| Separación longitudinal insuficiente factible / limitada | 0 / 176 | 0 / 176 |

La discrepancia de 238 lecturas proviene en buildup/13173 de una prioridad de proteger (no un fallo de asignación); las 200 emergencias se registran en trap. El contador de destinos finales puede incluir efectos de otras capas; no es una medida exclusiva de caché. Las dos relecturas autónomas aparecen en progression/13065. Se reduce ese indicador en 8 pasos, sin aumento de recuperaciones ni reducción de doble proximidad. Muestra pequeña y resultados descriptivos: no demostrar superioridad.

`tests/lab_transition_controlled_780.cjs`: 368 comprobaciones, 36 casos locales (dos sentidos × dos presets × nueve condiciones, pérdidas sembradas mediante capture), seis actualizaciones de intención en candidato (incluidos dos casos por llamada del bloque real), ningún cambio en control. Casos negativos: destino ya conservador, demora vencida, emergencia, actitud continuada, destino retrasado, orden explícita. Posición y velocidad conservadas en pruebas. Verifica etiqueta del motor activo. `lab_transition_controlled_770.cjs`: 54 comprobaciones, diez casos locales. Neutralidad y repetición: `lab_transition_780.cjs` con `observer` y `repeat` (progression/13065 6 s), 348 comprobaciones, 24 secuencias; empate de diez métricas por par. Regresiones: 259 rechaces/blocajes/contrapresión y 248 portero. Total final: 2057 comprobaciones (780+368+54+348+259+248) en DOM simulado; 84 secuencias comparativas, 46 casos locales y regresiones. No confundir comprobaciones con escenarios independientes; no CI completa ni navegador real, Safari, iPad, partidos completos ni tracking empírico.

### Comandos de repetición (desde raíz del repositorio)

```sh
node tests/lab_transition_780.cjs trap 13002 720
node tests/lab_transition_780.cjs progression 13065 1440
node tests/lab_transition_780.cjs finish 13064 1440
node tests/lab_transition_780.cjs progression 13172 1440
node tests/lab_transition_780.cjs buildup 13173 1440
node tests/lab_transition_780.cjs progression 13065 720 observer
node tests/lab_transition_780.cjs progression 13065 720 repeat
node tests/lab_transition_controlled_780.cjs
node tests/lab_transition_controlled_770.cjs
node tests/lab_coach_rebounds_599.cjs
node tests/lab_keeper_520.cjs
```

## Decisión y bloque siguiente

Mantener 0.562 principal, 0.610 botón verde y 0.749 referencia de defensa. 0.780 disponible como experimento, no promovido. Entradas HTML históricas intactas. Comprobación posterior al commit 2d6620d: [GitHub Pages](https://aanogom429-del.github.io/Fase-manager/lab/experimental.html?motor=780&v=780) carga en Chrome, encabezado Laboratorio 0.780, motor 0.780 activo, botones 0.562/0.610 conservados y estado de conducción del azul tras el arranque. Es una prueba de arranque, no una validación de partido completo ni Safari/iPad. Los identificadores 0.780 y 0.770 son versiones de ensayo, no porcentaje de finalización.

0.781–0.790: introducir una batería específica de pérdida neutralizada en campo propio/medio/rival, con ubicación y distancia real entre presionante y cobertura perturbadas, horizontes completos a 2 y 5 segundos y semillas no usadas para ajustar. Distinguir prioridad de proteger, cesiones al portero, pérdida en duelo o intercepción y ventana en vuelo; medir progresión rival también con contactos/pases completados y protección real de pase y tiro. Evaluar por separado 115 pasos de doble proximidad física tras pérdida (no 115 eventos): ¿inercia, relevo, posición inicial o dos destinos? Exigir evidencia dinámica de reducción sin empeorar recuperaciones ni crear nuevas coberturas factibles insuficientes. Mantener el candidato aislado si no supera control. Después, matriz por sistemas/momentos, partidos más largos, prueba en navegador real/Safari y validación externa con tracking; no avanzar a producto comercial o app nativa por numeración.

# Hoja de ruta vigente · 0.780 ensayo de transición / principal 0.562

22 de diciembre de 2026. Auditoría: [estado 0.780](docs/AUDITORIA_ESTADO_0780.md). Base confirmada `16860bf` (0.770 ya implementado; hoja previa desactualizada). Laboratorio HTML `d971a47`, encabezado actualizado; el motor principal y botón verde no cambian. `observe765 = defense749 +368`, `transition770 = observe765 +369`, `transition780 = transition770 +370` (no unión de todas las ramas). Selector optativo y acceso `?motor=780&v=780`.

- 0.761–0.770: recuperado el trabajo real del 16/12. Comparación nueva en HTML anterior, 288 comprobaciones/48 secuencias: 0.765 registra 29 pérdidas, 10 recuperaciones <=2 s, 7 >2 y <=5 s, 5 vencidas, 7 pendientes; 0.770 registra 15 pérdidas, 2+2 recuperaciones, 5 vencidas, 6 pendientes. Diferentes exposiciones y episodios endógenos: no demuestra ventaja de política, no promover.
- 0.771–0.776: diagnóstico de actitud efectiva (incluida prioridad de emergencia/protección), cobertura/proximidad físicas, avance observado, destino final discrepante y episodios pendientes al exportar. Observador común y neutral en experimentos 0.765/770/780. 0.777–0.780: modo 370 permite relectura solo del presionante en primera actitud conservadora o degradación, si conserva una intención vigente >2 unidades hacia portería rival respecto de nueva consigna; respeta órdenes, emergencia y dinámica física.
- 60 secuencias comparativas (dos sentidos, tres alturas, cinco escena/semilla, dos presets, 6/12 s) y 780 comprobaciones. 0.770/0.780: 30 pérdidas, 5 recuperadas <=2 s, 5 posteriores hasta 5 s, 9 vencidas, 11 pendientes por motor. 3982/3986 lecturas efectivas; 238/238 discrepancias por prioridad de protección, 200/200 de emergencia. Destinos finales más adelantados que consigna: 31/23 pasos; dos relecturas autónomas en 0.780. Doble proximidad de transición: 115/115 pasos, no eventos independientes. Sin superioridad general. 368 comprobaciones de 36 casos locales 0.780, 54 de diez casos 0.770, 348 de neutralidad/repetición y 507 de regresiones portero/rechace; total final 2057 comprobaciones. DOM simulado; no partido completo, CI completa, navegador real ni contraste empírico.

**Decisión:** conservar 0.562 principal, 0.610 botón verde y 0.749 referencia defensiva; 0.780 optativo. 0.781–0.790: batería específica de pérdidas con geometría perturbada y ventana completa; distinguir doble proximidad por inercia/relevo/destino, medir protección real de pase y tiro y progresión rival antes de integrar. A1–A7, MP1–MP11 y etapas A–C permanecen abiertos o parciales; Pages comprobado en Chrome: el enlace directo carga el encabezado 0.780, muestra motor 0.780 activo y la simulación reporta una conducción; Safari/iPad pendientes. No promover por número de versión.

---

# Hoja de ruta vigente · 0.760 ensayo cobertura y transición / 0.749 referencia defensiva / principal 0.562

16 de diciembre de 2026. Partida 0.749 (blob 7419cce). HTML [e911772](https://github.com/aanogom429-del/Fase-manager/commit/e911772f538c289450780efd9e26f4266ef3e02b), observación de transición [a40997c](https://github.com/aanogom429-del/Fase-manager/commit/a40997c7bdc79cb6866a76a0033fff91e27b2454). defense760 = defense749 +367; no incorpora 365/366 ni 363. Selector y URL ?motor=760&v=760.

- 0.751–0.754: [lab_defense_ablation_760.cjs](tests/lab_defense_ablation_760.cjs), 146 comprobaciones, 48 secuencias de 6 s (trap/13002 y progression/13063, dos sentidos, tres alturas, cuatro presets). Trap: cambios rápidos de presionante (<.4 s) 117/0/0/117 para base/336+337/solo336/solo337, y cobertura longitudinal insuficiente 28/49/49/28. Progression: cambios rápidos 451/0/1/494; doble proximidad física 166/0/268/134 pasos; pérdidas totales 6/6/8/10. 336 estabiliza relevos en esta muestra, pero 337 complementa la trayectoria; no promover aislados. No confundir pasos con eventos independientes.
- 0.755–0.757: traza trap azul alta muestra presionante con destino x94.73 (defensa roja, línea propia x100, margen interior x98), por lo que separación longitudinal 3.5 no cabe. Modo367 distingue profundidad factible y limitada, conserva máxima profundidad longitudinal posible junto a línea de fondo y ajusta destino lateral de cobertura sin cambiar física. Conserva búsqueda de trayectorias fuera de esa limitación. No garantiza protección efectiva de pase o tiro.
- 0.758–0.760: observador de cambios de posesión en capture, episodio para equipo que pierde, recuperación real por ese equipo <=2 s o >2 y <=5 s, vencimiento, censura y pendiente. No cambia política de contrapresión ni atribuye causalmente recuperación a un defensor. [lab_defense_760.cjs](tests/lab_defense_760.cjs), 244 comprobaciones, 48 secuencias comparativas (36 de 6 s: trap/13002, progression/13063, finish/13064; 12 de 12 s: progression/13065, argumento final 1440 pasos). En las 36 cortas, 0.749/0.760 empatan: 4204 pasos con mismo poseedor por motor, cero relevos rápidos, 69 pasos de doble proximidad, 148 con separación longitudinal <3.49; los 148 ocurren sin profundidad geométrica suficiente, cero casos factibles. Pérdidas totales 18 por motor. 0.760 registra 18 pérdidas, cuatro recuperaciones <=2 s, tres posteriores hasta 5 s y 11 pendientes. En muestra extendida, 0.749/0.760: 15/16 pérdidas, 417/478 pasos con profundidad limitada y separación <3.49, cero fallos factibles y cero dobles proximidades; 0.760 registra 16 episodios, siete recuperaciones <=2 s, cuatro hasta 5 s, cinco pendientes. Contabilidad verificada por secuencia y resultados congelados antes de reiniciar. No se observaron vencimientos ni censuras en esas muestras; no demostrar eficacia del mecanismo ni tasa general de recuperación. La prueba extendida se ejecutó con adaptación equivalente en memoria antes de parametrizar el archivo.
- Regresiones sobre HTML final: 259 PASS rechaces/blocajes/contrapresión y 248 PASS portero. Total 897 comprobaciones (146 +244 +507), pruebas de ablación sobre HTML inicial y pruebas de comparación/regresión sobre HTML final, DOM simulado/adaptador JS; no CI Node completa, navegador real, partidos completos ni tracking.

**Decisión:** conservar principal 0.562, botón verde 0.610, referencia ofensiva 0.738 y referencia defensiva 0.749. 0.760 diagnóstico experimental, no promoción por ligera regresión en secuencia extendida. Objetivos pendientes: contraste de protección real de pase/tiro en límite de portería, recuperación de transición con ventana completa y comparador equivalente, nueva política presión tras pérdida vs repliegue, paredes completas/tercer hombre y ocupación real de área. Siguiente 0.761–0.770: comparar transiciones con observador simétrico independiente de política, ensayar presión tras pérdida solo con acceso/cobertura y repliegue si no, validar en geometrías y semillas nuevas antes de integrar. No cerrar A1–A7, MP1–MP11 ni etapas A–C. Despliegue Pages/Safari pendiente.

---

# Hoja de ruta vigente · 0.750 ensayo área y paredes / 0.749 ensayo defensivo / principal 0.562

15 de diciembre de 2026. Partida 0.738 (pase atrás aislado), no 0.740 por regresión previa. HTML [22392a3](https://github.com/aanogom429-del/Fase-manager/commit/22392a37577075f789af7f52b5aa8b3583e25c48), ajuste de ruptura [4a0b96c](https://github.com/aanogom429-del/Fase-manager/commit/4a0b96cc19a4465c5a3b37da2dd3dc614fd62411), rama defensiva [5ce31c8](https://github.com/aanogom429-del/Fase-manager/commit/5ce31c82426584c4f32f3f8eab6ab80147d031eb). box745 = cutback738 +365; wall748 = cutback738 +366; attack750 = cutback738 +365+366; defense749 = cutback738 +336+337. 0.749 no se acumula en 0.750.

- 0.741–0.745 (365): en posesión real, sector ancho y profundidad >=82, propone referencia cercana a portería (92, lateral próximo), segunda referencia/ala lejana (89, lateral opuesto) y apoyo retrasado (82). Ajuste a línea de fuera de juego, filtros de destino reservado, compromiso defensivo, pivote, única salida y llegada viable para extra. No obliga a ocupar las tres posiciones si no hay perfiles/disponibilidad; no certifica llegada real. Contador de asignaciones por paso, no de jugadores distintos.
- 0.746–0.748 (366): pared con primer pase visible, perfil ejecutable, riesgo/espacio proyectado; desmarque reducido de 12 a 8 unidades con llegada estimada <=2.35 s y destino dentro del área; retorno revalidado con perfil, riesgo y espacio futuro. Protege actor en equilibrio/cobertura, destinos reservados; audita primer pase, retorno y contactos reales. Conserva ventana de 2.5 s y prioridades anteriores. No se implementa una nueva política de tercer hombre.
- [lab_area_wall_controlled_750.cjs](tests/lab_area_wall_controlled_750.cjs): 35 comprobaciones, diez casos espejo. Dos casos asignan delantero y apoyo retrasado; dos mantienen al interior de equilibrio fuera de la asignación. Dos planes de pared viables; dos rechazos de enlace bloqueado y dos de actor comprometido. En ejecución de política completa, un primer pase llega al destinatario, el otro caso no inicia pared; cero devoluciones reales. No acreditar pared completa ni ocupación simultánea de tres zonas.
- [lab_attack_750.cjs](tests/lab_attack_750.cjs): 482 comprobaciones, 40 secuencias de 8 s, cinco sistemas y ambos sentidos: flank semilla 13052, trap semilla 13063. Flank: por preset 10 servicios con contacto, siete remates posteriores, seis pérdidas; cero asignaciones nuevas. Trap: diez pérdidas por preset, cero servicios, 460 asignaciones nuevas por paso en 0.750, cero paredes nuevas en ambos conjuntos. No mejora colectiva demostrada.
- 0.749: aislamiento de mecanismos ya existentes 336 (relevo) y 337 (trayectorias) sobre 0.738, no nueva política de transición. [lab_defense_749.cjs](tests/lab_defense_749.cjs): 111 comprobaciones, 36 secuencias de 6 s (trap/13002, progression/13063, finish/13064; dos sentidos, tres alturas, dos presets). En 4241 vs 4204 observaciones de pasos con mismo poseedor, cambios rápidos de presionante (<.4 s) 568 vs 0, doble proximidad física (<3) 235 vs 69, destinos simultáneos a <5 del balón 0 en ambos; cobertura longitudinal insuficiente (<3.49 detrás del presionante) 127 vs 148, agravamiento concentrado en trap azul presión alta. Pérdidas totales de ambos equipos 18 por preset. Conteos de pasos, no eventos independientes ni eficacia en partidos completos. Preservar ensayo aislado y resolver cobertura antes de promover.
- Regresiones: 76 comprobaciones órdenes defensivas, 145 relevos históricos, 37 pase atrás 0.738/0.740 y 19 adaptación en memoria del mismo fixture para 0.750 (dos contactos, un tiro). Total 905 comprobaciones en baterías descritas; las de área/pared, ataque y algunas regresiones preceden la incorporación de selector 0.749, sin cambio en sus políticas. DOM simulado/adaptador JS; no CI Node completa ni navegador real.

**Decisión:** conservar 0.562 principal, 0.610 botón verde y 0.738 referencia ofensiva de esta rama. 0.745/748/749/750 optativos, sin promoción. Próximo 0.751–0.760: aislar contribución 336/337 y corregir cobertura en presión alta/finalización, validar transición tras pérdida con recuperación real, completar pared/tercer hombre y ocupación del área con llegada física si hay evidencia. No cerrar A1–A7, MP1–MP11 ni etapas A–C por etiqueta. Despliegue Pages, Safari, partidos completos y tracking pendientes.

---

# Hoja de ruta vigente · 0.740 ensayo ofensivo / principal 0.562

15 de diciembre de 2026. Partida 0.730 (blob 7114b5c). HTML [d1d74b8](https://github.com/aanogom429-del/Fase-manager/commit/d1d74b8fa19615bc1114c7e93f63b21acc36adee), separación de ensayos [80a0d87](https://github.com/aanogom429-del/Fase-manager/commit/80a0d87d58a406c589e846ed0df0d61bf970df65). profile735 = support730 +363; cutback738 = support730 +364; attack740 = support730 +363+364. No promover.

- 0.731–0.735: trazas de los dos casos abiertos 13017 muestran apoyo observado al principio, luego fuera del ángulo visual (111–140 grados) mientras aumenta la separación y se cierra la trayectoria; al inicio el receptor tiene espacio suficiente y no necesita descargar. No extrapolar a todos los fallos. Ensayo de escaneo en posesión descartado antes de publicar: en dos casos abiertos 13017 pierde conservación a 8 s frente a 2/2 del control. Modo 363 amplía destinos de apoyo lateral hacia altura del balón (2,0,-2 adicionales en dirección longitudinal), conserva filtros de seguridad y separación, favorece ángulo respecto a progresión, reutiliza perfil de recepción 358 durante vuelo/control con memoria reciente, sin autorizar pases ciegos. No cambia física ni fuerza un giro. 
- 0.736–0.740: modo 364 permite pase atrás desde las proximidades de línea de fondo (distancia a gol <=12, sector ancho), hacia receptor visible en zona central a 9–19 unidades de gol, retrasado >=3 respecto a poseedor, distancia de pase 7–30, perfil <=60 grados, riesgo actual/proyectado <=2.5, separación >=3 y espacio >=5.5. Conserva prioridad de remate y combinaciones previas; si no existe opción delega a servicio 263. Reutiliza ejecución, reglamento y observador de servicio. No incorpora nueva pared, tercer hombre ni modifica ocupación del área o equilibrio defensivo.
- [lab_attack_740.cjs](tests/lab_attack_740.cjs): 436 comprobaciones, 48 secuencias de 16 s, dos semillas, dos sentidos, seis geometrías heredadas. 0.730 vs 0.740: 13/16 circuitos ambos, conservación a 4 s 13/13 vs 12/13; a 8 s 9/13 vs 6/13. Pérdidas totales de ambos equipos 32 vs 43. En 0.740 11 episodios de llegada del apoyo, cero con salida que cumple filtro y cero solicitudes de descarga. El perfil aplicado registra propuestas por paso, no giros completados. No superioridad; conservar 0.730 como referencia de esta rama. No se demuestra utilidad aislada de 363.
- [lab_cutback_controlled_740.cjs](tests/lab_cutback_controlled_740.cjs): 37 comprobaciones, 12 casos locales espejo (6 por preset 0.738/0.740). Por preset dos pases atrás seleccionados por política completa, lanzados y recibidos por destinatario, un tiro posterior, sin pérdida en ventana de 3 s; cuatro contracasos bloqueado/oculto rechazan acción. No es circuito completo ni eficacia goleadora.
- [lab_cutback_738.cjs](tests/lab_cutback_738.cjs): 241 comprobaciones, 20 secuencias de 8 s, cinco sistemas, ambos sentidos, flank/medio-auto semilla 13052. 0.730 y 0.738: 10 centros rasos con contacto por motor, siete tiros posteriores por motor, cero pases atrás, seis pérdidas totales por motor. Modo 364 no seleccionado en estos casos; no acredita superioridad. Regresiones 259 + 248 PASS sobre HTML previo a añadir selector aislado (sin cambio de política). Total 1221 comprobaciones de las baterías descritas, no escenarios independientes; DOM simulado/adaptador JS, no CI Node completa ni navegador real.

**Decisión:** conservar principal 0.562, botón verde 0.610, 0.670 referencia de conservación y 0.730 referencia de esta rama. Mantener 0.735/738/740 optativos y no promover 0.740. Próximo 0.741–0.750: conservar mecanismo de pase atrás aislado, validar llegada y ocupación escalonada de área y paredes/tercer hombre con contactos reales, revisar equilibrio defensivo y comenzar contraste de presión/coberturas/transiciones sin declarar cerrada la fase ofensiva. Mantener matriz A1–A7, MP1–MP11 y etapas A–C abiertas. Despliegue Pages, Safari, partidos completos y tracking pendientes.

---

# Hoja de ruta vigente · 0.730 ensayo apoyo y descarga / principal 0.562

15 de diciembre de 2026. Se recuperó el incremento de motor ya existente [2f024ba](https://github.com/aanogom429-del/Fase-manager/commit/2f024bade12b687af5e2f409fd321f95caab5e83), cuya hoja de ruta aún indicaba 0.720. Auditoría añadida al HTML [13e101a](https://github.com/aanogom429-del/Fase-manager/commit/13e101adedd2569e874f48ce9d11ebbbee9ce552). support725 = keep720 +361; support730 = support725 +362. No fusión de todas las ramas.

- 361: un interior no comprometido en equilibrio/cobertura puede anticipar apoyo diagonal durante vuelo final o hasta tres segundos tras recepción ancha. Distancia respecto al receptor 8–22, mantiene separación de destinos >=7, desvío de destino base <=9, desplazamiento <=10 y llegada estimada <=1.2 s, percepción local, espacio y trayectoria. No desplaza pivote, delantero o jugadores abiertos. Retención de destino hasta .65 s, revalidable. No equivale a coordinación completa lateral-extremo.
- 362: permite descarga visible con preparación angular limitada a 110 grados y .4 s, conserva filtros de seguridad y revalida durante preparación, cancela por cierre o vencimiento. Auditoría añadida: contactos de receptor intencionado, intercepción u otro receptor; episodios con llegada física del interior a <=1.5 de destino y episodios en que el apoyo llegado cumple además fm730Safe desde la percepción del receptor ancho. No alterar decisiones en la auditoría.
- [lab_support_730.cjs](tests/lab_support_730.cjs): 436 comprobaciones, 48 secuencias de 16 s, dos semillas, dos sentidos, seis geometrías heredadas del bloque anterior. 0.720 y 0.730: 13/16 circuitos, 13/13 conservados a 4 s, 9/13 a 8 s, cuatro pérdidas dentro de 8 s por motor; 0/8 inicios en contracasos. Pérdidas totales de ambos equipos 35 vs 32. 0.730 registra 1063 pasos de destino de apoyo modificado (no 1063 apoyos independientes), siete episodios de llegada física, cero con salida que cumple filtro desde el receptor, cero solicitudes de descarga. No generaliza el segundo enlace en wider (1/4 por motor) ni demuestra mejor conservación.
- [lab_support_controlled_730.cjs](tests/lab_support_controlled_730.cjs): 49 comprobaciones, diez casos espejo con episodio sembrado, no circuito completo. Dos descargas con lanzamiento/contacto real y conservación a 4 s, dos rechazos de enlace bloqueado, dos casos sin cierre sin acción especial, dos cancelaciones por bloqueo introducido durante preparación y dos por vencimiento inyectado. Total 485 comprobaciones en HTML final con DOM simulado/adaptador de lectura JS. No nueva batería integral de regresiones, CI Node, navegador real, partidos completos ni tracking.

**Decisión:** 0.730 experimental, principal 0.562 y botón verde 0.610 intactos, 0.670 referencia de conservación. No promoción. 0.721–0.730 parcial: apoyo y descarga implementados, evidencia local y diagnóstico autónomo; coordinación completa lateral-extremo, paredes, tercer hombre, ocupación del área, centros/pases atrás y equilibrio durante finalización siguen abiertos. Antes del bloque defensivo 0.731–0.740, resolver disponibilidad perceptiva/geométrica del apoyo y validar finalización con acciones reales o mantener esos objetivos abiertos explícitamente. No declarar cierre por etiqueta numérica. A1–A7, MP1–MP11 y etapas A–C pendientes según criterios. Despliegue Pages no verificado.

---

# Hoja de ruta vigente · 0.720 ensayo de continuidad segura / principal 0.562

15 de diciembre de 2026. Partida 0.710 (blob 6f8a12b). Nuevo HTML experimental: [a3b57a6](https://github.com/aanogom429-del/Fase-manager/commit/a3b57a6a2150dc06a81778fb949f7263a88c5dc3). Prueba [lab_keep_720.cjs](tests/lab_keep_720.cjs). No promoción.

- 0.711–0.714: traza de propietario/vuelo de 0.710 en caso abierto azul, semilla 13017: recepción ancha t=3.05 s, primera pérdida t=7.80 s (4.75 s después), seis cambios posteriores hasta t=11.42. Nuevo observador separado de 8 s, contabiliza pérdida, censura, conservación y pendiente, con pérdida tardía desde 4 s. Etiquetas longDuelLost y longFlightLost indican estado observado en paso anterior (posesión/vuelo), no causa mecánica acreditada. No altera ventana de 4 s existente.
- 0.715–0.720: keep720 = relay710 +360. En posesión de un equipo con circuito completado hace <=6 s, fuera del último 30% de campo, si espacio percibido proyectado <=8 y disminuye >=1, compara salidas visibles de 6–26 unidades, perfil <=60 grados, riesgo actual/proyectado <=2.5, separación >=3, espacio receptor >=6 y ventaja futura >=1.5. Prioriza progresión visible que cruza oposición (>=6 de avance); si no hay salida y pos261Carry ofrece trayecto válido, acorta objetivo al 35%, valida espacio >=5.5 y separación >=3.8, reevalúa a .2 s. Delega si no hay alternativa. Conserva acciones prioritarias previas, no impone retirada, no modifica física ni posiciones de compañeros. Selector y URL ?motor=720&v=720.
- Pruebas sobre HTML del repositorio con DOM simulado/adaptador de lectura JS: 340 comprobaciones, 48 secuencias de 16 s, dos semillas (13017/13028), dos sentidos, seis geometrías (incluye middle nueva); no muestra independiente. En 16 situaciones abiertas/perturbadas por motor, ambos completan 13 circuitos. Conservación a 4 s: 12/13 frente a 13/13; a 8 s: 7/13 frente a 9/13; pérdidas dentro de 8 s: 6 frente a 4, sin censura ni pendientes. Geometría wider sigue completando solo 1/4 por motor; 0.720 conserva ese episodio. Ocho contracasos por motor sin inicios. En toda la ventana de 16 s, pérdidas de ambos equipos: 27 frente a 35; no atribuirlas todas a circuito inicial. En abiertas semilla 13028, 0.720 empeora conservación a 8 s en rojo y pérdidas totales en azul. Modo 360 selecciona conducciones cortas (12), ninguna descarga, por lo que su rama de pase carece de evidencia dinámica en esta muestra. No declarar mejora general.
- Regresiones sobre HTML final: 259 PASS rechaces/blocajes/contrapresión (lab_coach_rebounds_599.cjs), 248 PASS portero (lab_keeper_520.cjs). Total 847 comprobaciones, no escenarios independientes. No CI Node, navegador real, partidos completos ni contraste con tracking.

**Decisión:** conservar 0.562 principal, 0.610 botón verde y 0.670 referencia de conservación; 0.710/0.720 experimentales. Siguiente 0.721–0.730: abordar disponibilidad del apoyo de seguridad sin atraer marcas, recepción ancha y coordinación lateral-extremo; probar descarga con contacto real y contracasos, además de iniciar paredes, centros y pases atrás con ocupación del área si las pruebas lo permiten. No promover por número de versión. A1–A7, MP1–MP11 y etapas A–C mantienen criterios abiertos. Despliegue Pages no verificado.

---

# Hoja de ruta vigente · 0.710 ensayo de segundo enlace / principal 0.562

15 de diciembre de 2026. Auditoría de partida: [0.700](docs/AUDITORIA_ESTADO_0700.md), contrastada con el HTML real (blob 571bb1b). Nuevo código experimental: [2c68b59](https://github.com/aanogom429-del/Fase-manager/commit/2c68b5998b8e72f91b5b3f2350942098d71748f0). Prueba reproducible [lab_relay_710.cjs](tests/lab_relay_710.cjs).

- 0.701–0.704: diagnóstico de segundo enlace sobre 0.670 y aislamiento individual de 353–358. En la primera semilla, activar solo 353 produce avance >=5 y pérdida en 2/2 episodios abiertos, frente a conservación 2/2 sin 353. 354/355/356/357/358 por separado conservan 2/2; algunos dependen de otros modos y no constituyen una prueba de eficacia individual ni una ablación leave-one-out de 0.700. En geometrías perturbadas de 0.670 hay fallos de perfil/memoria y contactos de otro jugador, no un único fallo de colocación.
- 0.705–0.710: ensayo relay710 = route670 +359. Tras primera recepción válida de circuito activo, prueba el segundo pase hacia jugador ancho antes de conducción genérica, después de salidas de presión, acciones especializadas y decisiones previas. Mantiene filtros existentes de percepción local, visibilidad, fuera de juego, riesgo, espacio, llegada y perfil; admite preparación de giro solo bajo requisitos 350. Si no hay enlace viable, delega sin cancelar por la consulta ni alterar contadores de diagnóstico anteriores. No prioriza una cadena frente a un pase progresivo seguro que cruza oposición. No incorpora 353–358 ni cambia velocidad, física, formación o botones principales. Selector y URL ?motor=710&v=710; despliegue no verificado.
- Pruebas sobre HTML publicado en repositorio, DOM simulado/adaptador de lectura JS: 204 comprobaciones, 40 secuencias de 12 s, semillas 13017 y 13028, dos sentidos, cinco geometrías. Abiertas originales: 0.670 completa/conserva 4 s 3/4, 0.710 4/4. Perturbadas: 0.670 0/8, 0.710 5/8 completas y 4/8 conservadas (cuatro profundas, una ancha con pérdida). En 8 contracasos por motor no se inicia circuito. 0.710 suma 19 pérdidas totales de ambos equipos frente a 13 en 0.670, incluidas 7 en una secuencia abierta azul; no atribuirlas todas al circuito. 0.710 no es superior de forma general. 49 comprobaciones adicionales de aislamiento (12 secuencias, semilla 13017) ejecutadas sobre código anterior 0.700. No se repitió batería completa de regresiones, CI Node, navegador real ni partidos completos.

**Decisión:** conservar principal 0.562 y botón verde 0.610; referencia de conservación 0.670; 0.710 candidato experimental, 0.700 diagnóstico histórico. No promover. Siguiente 0.711–0.720: explicar pérdidas posteriores a ventana de 4 s, fallo de recepción ancha (3/4), controlar seguridad del segundo pase y continuidad posterior con geometrías nuevas; después continuar coordinación extremo-lateral, área, centros/pases atrás, paredes y finalización según auditoría 0.700. Mantener A1–A7, MP1–MP11 y etapas A–C abiertas; tracking y validación externa pendientes.

---

# Hoja de ruta vigente · auditoría 0.700 / motor principal 0.562

11 de diciembre de 2026. Motor de laboratorio: commit [9ee78d7](https://github.com/aanogom429-del/Fase-manager/commit/9ee78d72d7dfc39210e2ba2141525a104672049f). Consultar [auditoría de estado 0.700](docs/AUDITORIA_ESTADO_0700.md) para mapa de versiones, validación, límites y criterios de consolidación.

0.695/700 introducen apoyo anticipado y perfil corporal del receptor ancho, con diagnóstico de primera/segunda recepción y episodios pendientes. Candidato 0.700 = 0.690 +357+358, no unión de todas las ramas. 1545 comprobaciones, 104 secuencias comparativas, 10 casos locales y regresiones. En tres circuitos completos de doce segundos por preset, 0.670 conserva 4 s en 3/3; 0.690 y 0.700 en 0/3, con pérdidas observadas 3/3. No promover 0.700. En nuevas geometrías falla segundo enlace (4/4 por preset); dos descargas locales sí conservan 4 s y cuatro preparaciones inválidas se cancelan. Servicios 263: 10 rasos y 5 aéreos por motor en comparativa, sin pases atrás. No validación de goles, partido completo, navegador ni tracking real.

**Siguiente bloque 0.701–0.710:** resolver segundo enlace y conservación con comparación de ablación sobre 0.670, no sumar mecanismos sin demostrar utilidad. A1–A7, MP1–MP11, etapas A–C conservan sus criterios abiertos. Revisar despliegue y Simplificar presets antes de promover. Botones principal 0.562 y verde 0.610 intactos; referencia experimental de conservación 0.670 y candidato 0.700 accesibles por URL.

---

# Hoja de ruta vigente · auditoría 0.690 / motor principal 0.562

11 de diciembre de 2026. HTML del laboratorio: blob `10872308076221eb56d9654a6b9b388e4fd02797`, commit [330666f](https://github.com/aanogom429-del/Fase-manager/commit/330666f738258c2d726d10a9b5856f79418595d2). Principal 0.562 y botón verde 0.610 conservados; entradas públicas históricas intactas. Ensayos risk685 = exploit680 +355; risk690 = risk685 +356. No acumulan 340–347. Acceso directo motor=685/690 y selector.

## Bloque 0.681–0.690 · anticipación de presión y conservación

- 0.681–0.685: modo 355 identifica reducción del espacio percibido >=2 en proyección de .5 s y espacio futuro <=8. Ante cierre, prioriza descarga visible de 6–24 unidades, avance <=3, riesgo <=2.5, separación >=3 y espacio del receptor >=6 actual/proyectado, con ventaja futura >=1.5 sobre el poseedor. Permite preparación angular hasta 110 grados (máximo .4 s, espacio suficiente), revalidando receptor visible, seguridad y tiempo en cada paso. No autoriza pases ciegos. Si no hay descarga y conducción válida, reduce objetivo al 45% y reevalúa a .2 s cuando se verifica seguridad del trayecto corto. Si no hay solución, mantiene política previa; no bloquea toda decisión heredada.
- 0.686–0.688: modo 356 favorece conservar destino del mismo apoyo interior hasta .65 s, si sigue superando filtros existentes de movimiento, función, espacio y separación. No fuerza permanencia cuando el apoyo deja de ser viable ni mueve jugadores de equilibrio. Registra pasos de destino conservado, no distancia física ahorrada.
- 0.689–0.690: observador de episodio clasifica pérdida por cambio de equipo, censura por interrupción/estado sin poseedor ni vuelo, y continuidad a 4 s; una secuencia terminada antes de 4 s puede quedar pendiente. Desglosa servicio 263 en centro raso, pase atrás y aéreo, solicita/lanzamientos/contactos/intercepciones/otros receptores y tiro posterior del destinatario como primera acción de golpeo en ventana de 2 s. Identidad del vuelo y marca de contacto único; no mide todos los centros de las políticas alternativas, cabeceos que eluden capture, calidad de remate o goles. No cambia física ni selección de centros.

### Validación y decisión

[tests/lab_risk_autonomous_690.cjs](tests/lab_risk_autonomous_690.cjs), commit 02d5abf: 162 comprobaciones (89+73), 36 secuencias de 8 s, tres presets, ambos sentidos, semillas 13017 y 13028; geometría escogida en 0.670, no independiente. Solo update() tras preparar posiciones.

| Indicador en cuatro casos abiertos | 0.670 | 0.680 | 0.690 |
|---|---:|---:|---:|
| Circuitos completos | 3 | 3 | 3 |
| Avance del receptor >=5 en 2 s | 0 | 3 | 3 |
| Avance máximo medio (3 completos) | 4.84 | 5.48 | 5.60 |
| Continuidad a 2 s | 3 | 3 | 3 |
| Continuidad a 4 s acreditada | 0 | 0 | 0 |
| Pérdidas observadas dentro de episodio | 0 | 3 | 3 |
| Pérdidas totales de ambos equipos | 0 | 4 | 3 |

0.670: tres episodios pendientes al final de ventana de simulación, no acreditar continuidad a 4 s ni pérdida. 0.690: nueve detecciones de cierre, seis conducciones acortadas, dos pasos de apoyo retenido, cero solicitudes de descarga en estas cadenas. Incremento de avance modesto, no mejora demostrada de conservación respecto a 0.680.

[tests/lab_risk_controlled_690.cjs](tests/lab_risk_controlled_690.cjs), commit 2b6bee5: 25 PASS, seis casos espejo con recepción post-cambio sembrada, no circuito completo. Presión de 10 a 7 unidades proyectadas: dos descargas seleccionadas por política completa con preparación real y contactos intencionados mediante update() durante 4 s, continuidad a 2 s, no pérdida registrada; continuidad a 4 s todavía no acreditada en la ventana (episodio pendiente). Rechaza dos apoyos bloqueados y mantiene conducción en dos casos sin cierre. No demuestra cancelación sobrevenida ni generalización.

[tests/lab_risk_geometry_690.cjs](tests/lab_risk_geometry_690.cjs), commit 4d7fa98: 33 PASS, ocho secuencias de 8 s, dos perturbaciones geométricas nuevas, ambos sentidos, semilla 13036, 0.680/0.690. Cuatro inicios por motor, cero circuitos completados y cero pérdidas totales en esta muestra. No generaliza el circuito a las nuevas geometrías.

[tests/lab_risk_690.cjs](tests/lab_risk_690.cjs), commit d55dbf7: 723 comprobaciones (3 x241), 60 secuencias de 8 s, cinco sistemas, ambos sentidos. flank/medio-auto 13032, buildup/bajo-auto 13033, supportEscape/medio-replegar 13034. No factorial independiente. Por motor: 103 pases y 8 pérdidas totales, cuatro contactos con cruce geométrico, 41 continuidad a 2 s, 22 a 4 s del equipo inicial, un inicio de circuito y ninguno completo. Servicios 263 por motor: 10 rasos (10 contactos, 8 tiros posteriores), 2 aéreos (1 contacto, 1 intercepción, 1 tiro posterior), 0 pases atrás. Misma distribución en 0.680/690. No se acredita superioridad en finalización.

Regresiones HTML final: 259 PASS rechaces/blocajes/contrapresión, 71 PASS física y cobertura, 248 PASS portero (20 saques, 7/10 largos con segunda trayectoria). 1521 comprobaciones finales (162+25+33+723+578). JavaScript con DOM simulado/adaptador de lectura, no CI Node, Safari ni despliegue Pages verificado. Pendientes partidos completos, factorial completo, pases atrás específicos y validación externa. Conservar ensayos independientes; no promover 0.690 por avance sin conservación.

## Próximo bloque 0.691–0.700

Priorizar generalización y continuidad de circuitos antes de sumar mecanismos. Auditar fracaso de primera/segunda conexión en perturbaciones, apoyo de seguridad disponible antes de recepción ancha, dirección de perfil ante presión convergente y diferencia entre intención y ejecución. Probar cancelación sobrevenida de descarga, medir episodios completos con ventana suficiente para conservación a 4 s, separar pérdida de censura y pendiente. Contrastar 0.670/680/685/690; ampliar casos de pase atrás, remate real y ocupación del área, coordinación extremo-lateral y equilibrio defensivo. Mantener MP1–MP11 y etapas A–C. No promover hasta evidencia de eficacia colectiva.

---

# Hoja de ruta vigente · auditoría 0.680 / motor principal 0.562

10 de diciembre de 2026. HTML del laboratorio: blob `fc370d243b0d3c73ecdbbe01a53d50b2003f672f`, commit [baf1418](https://github.com/aanogom429-del/Fase-manager/commit/baf14181638518e8dc8e5b53a86854f0b9da4fc9). Principal 0.562 y botón verde 0.610 conservados; entradas públicas históricas intactas. Ensayos exploit675 = route670 +353; exploit680 = exploit675 +354. No acumulan 340–347. Acceso directo motor=675/680 y selector.

## Bloque 0.671–0.680 · aprovechamiento del lado débil

- 0.671–0.673: auditoría de las primeras decisiones tras la recepción ancha. En dos casos 0.670, a ~.23 s el receptor tiene espacio percibido 12; a ~.88 s, 10.8–11 actual y 7.4 proyectado; a ~1.53 s, ~6.2 actual y ~3.3 proyectado. Elige conducir dos veces y después escanear. Los apoyos disponibles presentan perfil desfavorable o trayectoria/espacio insuficientes. El avance máximo en dos segundos es 4.93/4.95 unidades virtuales. No confundir propuesta de conducción con avance físico.
- 0.674–0.675: modo 353, tras circuito completado y antes de 2.4 s, conserva emergencia, recuperación, portero, giro/salida de presión, paredes y construcción previa; fuera del último tercio (distancia a gol >30), elige pase progresivo visible que atraviesa oposición percibida si supera filtros de trayectoria actual/proyectada (riesgo <=2.5, separación >=3, espacio >=6, perfil <=60 grados, llegada viable). Si no, reutiliza pos261Carry con espacio actual/proyectado >=5.5 y reevalúa a .3 s frente a .65 s. Si no hay conducción y se acerca presión (espacio <=6.5), puede elegir apoyo de seguridad visible, no más de 22 unidades, espacio futuro superior en 1.5. No modifica aceleración, velocidad ni tiempos de control. Si no hay opción válida, delega en política existente.
- 0.676–0.678: modo 354, un interior puede recibir destino de apoyo diagonal (5–13 detrás y 10–18 hacia dentro), únicamente si no existe salida de seguridad adecuada y conserva función, cercanía a destino base <=7, desplazamiento <=8, llegada estimada <=1.2 s, separación de compañeros >=7, espacio >=5.5 y trayectoria segura actual/proyectada según percepción del apoyo. No mueve pivotes, centrales, referencias de profundidad ni jugadores con equilibrio/cobertura; no fuerza pase. Es propuesta de movimiento, no recepción acreditada. No demuestra estabilidad del apoyo a largo plazo.
- 0.679–0.680: registra avance máximo físico del receptor tras cambio, muestreo de presión, conducciones que avanzan >=5 en dos segundos y contactos de la acción siguiente. Audita por separado solicitudes, lanzamientos, contactos intencionados/intercepciones/otros receptores de la política existente de servicio al área 263 (centros rasos, pases atrás y aéreos); conserva servicio/tiro/pared y física aérea existentes. No es nuevo motor de centros ni evaluación de remate posterior.

### Validación y decisión

[tests/lab_exploit_autonomous_680.cjs](tests/lab_exploit_autonomous_680.cjs), commit 744915e: 89+73 = 162 comprobaciones, 36 secuencias de ocho segundos, tres presets, ambos sentidos, dos semillas (13017 y 13028), misma geometría sintética escogida en 0.670, con dos contracasos. Solo update() después de configuración inicial. No es muestra independiente.

| Indicador en cuatro casos abiertos | 0.670 | 0.675 | 0.680 |
|---|---:|---:|---:|
| Circuitos completos | 3 | 3 | 3 |
| Avance del receptor >=5 en 2 s | 0 | 3 | 3 |
| Avance máximo medio (solo 3 completados) | 4.84 | 5.48 | 5.48 |
| Continuidad a 2 s | 3 | 3 | 3 |
| Continuidad a 4 s | 0 | 0 | 0 |
| Contacto de pase posterior | 0 | 0 | 0 |
| Pérdidas de ambos equipos en 4 secuencias | 0 | 4 | 4 |

0.675/680: 13 elecciones de conducción en tres episodios completados, cero pases de progresión/seguridad acreditados; 0.680 cuatro pasos con destino de apoyo modificado (3+1), sin efecto adicional demostrado respecto a 0.675. No atribuir todas las pérdidas a una decisión individual: son totales de secuencia. El avance adicional no justifica promoción: persiste riesgo de posesión. En los contracasos de semilla de desarrollo se verificó ausencia de inicio; pruebas contables y finitud también en segunda semilla.

[tests/lab_exploit_680.cjs](tests/lab_exploit_680.cjs), commit f2f99ca: 483 comprobaciones (3 x161), 60 secuencias de ocho segundos, cinco sistemas y ambos sentidos. 0.670 vs 0.680: buildup/medio-recuperar semilla 13029; supportEscape/alto-replegar 13030; flank/bajo-recuperar 13031. No factorial independiente. Sin inicios de cadena del equipo inicial en ninguna muestra.

| Indicador | 0.670 | 0.680 |
|---|---:|---:|
| Pases (ambos equipos) | 109 | 109 |
| Pérdidas (ambos equipos) | 11 | 11 |
| Contactos con cruce geométrico (equipo inicial) | 4 | 4 |
| Continuidad a 2 s (equipo inicial) | 32 | 32 |
| Continuidad a 4 s (equipo inicial) | 17 | 17 |
| Servicios al área 263: solicitudes/lanzamientos/contactos | 11/11/11 | 11/11/11 |

Diez servicios por preset en flank, uno en supportEscape. No distinguir aún por tipo de servicio ni acreditar remate/gol. Regresiones: 259 PASS rechaces/blocajes/contrapresión, 71 PASS física y cobertura, 248 PASS portero (20 saques, 7/10 largos con segunda trayectoria). 1223 comprobaciones finales (162+483+578); no escenarios independientes. JavaScript con DOM simulado/adaptador de lectura, no CI Node, Safari ni despliegue Pages verificado. Pendientes geometrías independientes, factorial completo, partidos completos, centros/remates discriminados y validación externa. Conservar 0.670 como comparación de conservación y 0.675/680 experimentales.

## Próximo bloque 0.681–0.690

Priorizar el equilibrio entre progresión y conservación tras cambio de orientación: salida de seguridad realmente visible y ejecutable antes de cierre rival, perfil del poseedor hacia apoyo, elección anticipada de pase frente a conducción cuando la presión converge, continuidad de un único apoyo sin reajustes repetidos. Comparar 0.670/675/680 frente a una política de riesgo adaptativo; exigir avance físico y conservación a 4 s, medir pérdidas atribuibles a episodios y no solo totales. Extender pruebas a geometrías no elegidas durante desarrollo. Desglosar centro raso, pase atrás, centro aéreo, remate real y ocupación del área, manteniendo referencias y equilibrio. Mantener MP1–MP11 y etapas A–C. No promover por aumento de avance que compromete conservación.

---

# Hoja de ruta vigente · auditoría 0.670 / motor principal 0.562

10 de diciembre de 2026. HTML del laboratorio: blob `da9213f771ab68b2590c90fd13df12bf98c9af56`, commit [5d583a9](https://github.com/aanogom429-del/Fase-manager/commit/5d583a9ded1344c1cdb45ab270a99c9726b26845). Principal 0.562 y botón verde 0.610 conservados; entradas públicas históricas intactas. Ensayos route665 = profile660 +351; route670 = route665 +352. No acumulan 340–347. Acceso directo motor=665/670 y selector.

## Bloque 0.661–0.670 · primer apoyo, permanencia del receptor ancho y circuito autónomo

- 0.661–0.665: modo 351 compara los primeros apoyos que ya superan los filtros de pase de 348 según su conexión geométrica con un jugador ancho del lado opuesto, observado actualmente por el poseedor. Evalúa longitud 8–32, desplazamiento transversal >=8, profundidad -16 a +12, ángulo entre entrada y salida <=150 grados, riesgo <=3, separación >=3 y espacio >=6 actuales/proyectados. Prioriza geometría viable; si no la encuentra conserva la elección anterior. No usa percepción del futuro receptor ni impone segundo pase; tras recepción, se vuelve a evaluar. Cuenta candidaturas y solicitudes reales de ruta, no confunde consultas del selector con inicios.
- 0.666–0.670: modo 352 conserva temporalmente la posición ancha observada al iniciar la ruta, solo mientras sigue cerca (<=4), permanece en sector opuesto, está en posición reglamentaria, percibe al enlace, mantiene distancia 12–32, espacio actual/proyectado >=5.5 y separación de destinos >=7. No sustituye órdenes de cobertura/equilibrio ni portero, no teletransporta, no acerca el jugador al balón; conserva un destino, sujeto a física normal. Libera al concluir cadena o invalidar condiciones.
- Observador de continuidad: registra primer lanzamiento y contacto intencionado posterior, además de avance longitudinal >=5 mientras mantiene el balón dentro de dos segundos. Distingue disponibilidad de acción de realización efectiva. Mantiene el límite de tres pases y cinco segundos.

### Validación y decisión

[tests/lab_route_autonomous_670.cjs](tests/lab_route_autonomous_670.cjs), commit 2e464ec: 87+73 = 160 comprobaciones, 36 secuencias de ocho segundos, tres presets, ambos sentidos, dos semillas (13017 y 13028), situación abierta y dos contracasos. Geometría sintética escogida durante desarrollo mediante búsqueda de configuraciones; la segunda semilla no constituye escenario independiente. Tras inicializar posiciones, se ejecuta exclusivamente update() a 1/120 s: no se llama al selector directamente, no se fuerza pase ni contacto, no se siembra estado de cadena, no se manipula reloj.

| Resultado en cuatro casos abiertos | 0.660 | 0.665 | 0.670 |
|---|---:|---:|---:|
| Inicios | 4 | 4 | 4 |
| Contactos de enlaces | 4 | 4 | 7 |
| Circuitos completos | 0 | 0 | 3 |
| Continuidad a 2 s tras completar | 0 | 0 | 3 |
| Continuidad a 4 s tras completar | 0 | 0 | 0 |

Semilla 13017: dos cambios completos, avance longitudinal de -0.402/-0.349 unidades virtuales (circulación transversal, no progresión), seis pasos de conservación del destino por caso y ninguna pérdida en las secuencias abiertas de 0.670. Semilla 13028: uno de dos completo. En las 24 secuencias de contracasos (todos los presets, ambas semillas) cero inicios de cadena. Ninguna de las cadenas completas acredita avance posterior >=5 en conducción ni recepción de un nuevo pase dirigido dentro de la ventana observada. No generalizar a otros sistemas ni confundir circuitos completos con control consolidado.

[tests/lab_route_670.cjs](tests/lab_route_670.cjs), commit 42b167a: 483 comprobaciones (3 x161), 60 secuencias de doce segundos, cinco sistemas y ambos sentidos. 0.660 vs 0.670: buildup/alto-recuperar semilla 13025; supportEscape/bajo-replegar 13026; flank/alto-recuperar 13027. No factorial independiente de escena, altura y actitud. No hay inicios de cadena del equipo inicial en ninguna de las comparaciones.

| Indicador | 0.660 | 0.670 |
|---|---:|---:|
| Pases (ambos equipos) | 148 | 149 |
| Pérdidas (ambos equipos) | 50 | 49 |
| Contactos con cruce geométrico (equipo inicial) | 5 | 5 |
| Continuidad a 2 s (equipo inicial) | 46 | 46 |
| Continuidad a 4 s (equipo inicial) | 26 | 26 |

No atribuir diferencias de pases/pérdidas al mecanismo sin evidencia causal. Regresiones: 259 PASS rechaces/blocajes/contrapresión, 71 PASS física y cobertura, 248 PASS portero (20 saques, 7/10 largos con segunda trayectoria). 1221 comprobaciones finales (160+483+578); no escenarios independientes. JavaScript con DOM simulado/adaptador de lectura, no CI Node, Safari ni despliegue Pages verificado. Dos exploraciones amplias agotaron tiempo de ejecución; no se contabilizan. Casos de centro específico, factorial completo, partidos completos y validación externa pendientes. Mantener experimental: primera evidencia de circuito completo autónomo desde geometría preparada, todavía no generalizable.

## Próximo bloque 0.671–0.680

Priorizar generalización fuera de la geometría elegida, ampliar casos positivos/no positivos, cruzar altura y actitud, revisar inhibición por prioridades (conducción, salida de presión y perfil). Comparar 0.660/665/670 y conservar anchura sin congelar funciones. Medir acciones reales tras cambio, crear casos de progresión por banda y centros/remates, verificar conservación a 4 s y efecto sobre organización ofensiva y equilibrio defensivo. Mantener MP1–MP11 y etapas A–C. No promover por tres circuitos seleccionados.

---

# Hoja de ruta vigente · auditoría 0.660 / motor principal 0.562

9 de diciembre de 2026. HTML del laboratorio: blob `f8867019542ece487948933a01e837be2e4c48b7`, commit [96c4a2a](https://github.com/aanogom429-del/Fase-manager/commit/96c4a2a874cad75afa0802bfa2fa04becab3a025). Principal 0.562 y botón verde 0.610 conservados; entradas públicas históricas intactas. Ensayos profile656 = recycle650 +349; profile660 = profile656 +350. No acumulan 340–347. Acceso directo motor=656/660 y selector.

## Bloque 0.651–0.660 · perfil corporal y segunda conexión

- 0.651–0.653: diagnóstico de segundo enlace según geometría, memoria, visibilidad, fuera de juego, perfil, riesgo, espacio y llegada. Caso controlado 0.650 en ambos sentidos: tras primer contacto, el jugador ancho conocido actualmente tiene error de perfil ~98–99 grados y separación proyectada <1 unidad; otro receptor ancho permanece en memoria ~0.43–0.45 s. No atribuir el fallo únicamente al perfil. Contadores por primera causa, no posiciones invisibles omniscientes.
- 0.654–0.656: modo 349 orienta al interior/central destinatario de la cadena activa durante el vuelo y el control raso, basándose en balón, rival percibido y compañero observado recientemente (memoria <=.65 s solo orienta, nunca autoriza pase). Selecciona compromiso angular que mantiene entrada dentro de 90 grados, salida dentro de 60 grados, giro <=90 grados y espacio/riesgo actuales/proyectados suficientes. Conserva duración de control, velocidad de giro y prioridad de portero/emergencia. Sin escaneo adicional ni teletransporte.
- 0.657–0.660: modo 350 permite preparar un pase de continuidad a compañero actualmente visible si error de perfil >60 y <=100 grados, giro hasta cono de golpeo estimado <=.25 s, espacio del poseedor y receptor >=6, riesgo <=2.5 y separación >=3.5 actuales/proyectados. Usa preparación física existente, máximo .35 s y plazo de cadena. Revalida identidad, tiempo, visibilidad, seguridad, llegada y desplazamiento del objetivo en cada paso; cancela preparación obsoleta. No modifica prioridades de salida de presión, recuperación, portero ni conducción antes de selección. Observa disponibilidad de progresión/conducción en la primera decisión tras completar, no garantiza que se elija o ejecute. Mantiene límite de tres pases y cinco segundos.

### Evidencia

[tests/lab_profile_660.cjs](tests/lab_profile_660.cjs), commit 6a635c1: 483 comprobaciones (3 x161), 60 secuencias de 8 s, cinco sistemas y ambos sentidos; 0.650 vs 0.660. Semillas 13021 buildup/alto-recuperar, 13022 supportEscape/medio-auto, 13023 flank/bajo-replegar. No factorial independiente de escena, altura y actitud. Ambos motores: 106 pases y 19 pérdidas (ambos equipos), 7 contactos con cruce geométrico, 30 continuidad a 2 s y 16 a 4 s (equipo inicial). Un inicio de cadena en equipo inicial, cero contactos, cero cadenas completas por motor; ninguna mejora demostrada en juego libre.

[tests/lab_profile_controlled_660.cjs](tests/lab_profile_controlled_660.cjs), commit 35a8420: 25 PASS, seis casos espejo. Dos primeros enlaces autónomos y contactos reales, 203 muestras de orientación durante vuelo (105+98) y dos propuestas al control; las dos segundas conexiones siguen sin completarse (una primera causa perfil y una memoria por sentido). Rechaza enlace bloqueado y ausencia de concentración. No confundir muestras de orientación con giros completados.

[tests/lab_turn_660.cjs](tests/lab_turn_660.cjs), commit 9e3c9ae: 45 PASS, seis casos espejo con estado de cadena sembrado tras primer contacto (primer pase simulado en contadores, no ejecutado). En dos casos abiertos se solicita segundo enlace con selector real, preparación angular integrada mediante pasos manuales a 1/120 s sin avanzar reloj en esa fase; luego dinámica libre 6 s. Dos lanzamientos y contactos reales del receptor ancho, avance 7.531/7.650 unidades virtuales, continuidad 2 s en ambos, cero a 4 s, alternativa de conducción disponible en siguiente decisión (no acredita conducción ejecutada). Dos cancelaciones por bloqueo y dos por vencimiento; vencimiento inyectado. No prueba cadena completa autónoma ni tiempo de giro bajo reloj real. No promover.

Regresiones HTML final: 259 PASS rechaces/blocajes/contrapresión, 71 PASS física y cobertura, 248 PASS portero (20 saques, 7/10 largos con segunda trayectoria). 1131 comprobaciones finales (483+25+45+578), incluyen comprobaciones temporales, no escenarios independientes. JavaScript con DOM simulado/adaptador de lectura, no CI Node, Safari ni despliegue Pages verificado. Pendientes partidos completos, centros específicos, escenarios cruzados y validación externa.

## Próximo bloque 0.661–0.670

Priorizar cadena completa autónoma, desde detección de concentración hasta recepción ancha, sin sembrar estado ni manipular reloj. Auditar perfil real al final del control, evolución del corredor proyectado durante primer pase, efecto de destinos del jugador ancho y prioridades que inhiben segunda conexión. Contrastar 0.650/656/660 con escenarios positivos y negativos, cruce de altura/actitud y duración superior. Si no aparece mejora, revisar selección inicial del apoyo en lugar de relajar indiscriminadamente filtros. Preservar amplitud/profundidad, medir conducción y pase realmente ejecutados después de liberar lado débil. Añadir casos de centro específicos y conservar MP1–MP11 y etapas A–C. No promover hasta evidencia de mejora real.

---

# Hoja de ruta vigente · auditoría 0.650 / motor principal 0.562

9 de diciembre de 2026. HTML del laboratorio: blob `115ad5f35692193487414b573434707d873f0cbf`, commit [db9ba27](https://github.com/aanogom429-del/Fase-manager/commit/db9ba27bac392432c960a6f0c672bcbd2f89f196). Principal 0.562 y botón verde 0.610 conservados; entradas públicas históricas intactas. Ensayo independiente recycle650 = 0.599 +348, no acumula 340–347. Acceso directo motor=650 y selector; título del laboratorio no identifica el motor activo.

## Bloque 0.641–0.650 · circulación indirecta y lado débil

- 0.641–0.643: descompone diagnóstico geométrico de 344 en zona, distancia al futuro receptor, reajuste máximo y separación respecto al destino base. Repetición de salida, cinco sistemas, ambos sentidos, 8 s, semilla 13008: 71 PASS, 1044 opciones, 896 rechazos geométricos (613 por distancia 11–26, 283 por separación respecto al destino base >5; cero como primera causa por zona/reajuste). Conserva los filtros. Descompone rechazo del envío directo 347 en perfil, riesgo/separación, espacio y llegada. No atribuir a las causas que no se alcanzan por orden de filtros.
- 0.644–0.647: modo 348 detecta lado fuerte cargado por oposición percibida y ausencia de cambio directo seguro; elige apoyo central/de seguridad visible y actualmente habilitado, con desplazamiento transversal >=7 hacia lado opuesto, longitud 6–32 y ganancia longitudinal inicial <=3, retroceso máximo 16. Riesgo actual/proyectado <=3, separación >=2.5, espacio >=5.5, perfil <=60°, reacción/llegada según jlVisiblePass. No inventa ruta futura ni mueve a los receptores. Prioridad de emergencia, recuperación, portero, giro/salida de presión 291/320 y conducción 261 preservada; rechaza si hay progresión corta claramente segura que cruza oposición.
- 0.648–0.650: memoria temporal del sentido de circulación, hasta 5 s y 3 pases; cada poseedor vuelve a evaluar su propia percepción y alternativas. No vuelve a jugadores ya visitados dentro de cadena; sin forzar espera ni pasar a un receptor oculto. Cancela si pierde contexto, posesión, enlace o prioridad táctica. Cuenta inicio, solicitudes, lanzamientos y contactos válidos mediante identidad de vuelo (incluida fuente de rodadura), intercepción, otra recepción y cancelación. Solo acredita completar si destinatario ancho alcanza sector opuesto >=18 del eje y ganancia transversal >=30 respecto al origen; registra ganancia longitudinal y continuidad a 2/4 s, censurando pérdida/reanudación/balón suelto. No es prueba de control consolidado ni de atracción causal.

### Validación y decisión

[tests/lab_recycle_650.cjs](tests/lab_recycle_650.cjs), commit ef59004: tres ejecuciones de 161 PASS, 60 secuencias de 8 s (5 sistemas, ambos equipos, 0.599/0.650; salida/alto-recuperar semilla 13018, supportEscape/medio-auto 13019, flank/bajo-replegar 13020). No es factorial independiente de escena, semilla, altura y actitud. No incluye caso específico de centro/remate.

| Indicador | 0.599 | 0.650 |
|---|---:|---:|
| Pases (ambos equipos) | 101 | 100 |
| Pérdidas (ambos equipos) | 19 | 19 |
| Contactos con cruce geométrico (equipo inicial) | 9 | 9 |
| Continuidad a 2 s (equipo inicial) | 37 | 37 |
| Continuidad a 4 s (equipo inicial) | 22 | 22 |

348: equipo inicial 43 lecturas de decisión, 5 de concentración sin envío directo seguro, cero inicios de cadena en las muestras comparativas. No explicar diferencia de un pase global por causalidad demostrada. Diagnóstico 347 en muestras del equipo inicial: 68 rechazos de perfil y 36 de riesgo/separación como primera causa, cero de espacio/llegada; no confundir con número de jugadas independientes.

[tests/lab_recycle_controlled_650.cjs](tests/lab_recycle_controlled_650.cjs), commit 2d3fef3: 21 PASS, 6 casos espejo. En dos casos abiertos, desde configuración controlada con percepción real del motor, el selector identifica interior y la política completa ejecuta autónomamente primer pase con contacto válido del destinatario; en ambos se cancela después por no hallar siguiente enlace. Rechaza enlace bloqueado y ausencia de concentración. No se completa el cambio de orientación indirecto; no promover ni afirmar mejora táctica.

Regresiones HTML final, 0.650: 259 PASS rechaces/blocajes/contrapresión, 71 PASS física y cobertura (rodadura 10.453, sin duplicidades ni déficits de cobertura no justificados en la muestra), 248 PASS portero (20 saques, 7/10 largos con segunda trayectoria). 1153 comprobaciones finales (483 comparativas +21 controladas +71 diagnóstico +578 regresiones), más 17 iniciales de smoke. JavaScript con DOM simulado/adaptador de lectura, no CI Node, Safari ni despliegue Pages verificado; no partidos completos ni datos externos. Cifras de comprobaciones incluyen muestras temporales, no escenarios independientes. No se ha completado validación de centros específicos ni de utilidad de la segunda acción.

## Próximo bloque 0.651–0.660

Instrumentar la segunda conexión del circuito 348 y separar ausencia de perfil, receptor invisible, distancia, trayectoria, espacio, llegada y prioridades superiores. Contrastar posición/perfil del receptor interior tras control, preservar amplitud del jugador lejano y mejorar continuidad con las políticas de perfil/recepción existentes, sin añadir escaneos o esperas indiscriminados. Buscar cambio completo autónomo en casos espejo positivos y contrarios, medir conservación y progresión posterior. Contrastar cinco sistemas, altura/actitud de presión con escenarios cruzados y centros específicos; no promover por una primera recepción. Mantener MP1–MP11 y etapas A–C.

---

# Hoja de ruta vigente · auditoría 0.640 / motor principal 0.562

8 de diciembre de 2026. HTML del laboratorio: blob `16127a1b5af4bf8fe19d0218a5dfd1b5de7d90d8`, commit [e0c2a5d](https://github.com/aanogom429-del/Fase-manager/commit/e0c2a5dc79601efa978104c6a48d0211ce6758de). Principal 0.562 y botón verde 0.610 conservados; entradas públicas históricas intactas. Dos ensayos independientes sobre 0.599 (no acumulan 340–345): stationary635 = 0.599 +346; switch640 = 0.599 +347. Acceso directo motor=635/640 y selector. El título del laboratorio identifica 0.640, no significa que el principal use ese motor.

## Bloque 0.631–0.640 · permanencia y lado débil

- 0.631–0.632: separa las primeras causas de rechazo de 344 (geometría, percepción, función, fuera de juego, línea/espacio, separación, llegada), sin cambiar sus filtros ni asignaciones. Repetición de salida, cinco sistemas, ambos sentidos, 8 s, semilla 13008: 71 PASS, 1044 opciones del equipo inicial, 1043 rechazadas (896 geometría, 122 función, 25 línea/espacio). Geometría es un filtro compuesto de zona, distancia y desplazamiento desde posición/destino; no identifica todavía cuál de ellos domina. No inferir necesidad de aumentar el rango general.
- 0.633–0.635: 346 considera la posición física actual de un interior ya asignado a apoyo de seguridad/progresión, antes de conservar ancla antigua o buscar alternativas. Exige validez de rol/distancia/separación, visibilidad del balón desde el apoyo, riesgo actual/proyectado <=3, espacio >=5, riesgo no superior al del destino base válido en más de .25, y evita compañeros conocidos próximos; para progresión exige agrupación percibida superable. Conserva equilibrio, órdenes, amplitud, profundidad, portero y emergencia. No teletransporta ni frena instantáneamente; fija destino, la física anterior decide movimiento. Revalidación por paso.
- 0.636–0.640: 347 identifica acumulación rival observada actualmente (>=3 en lado fuerte a <=20, al menos dos más que en sector opuesto cercano) y receptor abierto visible en lado débil (diferencia transversal >=30, distancia 30–48, avance -10 a +18). Exige perfil <=60°, riesgo <=2.5, separación de línea >=3 y espacio >=6 ahora y proyectado, llegada/reacción y fuera de juego percibido. No selecciona si existe pase progresivo corto claramente útil; las prioridades anteriores de escape, salida de portería, recuperación y conducción permanecen. No ordena atraer al rival ni fuerza su movimiento. Observador común registra concentración, opciones abiertas, cambios de orientación dirigidos, contactos, pérdidas/censura y continuidad a 2 s; no modifica decisiones ni azar.

### Evidencia

[tests/lab_spatial_640.cjs](tests/lab_spatial_640.cjs), commit 20c1fd6: 3 ejecuciones de 211 PASS, 90 secuencias de 8 s (5 sistemas, 2 equipos, 3 presets, 3 contextos emparejados). Salida/alto-recuperar semilla 13012; supportEscape/medio-auto 13013; flank/bajo-replegar 13014. No factorial independiente de escena, semilla, altura y actitud. No incluye caso específico de centro/remate.

| Indicador | 0.599 | 0.635 | 0.640 |
|---|---:|---:|---:|
| Pases (ambos equipos) | 111 | 112 | 111 |
| Pérdidas (ambos equipos) | 27 | 27 | 27 |
| Muestras físicas (equipo inicial) | 435 | 436 | 435 |
| Proximidad al balón (equipo inicial) | 307 | 305 | 307 |
| Parejas físicas próximas (equipo inicial) | 275 | 276 | 275 |
| Contactos con cruce geométrico (equipo inicial) | 5 | 5 | 5 |
| Continuidad a 2 s (equipo inicial) | 34 | 34 | 34 |
| Cambios amplios dirigidos (equipo inicial) | 3 | 3 | 3 |
| Contactos del receptor ancho (equipo inicial) | 2 | 2 | 2 |

346: 336 muestras de permanencia, 74 modificaciones del destino base >.1, suma de diferencias 187.73 unidades (no distancia real ahorrada). Un pase adicional, sin mejora clara de progresión/conservación. 347: 248 muestras laterales, 60 de concentración percibida, 95 con receptor visible, cero con concentración y receptor seguro simultáneamente; cero decisiones autónomas adicionales. No promover ninguna variante.

[tests/lab_switch_controlled_640.cjs](tests/lab_switch_controlled_640.cjs), commit 0a02c76: 31 PASS, 8 casos espejo, motor real con posiciones iniciales controladas. Selector 347 reconoce el receptor abierto y el pase solicitado explícitamente mediante kickTo llega a contacto en ambos sentidos; rechaza trayectoria bloqueada, receptor no visible y falta de concentración. En el caso abierto, la política completa no eligió el cambio autónomamente, por lo que las dos recepciones son evidencia de ejecución dirigida, no superioridad de selección. No acredita control consolidado ni ventaja posterior. Mantener ambos ensayos.

Regresiones sobre HTML final, separadamente para 0.635 y 0.640: 259 PASS por motor en rechaces/blocajes/contrapresión, 71 PASS por motor en física y cobertura (rodadura 10.453, cero duplicidades y déficits de cobertura no justificados en la muestra), 248 PASS por motor en portero (20 saques por motor, 7/10 largos con segunda trayectoria). 1891 comprobaciones finales (633+71 diagnóstico+31 controladas+1156 regresiones), más 25 iniciales de smoke. Incluyen comprobaciones temporales, no escenarios independientes; JavaScript con DOM simulado/adaptador de lectura, no CI Node, Safari, despliegue Pages verificado, partidos completos ni datos externos.

## Próximo bloque 0.641–0.650

Diagnosticar por separado la geometría 344 (distancia balón, distancia a destino base, zona, reajuste) y la salida lateral 347 (visibilidad, perfil, riesgo, espacio, llegada, prioridades). Evaluar circuito de cambio de orientación mediante apoyo interior/seguridad cuando el envío directo no es viable, sin forzar pase ni espera. Aprovechar la lógica 291/320 existente y conservar amplitud del receptor lejano. Medir contactos sucesivos, continuidad a 2/4 s, ganancia espacial y calidad de siguiente decisión; prueba positiva autónoma y contracasos. Comparar ambos sentidos, cinco sistemas, escenarios de presión cruzados y centros específicos. Mantener MP1–MP11 y etapas A–C. No promover por una recepción dirigida ni acumular ensayos sin contraste.

---

# Hoja de ruta vigente · auditoría 0.630 / motor principal 0.562

8 de diciembre de 2026. HTML del laboratorio: blob `2bec6fa9237f5710472f580fab52b2a01f821742`, commit [e6bdd60](https://github.com/aanogom429-del/Fase-manager/commit/e6bdd60731d8225dc253600673aa2a5b291c3454). Principal 0.562 y botón verde 0.610 conservados. 0.625 = 0.620 +344; 0.630 = 0.625 +345. Accesos directos motor=625/630 y selector; no suman 340/341. 0.599 referencia posicional. Entradas públicas históricas no modificadas.

## Bloque 0.621–0.630 · anticipación de un apoyo durante el pase

- 0.621–0.622: reproducida la invalidación a .125 s (3-5-2 azul, buildup, semilla 13007). Causa específica: rejectRole, el destino deja de superar una agrupación percibida; no es una deficiencia demostrada de velocidad. Añadidos contadores de causa de invalidación (rol, geometría, visibilidad, línea, separación, llegada, elegibilidad, cambio de salidas, contexto) sin cambiar filtros anteriores.
- 0.623–0.625: modo 344 prepara un único interior elegible durante pase raso dirigido <=28, fuera de plan de portero, emergencia, finalización, orden explícita o equilibrio. Debe ver balón y receptor, estimar desde su propia percepción de rivales y compañeros actuales que falta una de las salidas seguridad/progresión y conservar distancia 11–26, separación de destinos >=7, compañeros conocidos >=6, riesgo <=3, espacio >=5. Candidato en posición propia o reajuste local dx ±2/0, dy ±3/0; llegada estimada <=1 s con radio 1.5. No fuerza espera del poseedor ni cambia golpeo, reglas o física. La intención del pase (destino) y línea táctica global se comparten: no es percepción individual completa ni inferencia del receptor a partir únicamente de trayectoria.
- 0.626–0.630: revalidación de visibilidad, seguridad, elegibilidad y contexto durante vuelo; como máximo un plan por pase; modo 345 conserva apoyo hasta .65 s tras recibir el destinatario, dentro del límite total 1.5 s y mientras sea útil; prioridad del plan 342 tras recepción. Interrupción si cambia destinatario/posesión o deja de ser viable. Registro de planes, llegadas, recepción, duración en muestras y causas de rechazo. Commits 147387a y e6bdd60.

### Validación y decisión

25 PASS intermedias (6 secuencias de 8 s, 3-5-2, ambos sentidos, salida, 0.620/625/630, semilla 13007): ningún plan 344 en equipo inicial, 0.620 conserva invalidRole=1 en caso reproducido. 56 PASS aisladas con dependencias simuladas, 16 casos espejo (posición útil, solo vuelo, intercepción, ambos apoyos, orden, fuera de visión, línea cerrada, pase aéreo); verifica selección/continuidad/cancelación y preservación de destinos ajenos, no realismo de percepción ni llegada cinemática real.

[tests/lab_anticipation_630.cjs](tests/lab_anticipation_630.cjs) commit 64e6aeb. Tres ejecuciones de 121 PASS cada una: 20 secuencias de 8 s por escena, cinco sistemas y ambos sentidos, 0.620 vs 0.630. Semillas 13008 buildup, 13009 progression, 13010 flank. 60 secuencias, 363 comprobaciones. Escena y semilla emparejadas, no factorial completo.

| Indicador | 0.620 | 0.630 |
|---|---:|---:|
| Pases totales (ambos equipos) | 107 | 107 |
| Pérdidas (ambos equipos) | 25 | 25 |
| Contactos con cruce geométrico (equipo inicial) | 10 | 10 |
| Continuidad a 2 s (equipo inicial) | 27 | 27 |
| Continuidad a 4 s (equipo inicial) | 10 | 10 |

En equipo inicial, 344 registra 59 vuelos, 317 lecturas, 30 descartes de visibilidad, 282 de ausencia de complemento y 2781 opciones de posición (2780 rechazadas). Una asignación en 3-5-2 azul salida, dos muestras de mantenimiento en vuelo, invalidada antes de llegar/recepción; cero llegadas y cero mantenimiento tras recibir. El caso positivo aislado no se reproduce de forma satisfactoria en juego libre. No declarar mejora táctica; se mantienen 0.625/630 como ensayos, no se promueve ni sustituye botón verde.

Regresiones HTML final con continuity630: lab_coach_rebounds_599 adaptado 259 PASS, lab_coach_hotfix_599 adaptado 71 PASS (rodadura 10.453, cero duplicidades y déficits de cobertura no justificados en la muestra), lab_keeper_520 adaptado 248 PASS (20 saques, 7/10 largos con segunda trayectoria). 941 comprobaciones de motor final (363+259+71+248), más 56 aisladas y 25 intermedias. Incluyen comprobaciones temporales, no escenarios independientes. JavaScript en DOM mínimo, no CI Node, ni Safari, ni verificación del despliegue Pages, ni partidos completos ni datos externos. No se han completado pruebas factoriales de altura/actitud de presión ni centros específicamente.

## Próximo bloque 0.631–0.640

Instrumentar cada filtro de 344 (rol, geometría, llegada, percepción, línea y separación) y comparar con escenarios reales del motor donde exista un apoyo estacionario útil. Priorizar conservar posición útil frente a reasignar, con prueba positiva dinámica y contracasos. Separar observador de política. Evaluar atracción y cambio de orientación a jugador ancho del lado débil, sin desplazarlo hacia balón ni forzar pase. Contrastar presión alta/media/baja, centros, cinco sistemas, ambos sentidos y duraciones superiores; conservar MP1–MP11 y etapas A–C. No acumular 340/341 ni promover automáticamente.

---

# Hoja de ruta vigente · auditoría 0.620 / motor principal 0.562

8 de diciembre de 2026. HTML del laboratorio: blob `fcdae07dcce0c485cc586eaf95ebd8e257fceeec`, commit [a96ed9d](https://github.com/aanogom429-del/Fase-manager/commit/a96ed9d9db7ab010189d3b73c99e3693721c02b5). La sección 0.610 inferior queda como auditoría histórica. Principal 0.562 intacto; botón verde conserva 0.610, acceso directo por motor=614 y motor=620 y selector experimental. 0.599 referencia posicional; 0.608 (340) y 0.610 (341) independientes. 0.614 es 0.599 +342; 0.620 añade 343 a 0.614, no suma 340/341. No se modifican index.html, lab/index.html ni tracking/index.html. Pages/Safari sin verificación de despliegue.

## Bloque 0.611–0.620 · apoyo complementario y auditoría física

- 0.611–0.614: si existe exactamente uno de los dos tipos de salida útil (seguridad/progresión), busca solo el complemento entre interiores observados ahora. No mueve al apoyo existente ni a delanteros, jugadores abiertos, equilibrio, cobertura u órdenes explícitas. Distancia 11–27, separación de otros destinos >=7, llegada estimada <=1.2 s, visibilidad, riesgo actual/proyectado <=3, espacio >=5; progresión requiere cruce geométrico de agrupación percibida. Plan de hasta 1.5 s, revalidado; no fuerza espera del poseedor. 63a6dba y a38bfb3. Clasifica motivos de descarte, duración, llegada, cambios de poseedor e invalidación. No exige dos apoyos simultáneos.
- 0.615–0.620: añade búsqueda local desde posición actual (dx ±3/0, dy ±6/±3/0) y permite considerar un central retrasado solo para seguridad, si es elegible, con desplazamiento <=4 desde posición y destino base; conserva restricciones de equilibrio/órdenes. Sin reducir umbrales de seguridad. Observador común añade amplitud física del lado débil (poseedor a >=12 del eje; jugador ancho en carril opuesto extremo), profundidad máxima real del delantero, continuidad de equipo a 2/4 s tras contacto del destinatario (incluye balón en vuelo del equipo, censura balón suelto/reanudación; no equivale a control individual). No acredita aprendizaje ni validez empírica.

### Resultados y límites

0.614 intermedio: 17 PASS (4 secuencias de 3 s, 3-5-2, ambos sentidos, salida, 0.599/614, semilla 13005); 41 PASS (10 secuencias de 3 s, cinco sistemas, ambos sentidos, progression, semilla 13006); 40 PASS en 12 casos aislados con dependencias simuladas (ambos sentidos: un apoyo, dos, orden, emergencia, ninguno, modo inactivo; llegada/cambio de poseedor en caso positivo); 33 PASS en 8 secuencias de 4 s (3-5-2, buildup/progression/flank/circulation, semilla 13007). Cero planes de juego libre en esas muestras. Diagnóstico de salida/circulación: en equipo inicial, 260 opciones probadas, 114 descartes de función y 102 de línea/espacio (resto geometría, separación, llegada); progression: dos lecturas de seguridad sin candidato elegible. No es diagnóstico de todos los partidos.

HTML final: [tests/lab_complement_620.cjs](tests/lab_complement_620.cjs) ejecutado, 41 PASS, 8 secuencias emparejadas de 6 s (3-5-2, ambos sentidos, buildup/progression, semilla 13007; 4 por preset). En cada motor: un plan, 14 lecturas de conservación, cero llegadas, plan invalidado a .125 s; 11 pases y 3 pérdidas totales en cuatro secuencias, 4 contactos de destinatario, 3 continuidades a 2 s, cero a 4 s, 2 contactos con cruce geométrico; 26/26 muestras de lado débil abierto (solo equipo inicial), mismos resultados agregados. El plan positivo de 0.614 aparece al extender duración a 6 s. 0.620 amplía opciones, no mejora resultados en esta muestra. No se acredita que el central llegue a actuar en juego libre. Se conserva 0.614, sin promover 0.620.

Regresiones sobre HTML final con preset local620: lab_coach_rebounds_599 adaptado 259 PASS (dos despejes tras remate interceptado con contrapresión, dos blocajes seguros, dos disputas sueltas); lab_coach_hotfix_599 adaptado 71 PASS (rodadura 10.453, salidas de fondo, cero duplicidades y déficits de cobertura no justificados en la muestra); lab_keeper_520 adaptado 248 PASS (20 saques, 7/10 largos con segunda trayectoria). Total final reproducido 619 comprobaciones (41+259+71+248; incluye comprobaciones temporales), más 131 comprobaciones intermedias y una primera ejecución final de 33 comprobaciones solapadas no sumadas. Ejecución JavaScript con DOM simulado y adaptador de lectura de archivos; no CI de Node, Safari ni prueba de partido completo. No se han completado contrastes factoriales de 341, centros ni validación externa. Conservar 0.610 como opción directa y 0.599 como referencia.

## Próximo bloque 0.621–0.630

Diagnosticar invalidación del plan a .125 s y falta de elegibles (visibilidad del poseedor, función de equilibrio, dirección de perfil, cambio de poseedor), no rebajar indiscriminadamente filtros. Evaluar disponibilidad del receptor antes/después del apoyo y utilidad de mantenerse quieto. Introducir, como ensayo separado, preparación del apoyo desde percepción propia y continuidad limitada cuando el compañero sigue ofreciendo línea útil; no forzar espera ni mover a los dos. Probar contextos con un pase de seguridad y ruptura ya disponible, atracción/cambio de orientación, presión y centros, comparar cinco sistemas y ambos sentidos en secuencias más largas. Mantener prioridades MP1–MP11 y etapas A–C; no declarar cierre del motor.

---

# Hoja de ruta vigente · auditoría 0.610 / motor principal 0.562 / ensayos colectivos 0.608 y 0.610

Auditoría del 7 de diciembre de 2026. Laboratorio inspeccionado y actualizado: blob `b67c14caa921f66bddebfaaa38603fa26853102e`. Esta cabecera gobierna las nuevas entregas del laboratorio; la matriz MP1–MP11 y las etapas A–C inferiores siguen siendo el alcance funcional, sin declarar sus bloques cerrados.

## Inventario real de entradas (no versiones intercambiables)

| Entrada | Versión comprobada en el HTML | Política |
|---|---|---|
| `index.html` | 0.148 | Pública histórica; no alterar hasta superar la puerta de promoción |
| `lab/index.html` | 0.261 | Referencia independiente de juego de posición |
| `tracking/index.html` | 0.191 | Integración histórica de tracking |
| `lab/experimental.html` | 0.610 | Principal 0.562; coach596=0.599 (338/339); collective608=0.599+340; progress610=0.599+341 sin 340. Accesos motor=599,608,610; botón verde 0.610. |

El laboratorio contiene un motor monolítico con presets. El conjunto consolidado 0.520 añade 327 a los modos de 0.510; reference510 conserva el conjunto anterior. 326 solo en tactical510; 321 solo en support460, 323 solo en pair470, 324 solo en repair480 y 325 solo en assign490 (ensayos voluntarios): [260,261,262,263,264,273,274,275,276,277,278,282,283,284,291,292,293,294,305,306,307,308,310,311,312,313,314,315,316,317,318,319,320,322,327,174,224]. Los conjuntos 0.401, 0.404, 0.420, 0.430, 0.440 y 0.450 se conservan en reference401, reference404, reference420, reference430, reference440 y reference450. La referencia coach294 incluye también 285 y 286; la consolidada no. No afirmar equivalencia total ni que todas las mejoras antiguas estén activas. 305, 307 y 174/224 proceden de 0.404; 308, 310 y los refinamientos 312–315 se incorporan a la candidata experimental 0.410. El observador Fase Tracking 1.92 no acredita validación externa. Conservar selectores independientes de altura del bloque y actitud defensiva de cada equipo, órdenes sin balón, física continua y los presets históricos.

## Entrega 0.600–0.610 · red colectiva y progresión efectiva

- 0.600–0.603: observador común a motores compartidos, no modifica decisiones ni azar. Cada .2 s de posesión de jugador de campo mide posiciones físicas (no destinos): compañeros a menos de 10 del poseedor, parejas a menos de 6, amplitud y longitud, salidas visibles de seguridad y progresión según percepción y espacio futuro. Registra pases dirigidos desde lanzamiento hasta contacto reglamentariamente válido, receptor previsto, intercepción, otro contacto o censura. Marca progresión longitudinal >=5 y cruce de agrupaciones de al menos dos rivales cuya extensión longitudinal al lanzamiento es <=5, cuando el contacto del destinatario ocurre al menos 2 unidades por delante del grupo. Es una métrica geométrica provisional, no certificación de superar una línea táctica real; contacto no equivale a control consolidado. Cambio de orientación: diferencia transversal >=30 y lados opuestos. Balón ya detenido sin contacto queda censurado; no acreditar posesión posterior.
- 0.604–0.608: modo 340 sobre 0.599, no suma 332/335/336/337. Busca pareja de medios interiores observados/recordados recientemente, uno de seguridad por detrás y otro de progresión por delante; 11–27 unidades al balón, >=12 entre ambos y >=7 respecto a otros destinos; perfil de línea de pase y espacio proyectado, llegada <=2.4 s, respeto de fuera de juego, equilibrio, roles de finalización, plan del portero y órdenes. Mantiene plan hasta 2.4 s si continúa viable, no desplaza pareja actual ya utilizable ni impone espera al poseedor. Reevaluación cada .3 s. No sustituye a la estructura previa ni asigna carreras globales.
- 0.609–0.610: al detectar menor progresión en salida de 0.599, se añade ensayo alternativo 341 (progress610 = 0.599 +341, **sin 340**). Prioriza receptor ya visible y habilitado con ganancia >=7, agrupación percibida por superar, perfil compatible, línea segura ahora y proyectada, espacio >=6. No activa desmarques forzados ni modifica la preparación, física o reglas. No interviene en plan de iniciación de portero, emergencia en área, recuperación prioritaria, escape de presión ni finalización. Código 7780f5c92c4194a537a46b9319fe9ccb111a74cf y c5e66b15c72aa5ac728e0974697ae499e787d612.

### Validación comparativa

tests/lab_collective_610.cjs (792f813530b3e1f18851390f57afee44a41d1403): 30 secuencias de 6 s, cinco sistemas, dos equipos, progression, semilla nueva 13004, tres presets, 151 PASS. tests/lab_collective_buildup_610.cjs (320ab72d5e74ba3633e435ff64ba703e8d878d3b): mismo diseño en buildup con semilla 13005, 151 PASS. Ambos ejecutados antes de introducir 341; resultados de los presets anteriores no certificados de nuevo íntegramente tras esa adición. Primer intento de agrupar 60 secuencias en una llamada agotó tiempo antes de guardar; se separaron las ejecuciones.

| Indicador (equipo inicial salvo pérdidas totales) | 0.562 progresión | 0.599 progresión | 0.562 salida | 0.599 salida |
|---|---:|---:|---:|---:|
| Muestras | 181 | 172 | 162 | 148 |
| Parejas físicas a menos de 6 | 109 | 93 | 76 | 12 |
| Compañeros físicos a menos de 10 del balón | 39 | 33 | 87 | 126 |
| Muestras con salida de seguridad visible | 28 | 27 | 51 | 86 |
| Muestras con salida progresiva visible | 10 | 11 | 12 | 14 |
| Contactos de receptor previsto | 15 | 15 | 16 | 18 |
| Contactos con cruce geométrico de grupo | 10 | 10 | 6 | 0 |
| Pérdidas (ambos equipos) | 15 | 13 | 5 | 4 |

340 idéntico a 0.599 en progression (0 planes, 15 noPair); en buildup cuatro planes (3-5-2, ambos sentidos), 54 lecturas de conservación del plan, cero llegadas simultáneas; 77 noPair. Resultados de pases iguales a 0.599. No hay evidencia de eficacia del mecanismo; diagnosticar duración del poseedor, disponibilidad de los medios, viabilidad y salida del plan antes de ampliar radios o forzar espera. En salida aumenta proximidad física aunque disminuyen solapamientos: no confundir separación de destinos con posición real.

tests/lab_progress_610.cjs (9fe50250b915494b1cf44bb941c3b9e501e70f43): 20 secuencias adicionales de salida (10 por preset 0.599/0.610, mismos cinco sistemas, ambos sentidos, semilla 13005), 101 PASS. 0.610: 155 muestras frente a 148, 124 vs 126 compañeros próximos, 15 vs 12 parejas próximas, 84 vs 86 salidas de seguridad, 14 vs 14 salidas de progresión, 17 vs 18 contactos previstos, 2 vs 2 intercepciones, 4 vs 4 pérdidas totales. Una decisión específica en 4-4-2 rojo: un contacto con cruce de dos agrupaciones geométricas, frente a cero en referencia; no acredita superioridad general. 27 vs 28 pases totales. No acumular 340 con 341.

Regresiones finales en progress610: 259 PASS de rechaces/blocajes y disputa, 71 PASS de inercia/cobertura (cinco muestras con cobertura diagonal válida junto al límite), 248 PASS portero (20 saques, 7/10 largos con segunda trayectoria). Total comprobaciones confirmadas en este bloque 981 (151+151+101+259+71+248), incluyen muestras repetidas; 80 secuencias comparativas, no todos los parámetros factoriales (semilla y situación se emparejan). Sin prueba Safari/Pages ni partido completo ni datos externos. Conserva acceso directo 0.599; botón verde ahora 0.610. Motor principal 0.562 no promovido. Recomendación de uso experimental: 0.599 como referencia posicional y 0.610 como opción de contraste.

### Próximo bloque 0.611–0.620

Diagnosticar por qué las parejas 340 no llegan antes del cambio de poseedor; asignar solo el apoyo complementario que falte si ya existe uno útil, sin mover al otro. Medir duración de planes, llegada individual, cambio de poseedor, primer pase, control y conservación a 2/4 s, además de progreso real longitudinal. Ampliar 341 a escenarios factoriales con presión y centros; proteger seguridad y no promover por una recepción aislada. Revisar proximidad física en inicio, ocupación de carriles y estabilidad de amplitud del lado débil, atracción/cambio de orientación y profundidad en los cinco sistemas. Mantener MP1–MP11 y etapas posteriores, no acumular ensayos sin contraste.

## Entrega prioritaria 0.591–0.599 · juego posicional, despeje y contrapresión

Observaciones del entrenador: evitar acumulación de apoyos alrededor del balón y arrastre de marcas, conservar amplitud del lado alejado y profundidad del delantero, permanecer en posiciones útiles sin movimientos erráticos, despejar tras rechace peligroso en área propia y presionar inmediatamente para recuperar en área rival.

- 0.591–0.594: modo 338 reduce elegibilidad del delantero y jugador de amplitud alejado para apoyo corto. Distingue seguridad, continuidad, profundidad, amplitud y zona. Los apoyos procuran 11–26 unidades respecto al poseedor, alturas distintas y línea de pase de menor riesgo, con separación objetivo de 7 entre destinos móviles; los no apoyos buscan mayor distancia. El delantero conserva altura legal hacia delante salvo función de finalización. No es una obligación de superar línea con cada pase; seguridad sigue siendo necesaria. Límite de fuera de juego, coberturas ofensivas, equilibrio, receptores, órdenes, carreras de finalización y organización del portero tienen prioridad.
- 0.595–0.596: modo 339 detecta recuperación de rival en área propia sin blocaje seguro del portero. Durante ventana de 3 s, prioriza despeje aéreo hacia delante y selecciona dirección con menor riesgo percibido; conserva preparación del golpeo y control reglamentario. El rival activa presión inmediata, independientemente de actitud ordinaria, con un presionante, cobertura y aumento del factor de intento de entrada (1.8); no altera velocidad máxima ni probabilidad de éxito de la entrada. No es una orden de despejar toda posesión en área ni una simulación validada de intensidad fisiológica.
- 0.597–0.599: reservar destinos de funciones fijas antes de asignar posiciones móviles; conservar ancla útil hasta 4 s si no cambia contexto, riesgo, separación, rol o legalidad; mantener anclas durante pases rasos cortos con destinatario (<=28 unidades) si compatibles, liberar receptor. Si balón suelto en área atacada, elegir un contendiente por equipo mediante llegada estimada y alejar segundos destinos de disputa; el contacto físico sigue resolviéndose por reglas existentes. Código 50347f535db68c8df6c045ad3f49721d3bc86e63, c2a20ca0bfea6c80455b99bb96f6eaa9bb8ae36a y fe1d4754720a36ddadb35f244af9af4bcd9c2475. El selector histórico conserva la clave coach596; el motor se identifica en pantalla como 0.599. URL motor=596 compatible.

### Validación sobre HTML final

tests/lab_coach_596.cjs (1ffe44e6b104199a65a8c9ce461bbfa834089d65), 37 PASS: 16 secuencias de 6 s (dos presets, ambos equipos, progression/buildup/flank/circulation, semilla 13001), más cuatro recuperaciones de prueba inyectadas por capture, ambos sentidos/presets. Muestras durante continuidad del mismo poseedor, a 120 Hz, no jugadas independientes. Las mediciones de proximidad y solapamiento son de **destinos**; el desplazamiento físico es normal.

| Indicador | Principal 0.562 | Ensayo 0.599 |
|---|---:|---:|
| Muestras | 3244 | 2808 |
| Destinos de compañeros a menos de 10 del poseedor | 1437 | 143 |
| Parejas de destinos a menos de 6 | 531 | 21 |
| Saltos de destino >3 entre muestras | 179 | 54 |
| Amplitud transversal media | 50.72 | 50.58 |
| Profundidad media máxima de delantero respecto al balón | 11.27 | 14.11 |
| Pases totales (ambos equipos) | 23 | 19 |
| Pérdidas totales (ambos equipos) | 5 | 5 |

Conservación de amplitud aproximadamente igual, mejora de profundidad y menos concentración y cambios bruscos en esta muestra. No acredita progresión superior ni número de líneas superadas. Duración de posesiones diferente, no inferir causalidad de conteos brutos. Quedan 21 coincidencias de destino; no afirmar que desaparece el solapamiento. No es todavía un modelo colectivo completo.

En recuperación inyectada en área, principal hizo 2/2 pases cortos; ensayo 2/2 despejes aéreos, a 0.292/0.242 s de iniciar caso, con presión específica en 34/28 muestras. tests/lab_coach_rebounds_599.cjs (683280566c9095edf550e63f8859bc3f3bb3b8f3), 259 PASS: dos remates realmente interceptados y despejados (ambos sentidos), dos blocajes seguros sin activación de despeje, dos balones sueltos inicializados en área con un contendiente de cada equipo durante 60 muestras por caso. Oposición aislada en prueba de remate mediante elegibilidad/cooldown; valida transición y decisión, no tasa de recuperación por presión. No se acredita gol tras recuperar.

tests/lab_coach_hotfix_599.cjs (040109b86f51e93605fb3968f393d7b10a27f39e), 71 PASS: rodadura tras caída 10.453 unidades, salida de fondo correcta, cero duplicidades de destino en casos defensivos y cero déficit de cobertura no justificado. Cinco muestras con profundidad limitada por margen de campo y separación diagonal válida; se distingue en auditoría, no se cambian posiciones para satisfacer métrica. keeper_520 con coach596, 248 PASS, 20 saques, 7/10 largos con segunda trayectoria. Total 615 comprobaciones finales (37+259+71+248), muchas son muestras temporales, no escenarios independientes. No se ha comprobado Safari, Pages, partidos completos ni datos empíricos; ensayos con DOM mínimo.

**Decisión:** conservar principal 0.562 y ofrecer ensayo 0.599 explícito con botón directo. Los cambios responden a observaciones, pero falta comprobar cinco sistemas, semillas adicionales, mayor duración y recuperación real bajo contrapresión. No incorporar automáticamente 336/337 o 332/335. El cierre de 0.500–0.599 es hito de auditoría, no certificación de todas las funciones.

### Plan histórico del bloque 0.600–0.610

Consolidar ocupación de carriles y alturas como red colectiva, complementando espacio de intervención, ayuda mutua y cooperación. Mantener jugadores útiles sin balón, diferenciar apoyo de seguridad y de progresión, asegurar lado débil abierto y profundidad, coordinar atracción y cambio de orientación. Evaluar progresión por líneas realmente superadas, calidad y estabilidad de receptores, distancias reales entre jugadores, conservación y recuperación tras pérdida/rechace; cinco sistemas y semillas independientes. Revisar interacción 338 con finalización y 339 con bloque defensivo, portero y rebotes antes de integrar. Conservar modos históricos, física y órdenes explícitas. MP1–MP11 y etapas siguientes vigentes.

## Entrega 0.581–0.590 · trayectorias de relevo y cobertura realista

- 0.581: reproducida la proximidad física de dos defensores en progression. Ejemplo azul, bloque medio, a 3.81 s: defensor zonal rojo #16 (id 16, no número de dorsal), a menos de 3 unidades del poseedor, se dirige al destino zonal lejano (87.12,41.07) pero su velocidad (6.38,4.83) cruza el corredor de intervención del defensor id17. En bloque alto se observan también relevos con el anterior presionante atravesando el balón. No era exclusivamente duplicación de destino; importa la trayectoria durante el desplazamiento.
- 0.582–0.584: modo 337, sobre 333/334/336, detecta cambio de presionante con mismo poseedor y registra retirada durante .8 s, sin intervenir en selección de entradas. Previsión cinemática local de .6 s, pasos .1 s, usando velocidad actual y aceleración/frenado acotados del defensor y velocidad del poseedor; no ejecuta avance real ni altera el modelo de movimiento. Para otros defensores próximos al poseedor (<=11 unidades), compara destino base y rutas laterales de 5/7/9 unidades con retroceso 0/4/8, conservando separación de destinos, profundidad del cobertura y radio de acceso del presionante. Solo se adopta alternativa de menor coste proyectado; se conserva lado actual para evitar cruzar al poseedor. Si ninguna mejora, no fuerza movimiento. Modelo predictivo aproximado (no incluye toda la dinámica de giro, futuros cambios de dirección o decisiones de adversario); no constituye simulación exacta de llegada.
- 0.585–0.587: revisión de cobertura cerca de portería. Las muestras que parecían incumplir profundidad en finish se debían al límite x=2/98: ambos destinos podían estar en la misma profundidad, físicamente imposible retroceder 3.5 unidades. Ejemplo rojo a 2.46 s: balón x6.29, presionante destino (2,32.53), cobertura (2,28.03). Se admite cobertura lateral cuando profundidad no es viable, seleccionando separación, zona central, línea de pase percibida y tiempo de llegada. No se modifica la protección de tiro existente ni se obliga a salir a presionar a todos. Se distingue métrica longitudinal de validez geométrica alternativa; las muestras de referencia ya cumplían la nueva geometría, por lo que no se acredita mejora cerca de meta. Se excluyen jugadores comprometidos por órdenes explícitas, portero y balón libre; tampoco se modifica el guiado. El ensayo se limita a balón controlado.
- 0.588: candidato paths588, no combina 332/335. En primera prueba aparecieron 17 duplicidades de destino en progression; se reforzó radio mínimo del destino de 4.5 a 5.5 (también protección de cobertura lateral), se expiran registros de salida al cambiar contexto. Se repitió la comparación con el ajuste definitivo. Código e2a5f39baadad92c351e61072456bb7c2c298e28 y f29f52c20435f783d5b10eb24d5d27d434a67b0b.

### Contraste 0.589 y decisión 0.590

tests/lab_paths_588.cjs (5591b9f054d33c4629af9e8288b1d484061b3cdc): 72 secuencias de 6 s, semilla 13002, ambos equipos, cuatro escenas finish/flank/trap/progression, bajo/replegar, medio/auto, alto/recuperar, tres motores. 313 comprobaciones PASS, incluyendo ausencia de duplicidad de destino en muestra del candidato.

| Indicador | Principal 0.562 | handoff578 | paths588 |
|---|---:|---:|---:|
| Muestras de posesión continuada | 5220 | 5417 | 5441 |
| Cambios de presionante | 1192 | 23 | 18 |
| Cambios rápidos (<.4 s) | 1164 | 3 | 0 |
| Duplicidades de destinos | 0 | 0 | 0 |
| Muestras con dos defensores a menos de 3 del poseedor | 362 | 598 | 343 |
| En progression | 116 | 355 | 90 |
| Episodio más largo de proximidad en progression (s) | .483 | .742 | .467 |
| Déficit longitudinal de cobertura | 864 | 1035 | 1035 |
| De esos, cobertura lateral geométricamente válida en límite | 864 | 1035 | 1035 |
| Pases totales (ambos equipos) | 65 | 59 | 63 |
| Pérdidas totales (ambos equipos) | 27 | 25 | 27 |

337 registra 66 ajustes de trayectoria (15 asociados al anterior presionante) y 1035 selecciones de cobertura lateral; son lecturas/ajustes por paso, no jugadas independientes. Se observan 11 episodios de doble proximidad frente a 14 en 578 y 10 en principal; la proximidad aún no desaparece. La duración y contexto de posesión difieren; no atribuir causalidad a conteos brutos. El resultado corrige parte del problema de 578 sin probar superioridad general.

tests/lab_paths_systems_590.cjs (c30198eedaab1d33f49f7c59dafaf411c1d18ef1): 24 secuencias, semilla independiente 13003, 4-4-2 y 3-5-2, ambos equipos, flank/progression, medio/auto, tres motores, 97 PASS. Respectivamente 0.562/578/588: 289/9/8 cambios, 281/0/0 rápidos, cero duplicidades de destino, 105/196/123 muestras de doble proximidad (1463/1673/1547 muestras totales); duración máxima .558/.617/.542 s. Pases 19/19/20, pérdidas 2/3/3. Mejora respecto a 578 pero no supera en proximidad al principal en muestra alternativa. No hay validación de centros o pases interiores específicos bajo el modo 337, ni separación independiente de actitud/altura; no generalizar a todos los sistemas.

tests/lab_paths_orders_590.cjs (9a41dba5a8e45ecae2774e17b6b5183044ad24dd): 76 PASS, 3 secuencias con una orden de movimiento explícita inyectada mediante estado de órdenes (12 muestras válidas por preset); excluye al jugador ordenado de presión/cobertura automática y preserva su destino. No se prueba UI de dibujo ni combinaciones de órdenes. Regresiones con paths588: hotfix_562 71 PASS, avance tras caída 10.453 unidades y salida de fondo correcta, cero duplicidades en sus casos; keeper_520 248 PASS, 20 saques, 7/10 largos con segunda trayectoria. Total 805 comprobaciones confirmadas (313+97+76+71+248), no escenarios independientes; suites ejecutadas con DOM mínimo. Las entradas públicas históricas siguen intactas. Pendientes Safari/Pages, partidos completos y tracking empírico.

**Decisión:** interfaz 0.590, principal 0.562 sin 336/337 ni 332/335. Mantener paths588 aislado porque disminuye oscilación y proximidad respecto de 578, pero en sistemas alternativos no demuestra mejora global frente al principal. No sumar módulos experimentales a ciegas; conservar referencia del comportamiento original.

### Plan histórico del bloque 0.591–0.599 (reordenado por observaciones)

- Auditar interacciones 336/337/334 en zonas de presión, especialmente cuándo el defensor zonal atraviesa el corredor y si el presionante asignado tiene acceso real de entrada; registrar recuperaciones atribuibles, entradas, pérdidas y duración hasta reorganización.
- Ampliar contraste con semillas no utilizadas para ajuste, cinco sistemas y altura/actitud separadas, escenarios con pase interior, centros y pérdida/cambio de poseedor. Establecer puerta explícita de promoción con cobertura factible y no degradación de proximidad o recuperación.
- Revisar deuda de 332/335 (apoyos no llegan, perfil/escaneo no activados). Si evidencia insuficiente, conservar optativos y cerrar etapa 0.500–0.599 solo como auditoría, no como certificación. Preparar 0.600–0.699 de inteligencia colectiva sin alterar 333/334, conservar MP1–MP11 y etapas posteriores de tracking y videojuego.

## Entrega 0.571–0.580 · estabilidad de relevos defensivos

0.571–0.573: la comparación anterior detectó alternancia de roles a frecuencia del simulador. defensiveOrder podía seleccionar al más rápido según llegada y sustituirlo por un compañero situado entre poseedor y portería cuando el incumbente era superado; al siguiente paso, el anterior podía volver por criterio de llegada. Esta explicación se contrasta con bloqueo explícito de retornos al lado superado, no con manipulación de posiciones. No añadir el ensayo a reception568 ni mezclar variables: handoff578 = principal 0.562 + modo 336.

0.574–0.578: propuesta zonal prioriza al defensor habilitado por detrás del poseedor (distancia <=12, lateral <=8 y percepción); si incumbente queda superado >2 unidades y hay sustituto válido, relevo urgente sin espera. Evita elegir a un perseguidor superado si existe acceso local desde lado portería. Para mismo poseedor y defensor aún local, margen de mejora .45 s de llegada y ventana de estabilidad .4 s salvo relevo urgente. No congela defensor expulsado, comprometido por orden o fuera de acceso local. Reinicia estado en cambio de contexto y conserva presión/cobertura 334. Sin cambio de locomoción, física de balón o asignación de recuperador de balón libre. Observador registra lecturas, cambios, urgencias, retenciones y retornos evitados. newCarriers cuenta nuevas asignaciones de contexto, no necesariamente poseedores únicos.

### Contraste 0.579 y decisión 0.580

tests/lab_handoff_578.cjs (103fe1398408da83326b80e985b8fa6779b0e24b): 48 secuencias de 6 s, dos presets, dos equipos, cuatro escenas (finish, flank, trap, progression), tres combinaciones bajo/replegar, medio/auto, alto/recuperar, una semilla 13002. 145 comprobaciones PASS de ejecución, finitud y muestras. Sin órdenes manuales en estos casos. Muestras a 120 Hz durante continuidad del mismo poseedor, no episodios independientes:

| Indicador | Principal 0.562 | handoff578 |
|---|---:|---:|
| Muestras evaluadas | 5220 | 5417 |
| Cambios de presionante | 1192 | 23 |
| Cambios a menos de .4 s del anterior | 1164 | 3 |
| Cambios en escena flank | 183 | 0 |
| Duplicidades de destinos de presión | 0 | 0 |
| Muestras sin profundidad de cobertura mínima 3.49 | 864 | 1035 |
| Muestras con dos defensores a menos de 3 del poseedor | 362 | 598 |
| Pases totales (ambos equipos) | 65 | 59 |
| Pérdidas totales (ambos equipos) | 27 | 25 |

El ensayo registra seis relevos urgentes (2 trap y 4 progression); no bloquea todos los cambios. En flank bajo (casos originales), los 61 cambios desaparecen con las mismas 95 muestras. Persisten defectos: finish concentra la falta de profundidad de cobertura en ambos motores; progression concentra aumento de proximidad física simultánea (116 a 355 muestras). No afirmar que ambas situaciones son por inercia exclusivamente ni que toda proximidad sea presión doble. Distintos tiempos de posesión; recuentos dependientes del contexto. Mantener 336 aislado hasta corregir salida física del presionante sustituido, geometría de coberturas cerca de portería y validar entradas/recuperaciones. Principal 0.562 inalterado en comportamiento; no promover ni 335 ni 336. Código 2c7f991a79a33431e411103929a821d8fd544629.

Regresiones sobre HTML final: 71 PASS hotfix_562 principal; 71 PASS sustituyendo consolidated por handoff578; 248 PASS keeper_520 con handoff578 (20 saques, 7/10 largos con segunda trayectoria). 535 comprobaciones en este bloque (145+71+71+248), 856 en bloque 0.563–0.570; sumas incluyen repeticiones de suites, no casos independientes. No se repitió íntegramente la suite reception568 tras agregar 336; no se ha verificado Pages, Safari, partidos completos ni datos empíricos.

### Plan histórico del bloque 0.581–0.590 (resultados arriba)

1. Diagnosticar muestras finish con falta de profundidad (límites de campo y destino del presionante), distinguiendo protección de portería de cobertura diagonal. Resolver sin desplazar a jugadores fuera de campo ni obligar a abandonar un remate inminente.
2. Reproducir progression con dos defensores a menos de 3 unidades: identificar velocidad/ángulo, momento del relevo, destino almacenado y trayectorias posteriores. Separar retirada del anterior presionante, cobertura del nuevo y cierre zonal mediante locomoción normal. Medir duración de proximidad, no solo número de muestras.
3. Probar relevos urgentes, contención, órdenes explícitas, centros y pases interiores; semillas independientes y sistemas distintos. Contrastar 0.562, 0.578 y candidato de coordinación física. Mantener inercia del balón y entrada única; preservar los ensayos de recepción y completar deuda de escalonamiento. No promover sin evidencia. MP1–MP11 y etapas 0.600–0.699, 0.700–0.799, 0.800–1.0 permanecen vigentes.

## Entrega 0.563–0.570 · recepción interior y continuidad

- 0.563: reproducidas las cuatro recepciones de 0.558: tres pérdidas precedidas de conducción, escaneo tardío y pase interceptado. El receptor inicialmente dispone de espacio, pero las líneas seguras se cierran durante la conducción; el perfil abierto no garantiza continuidad. Repetir con 333/334 activos es imprescindible: las mismas cuatro combinaciones originales dan 3/4 conservaciones a 2 s frente a 1/4 original, sin alterar recepción.
- 0.564–0.568: interior562 = base 0.562 + 332; reception568 = interior562 + 335. Sin 331. 335 limitado al medio que recibe un pase interior etiquetado 332: perfil anticipado compatible con procedencia del pase y opción observada; prioridad a progresión por línea superada con pase seguro, descarga si espacio disminuye; exploración breve hacia último recuerdo válido sin autorizar pase ciego; si corredor viable y presión converge, reevaluar conducción cada .25 s en vez de .65 s. No cambia velocidad, tiempo de control ni física. Observador común de recepción etiquetada registra control efectivo, primera acción, espacio y proyección, avance, desenlace y contacto con tercer compañero distinto de emisor y receptor (no prueba tercer hombre intencional). El perfil y escaneo específicos no se activaron en la muestra; no acreditar mejora de esas capacidades. El ajuste de apoyos del modo 332 sigue sin llegadas observadas.
- 0.569–0.570: factorial independiente de dos semillas, dos bloques/actitudes y dos equipos; 64 secuencias de 8 s, cuatro presets, escenario interior abierto y contracaso tapado, 417 comprobaciones PASS. En escena abierta (8 por preset), contabilidad:

| Indicador | 0.562 principal | interior558 | interior562 | reception568 |
|---|---:|---:|---:|---:|
| Pases totales (ambos equipos) | 33 | 40 | 38 | 34 |
| Pérdidas totales | 2 | 12 | 8 | 8 |
| Recepciones etiquetadas 332 | N/A | 8 | 8 | 8 |
| Posesión continua a 2 s | N/A | 2 | 6 | 7 |
| Posesión continua a 4 s | N/A | 1 | 4 | 6 |
| Contacto posterior con tercer compañero (ventana 2 s) | N/A | 0 | 2 | 3 |

Una censura a 4 s en interior558 (6 pérdidas); resto desenlaces completos. El principal usa otras decisiones, carece de etiqueta 332; no atribuirle cero recepciones reales. 335 realizó 13 reevaluaciones cortas y una elección específica de pase; primera acción 7 conducciones y 1 pase. En contracaso no forzó ningún pase específico 332, pases/pérdidas iguales al principal (30/4). En conjunto, pérdidas 12 en interior562 y reception568 frente a 6 en principal; aunque mejora continuidad de la recepción etiquetada, no demuestra superioridad general. Mantener ensayo aislado. Código 537b044f48e35466ca96b0701e980bf0b7ed7d1e y 4f03cd234bd8948dd3167a3ec0c1499264e8061c; suite tests/lab_reception_568.cjs 612bb1e60bb96111dd1910ef6cc6027cd9b29f17.

Regresión específica: hotfix_562 71 PASS en principal y 71 con sustitución de preset por reception568; keeper_520 248 PASS en reception568 (20 saques, 7/10 largos con segunda trayectoria). Nueva suite tests/lab_contact_cover_570.cjs (3cd6217ef48721381550628e5a0715675dc294fe) 49 PASS: ocho contactos reales aislados (4 en vuelo descendente, 4 en rodadura, ambos sentidos/presets, un defensor elegible casi estacionario), limpia vuelo/rodadura y registra cambio de posesión; ocho secuencias cerca del área finish/flank. Por preset 119 muestras de mismo poseedor, cero duplicidades de destino, cero coberturas sin profundidad mínima, pero 61 cambios de presionante durante posesiones continuadas en flank (34 en 51 muestras azul; 27 en 44 rojo). Son cambios de asignación, no relevos físicamente completados; prioridad urgente investigar oscilación. Total de comprobaciones ejecutadas y confirmadas en este bloque 856 (417+71+71+248+49), no escenarios independientes. Primer intento de agrupar regresiones agotó tiempo; suites citadas repetidas en llamadas separadas. DOM mínimo, no Safari, partidos completos ni datos empíricos.

### Plan histórico del bloque 0.571–0.580 (resultados arriba)

Eliminar oscilación del presionante al entregar la responsabilidad: diagnosticar candidato/ubicación de incumbente y zona de relevo; aplicar estabilidad acotada sin congelar una presión superada. Comparar ambos sentidos, bloque bajo/medio/alto, presión/contención y salida cerca del área, medir relevos y destinos, entradas y recuperación. Conservar órdenes manuales, disputa de balón libre y corrección de inercia; no acumular 335 automáticamente. Revisar la continuidad posterior del medio y el escalonamiento cuando haya evidencia adicional. Mantener marco MP1–MP11 y las etapas posteriores.

## Corrección prioritaria 0.561–0.562 · observaciones directas del entrenador

Petición: el balón largo no debe detenerse al primer bote; dos defensores no deben salir a presionar al mismo poseedor, uno interviene y otro cubre por detrás. Se antepone la corrección a los ensayos de recepción interior previstos tras 0.560. Se activa por defecto en Simulación libre y Probar situación del laboratorio, conservando reference538 y los ensayos 0.548/0.558 sin añadirles los modos nuevos. Entradas públicas históricas sin modificar.

- **0.561 (333)**: pos292Residual rechazaba todo envío con loft; al finalizar el vuelo sin contacto, velocidad horizontal cero. Ahora los pases aéreos y los pases descendentes desde altura conservan velocidad horizontal tras el primer contacto con suelo, calculada provisionalmente como 32% de la velocidad horizontal media de vuelo, acotada a 3–12 unidades/s. Se reutiliza rodadura barrida con desaceleración de 6 unidades/s², contactos, salida de banda/fondo y origen del pase. No modifica pases rasos ni tiros, no se simulan aún varios botes con restitución vertical, no se calibra a césped real. Si un rival o compañero contacta antes de la caída, se mantiene el contacto normal. En envío largo del portero sin contacto se conserva durante el desplazamiento residual la estructura próxima a segunda jugada, con desplazamiento acotado de destinos hacia delante de la caída y ventana ligada a la duración estimada de rodadura.
- **0.562 (334)**: se detectó una contradicción entre destino final de presionante y cobertura; tras el relevo de rol podían persistir intenciones anteriores. Se conserva asignación original por llegada y margen de estabilidad; se invalida la intención almacenada al cambiar entre presión/cobertura/zona. Tras todas las capas de movimiento se verifica cobertura detrás del destino del presionante (3.5 unidades de profundidad y separación lateral) y, si está cerca, también detrás de su posición actual. Si un segundo defensor tiene destino de acceso directo al poseedor, se corrige hacia contención y cobertura de línea, sin reemplazar los demás destinos zonales innecesariamente. La entrada automática la intenta el presionante asignado, no un segundo defensor durante su cooldown. Sin cambio de aceleración, velocidad o frenado; conserva alturas de bloque, actitudes, órdenes explícitas, arbitraje, portero y disputa de balón libre. Límite geométrico próximo a línea de meta y las órdenes explícitas tienen prioridad; el modo guiado no aplica la nueva coordinación defensiva.

### Validación específica

tests/lab_hotfix_562.cjs (797534e9a267b1c11ea4c98da314ea132155c170), 71 comprobaciones PASS:
- Cuatro vuelos de prueba sin contacto, ambos sentidos, dos presets; jugadores temporalmente no elegibles para aislar física. La referencia avanza 0 tras caída; candidato avanza 10.453 unidades, desacelerando hasta parar (velocidad inicial observada 11.15/11.20). Dos salidas adicionales por línea de fondo tras rodadura generan saque de meta y reinician estado de rodadura. No es medida de distancia empírica.
- Doce secuencias trap de 6 s (dos presets, dos equipos, bloque bajo/replegar, medio/auto y alto/recuperar), muestreo a 120 Hz durante posesión continuada del mismo jugador, sin reanudación ni vuelo y lejos de líneas de meta (x 12–88). Referencia: 1521 muestras, 66 con dos destinos de campo a menos de 5 unidades del poseedor, 1163 sin separación longitudinal mínima de 3.49 entre destinos de presión y cobertura. Motor 0.562: 1692 muestras, cero duplicidades de destino y cero coberturas sin esa separación. No comparar recuentos como episodios independientes ni atribuir causalidad a posesiones de distinta duración.
- Proximidad física simultánea de dos defensores a menos de 3 unidades: referencia 62 muestras, candidato 61; aún puede ocurrir al cruzarse o frenar, no acredita doble intención de presión. La corrección de destinos no teletransporta ni garantiza separación instantánea. Revisar trayectorias y relevos reales en pruebas posteriores, especialmente área y órdenes manuales.
- Regresiones sobre HTML final: 248 PASS de portero en principal 0.562 (20 saques reales, 7/10 largos con segunda trayectoria aérea observada, cesiones y reglas); 25 PASS de perfil en reference532; 109 PASS de buildup histórico fijado a reference538 (4ab0f19763b7f0dc675bd174fdeee4af2cc96332); 17 PASS de segunda jugada en referencias. Total 470 comprobaciones de cinco suites, no escenarios independientes. Motor ejecutado con DOM mínimo, no navegador Safari ni partidos completos ni datos empíricos.

Código d748488a9d646ec64d4a527a79e181b1a4730d65 y 8dde9497289ccc2446110a954ce2188bed951faf. Se incorpora al motor principal por resolver fallos directamente reproducidos sin activar 331/332. Mantener comparación con 0.538 para regresiones. No implica consolidación final de inteligencia colectiva.

### Plan histórico del bloque 0.563–0.570 (resultados arriba)

Retomar diagnóstico de las tres pérdidas posteriores a recepción interior de 0.558, conservando como base las dos correcciones 333/334 en una nueva rama experimental de comparación. Antes de promover otro ensayo, comprobar contacto/rodadura de envíos aéreos interceptados y continuidad de segunda jugada, relevos de presión y cobertura en movimiento real, zonas próximas al área y ambos lados. Después perfil, exploración, control y descarga segura del medio; no forzar éxito ni mover todos los apoyos. Mantener las etapas MP1–MP11 y las versiones históricas.

## Entrega 0.551–0.560 · diagnóstico de apoyos interiores y conexión efectiva

- 0.551: observador común a 0.538, 0.548 y 0.558, cada 0.2 s, durante iniciación con central/lateral y balón controlado. Clasifica cada medio por primer motivo excluyente: fuera de cono, distancia, memoria, fuera de juego, incertidumbre, línea, espacio, llegada, perfil o disponible. Se detectó y corrigió un error de muestreo antes del refresco de memoria: ahora se toma después de observar compañeros y rivales, sin modificar decisiones. Datos reales de geometría solo para auditoría; no para selección individual. No confundir número de muestras con episodios independientes.
- 0.552–0.555: modo 332 ensaya ajustar un único medio a distinta altura y anchura respecto de la salida disponible, cuando falta seguridad/continuidad. Conserva equilibrio, amplitud, órdenes, cobertura y destinos bloqueados. Candidatos acotados, visibles, espacio y pasillo desde perspectiva de poseedor y medio, llegada estimada <=2.2 s, separación >=6 de otros destinos; conserva plan mientras sigue viable. Se registra destino propuesto y llegada a menos de 1 unidad; se cancela si deja de aplicarse. No se toca locomoción o física. En el contracaso se generaron cuatro planes y cero llegadas, por lo que no se acredita mejora de escalonamiento.
- 0.556–0.558: salida interior solo si la conducción frontal proyectada está cerrada, el receptor es visible, está disponible, hay pasillo de bajo riesgo y ventaja de espacio actual/proyectada. No obliga a conducir para atraer ni sustituye salidas de presión anteriores. Registra solicitud, lanzamiento, recepción, intercepción, otro contacto, cancelación, censura y continuidad a 2 s. Dos nuevas escenas reproducibles: interior560 (lateral presionado con perfil abierto y salida interior potencial) e interiorBlocked560 (perfil frontal y salida tapada); posiciones iniciales sintéticas, ninguna acción ni recepción posterior inyectada. Ambas escenas requieren rol de lateral en el puesto inicial; de no existir, usan buildup. En 4/4 secuencias de la primera escena el ensayo eligió, lanzó y completó pase al medio; solo una conservó a 2 s. En el contracaso 0/4 pases específicos: no fuerza salida bloqueada. No implica identificar causalmente al hombre libre tras atraer un adversario; se ensaya alternativa a pasillo frontal cerrado.

### Contraste 0.559 y auditoría 0.560

48 secuencias de 8 s, tres presets, cuatro escenas, dos equipos y dos semillas (13001 medio/auto, 13002 alto/recuperar; semilla y presión emparejadas, no factorial independiente), 384 s simulados, 289 comprobaciones PASS de modos, estado finito, errores y contabilidad. Por preset:

| Indicador | 0.538 | carry548 | interior558 |
|---|---:|---:|---:|
| Pases totales (ambos equipos) | 48 | 56 | 48 |
| Pérdidas totales (ambos equipos) | 5 | 12 | 8 |
| Muestras de disponibilidad interior | 145 | 140 | 117 |
| Candidatos interiores evaluados | 435 | 420 | 351 |
| Muestras con alguna salida interior | 38 | 38 | 18 |
| Muestras con pareja disponible a distinta altura y anchura | 0 | 0 | 0 |
| Planes específicos 332 / llegadas | No aplica | No aplica | 4 / 0 |
| Pases específicos 332 solicitados/lanzados/recibidos | No aplica | No aplica | 4 / 4 / 4 |
| Continuidad a 2 s / pérdida posterior (pases 332) | No aplica | No aplica | 1 / 3 |

En el lateral550 de referencia 264 evaluaciones de medio: 107 línea, 60 distancia, 64 fuera del cono, 28 lejos/no visto, 5 disponibles. El bloqueo no era solo falta de memoria. Las duraciones de posesión y contextos observados difieren entre motores; no interpretar menor número de muestras como deterioro causal de disponibilidad. En interior560: 17 pases por preset; 1 pérdida en referencia y carry548, 4 en interior558. En otras tres escenas, interior558 igualó pases y pérdidas de referencia. Se activó la nueva selección en juego real simulado, pero no se justifica promover por retención insuficiente. Se mantiene aislado 332 en interior558, sin añadir 331. Principal sigue 0.538.

Código a3f6fe701dffbd42261d709971f0212bcdc5af56, corrección de observación da6c6d442e3fd76348a993bb5e50a0833a4c2baf, escena abierta f7d443fdd9d3e94338635689ef1322d25e90cc7e y contracaso 83c8ef56b6360b4fbf819f180840d1e2313ac3ab. Suite tests/lab_interior_558.cjs 90e0585902e5de5092b73bf246c178dca61c67bc. Regresiones 248+25+109=382 PASS antes de añadir contracaso/invalidez de plan; no se repitieron después de esa revisión. Total de suites distintas ejecutadas 671 comprobaciones (289+382), no escenarios independientes. DOM mínimo simulado; pendientes Safari, Pages, partidos completos, regresiones restantes y datos empíricos.

### Plan histórico del bloque 0.561–0.570 (reordenado por la corrección prioritaria)

Priorizar el desenlace de la recepción interior, no aumentar el número de pases. Reproducir los cuatro contactos reales y las tres pérdidas posteriores: distinguir orientación de recepción, control, rivales que cierran, siguiente decisión y disponibilidad de descarga. Medir salida de seguridad/continuidad antes y después del contacto, y evaluar un ajuste mínimo para conservar o progresar con pasillo seguro; evitar conducción automática del medio si no hay continuidad. Diagnosticar por qué el medio no llega al destino de apoyo en el contracaso (tiempo de poseedor, destino cambiado, prioridad o distancia), sin forzar al lateral a esperar bajo presión. Comparar secuencias completas en ambos sentidos, separar semillas y presión, contrastar con 0.538/0.558, promover solo con evidencia. Mantener etapas MP1–MP11 y 0.500–0.599; no tocar entradas históricas.

## Entrega 0.541–0.550 · diagnóstico y continuidad acotada

- 0.541: se reprodujo el saque corto rojo con semilla 13001, bloque medio/auto. Lateral #2 inicia conducción a 7.617 s, acelera desde reposo y a 8.267 s ha avanzado solo 0.795 unidades; la siguiente decisión original es escaneo y luego pase. El diagnóstico proyectado a 8.208 s da espacio del poseedor 4.31, claridad de pasillo 2.31 y espacio en destino 2.85, inferiores a límites de 4.5/3.8/5. No era únicamente un temporizador demasiado breve: el rival cerraba el espacio. No se fuerza la superación.
- 0.542–0.544: ensayo 331 conserva el destino de conducción previamente elegido hasta 1.85 s, reevaluado cada 0.2 s después del primer intervalo de 0.65 s; deja prioridad a salida de presión y hombre libre. Cancela por pérdida, preparación de pase, contexto, presión actual/proyectada, perfil, visibilidad, compañero ocupando destino o pase progresivo seguro. No altera aceleración, giro, física ni control. Exporta duración, avance máximo, continuaciones, cruce relativo y causa de fin; máximo 500 episodios.
- 0.545: muestreo de medios visibles a distinta altura y anchura y disponibilidad de pase interior (no modifica su asignación). En nuevas escenas el ensayo registró 372 muestras con cero parejas disponibles bajo la definición y cero pases interiores elegibles. Los ceros no significan ausencia de medios en el campo. Escalonamiento y accesibilidad siguen pendientes.
- 0.546–0.547: observador anterior de atracción registra 16/16 episodios geométricos en ambos motores de la nueva escena, pero cero recepciones de hombre libre etiquetadas; no inferir causalidad ni afirmar mejora de liberación.
- 0.548: nuevas escenas seleccionables lateral550 y lateral550R (salida desde central, ambas bandas, línea de cuatro; si faltan roles requeridos se usa buildup). Pase inicial prescrito y ejecutado por el motor; recepción y decisiones posteriores reales, sin inyectar contactos ni resultados. No son tracking real. El ensayo 331 no cambia las reglas de segunda jugada; se verificaron contactos y continuidad a 2 s en ocho secuencias de saque largo.

### Contraste 0.549 y decisión 0.550

tests/lab_continuity_548.cjs: 36 secuencias, 32 de 8 s en ambas bandas, equipos, dos semillas y alturas medio/alto (actitudes auto/recuperar), cuatro de 12 s de saque corto; 304 s simulados, 69 comprobaciones PASS. En las 16 escenas laterales por motor (incluido pase inicial prescrito):

| Métrica | 0.538 | ensayo 0.548 |
|---|---:|---:|
| Recepción real de lateral | 16 | 16 |
| Avance >=4 / par superado | 16 / 16 | 16 / 16 |
| Atracción geométrica | 16 | 16 |
| Pases totales (ambos equipos) | 16 | 42 |
| Pérdidas totales (ambos equipos) | 0 | 20 |
| Recepciones etiquetadas de hombre libre | 0 | 0 |

El ensayo continuó 96 veces (reevaluaciones, no conducciones independientes) en 16 episodios, con avance máximo 5.005 unidades antes del fin del plan. La referencia también superó el par por otras decisiones, por lo que no se acredita beneficio incremental. Más pases y más pérdidas no prueban por sí solos inferioridad general (base puede retener demasiado); sin mejora del objetivo principal no se justifica promover. En los cuatro saques cortos de 12 s, ambos motores registraron por preset 10 pases y una pérdida; la única conducción del ensayo fue cancelada por seguridad tras 0.65 s. No se manipulan límites para obtener un resultado positivo.

**Decisión:** interfaz/laboratorio 0.550; motor predeterminado 0.538, modo 331 aislado en carry548 (selector avanzado «Ensayo 0.548 · continuidad de conducción»). Dos escenarios nuevos disponibles también en motor principal. Código 475d9a835c15b192195caac0b19f8b92cca92514, e9b875c279225037f68c24a5fbfa421e7175e34d, aislamiento 6c28b686ccdfcd40a65d24066a0a0b20281c8400. Suite comparativa 5976078a21174733ff81cd8a212c5be7541aa8d9, selector de prueba adaptado al aislamiento 734fe2614bf11b7b2a04850c3c9f4b62421d6209 (no repetida íntegramente tras renombrar preset). Suite tests/lab_second_550.cjs b4954185bc69f14df02f30ae8a3bf56b5ac3282a: 17 PASS, cuatro saques por preset, tres segundas trayectorias aéreas y tres recuperaciones retenidas a 2 s por preset; resultados idénticos. Después del aislamiento se repitieron 248+25+109=382 comprobaciones de portero, perfil y buildup 538, PASS. Total 468 comprobaciones de cinco suites, no escenarios independientes; DOM mínimo simulado. No validación Safari, despliegue Pages, partidos completos ni datos empíricos.

### Plan histórico del bloque 0.551–0.560 (resultados arriba)

Prioridad: no seguir ampliando la duración de conducción. Diagnosticar visibilidad de interiores (perfil y memoria), separación, altura y distancia útil en escenas laterales; distinguir falta real de compañero, fuera de cono visual, riesgo, preparación y tiempo de llegada. Proponer un ajuste mínimo de apoyo interior con seguridad y continuidad, conservando amplitud, equilibrio y órdenes. Añadir escena con rival que realmente cierre el pasillo y compañero liberado, comparar salidas reales de pase frente a conducción o giro, medir recepción y conservación posterior y no solo solicitud. Contrastar 0.538, carry548 y candidato aislado antes de promoción. Mantener el marco de inteligencia individual 0.500–0.599 y las etapas posteriores MP1–MP11; no tocar las entradas históricas.

## Entrega 0.533–0.540 · continuidad individual en iniciación

Motor 0.538 (commit 332ddf5209ad0a046b874c70a72feabbd86550cf), modo 330. No se toca la física base, las tres entradas históricas, ni se cambian parámetros de giro o tiempo de control. reference532 conserva exactamente el conjunto de modos previo; los presets no son archivos congelados. Las nuevas métricas outcomes538 solo están disponibles con 330; ausencia en referencias no equivale a cero.

| Versión | Resultado y límite |
|---|---|
| 0.533 | Medición de control completado y orientación real en recepción del lateral a altura del par. Dos recepciones autónomas con control completado y perfil abierto en el contraste. |
| 0.534 | Medir avance de 4 unidades y cruce relativo de 2 respecto al mismo par (excluye quien ya lo superaba en recepción). Se admite conducción desde perfil de costado si el pasillo sigue libre; locomoción original. No se observó avance ni cruce espontáneo en la muestra. |
| 0.535 | Selección de conexión interior desde central/lateral hacia medio con avance, distinta anchura, línea rival percibida superable y margen actual/proyectado. No se ha modificado escalonamiento de medios ni probado su mejora. |
| 0.536 | Observador de atracción: avance propio >=2, un rival inicialmente próximo reduce distancia relativa >=2 y se acerca al punto inicial del poseedor >=1.5. Proxy geométrico, no prueba causal; no fuerza conducción. Cero casos espontáneos. |
| 0.537 | Salida interior con espacio de receptor >=6 y ventaja de 2 sobre poseedor, filtros de visibilidad, perfil, riesgo, fuera de juego, disponibilidad temporal. Registra solicitudes y contactos por metadato de vuelo. Dos selecciones controladas positivas y contracasos; cero solicitudes espontáneas. Solicitud no equivale a lanzamiento ni recepción. |
| 0.538 | Registrar contacto de segundo balón también cuando termina el vuelo y queda suelto; tras ganarlo distinguir continuidad a 2 s, pérdida y censura. Dos contactos inyectados para prueba de contabilidad; no acredita mejora de disputa o llegada. |
| 0.539 | Contraste 24 secuencias de 10 s, semilla 13001, ambos equipos, tres configuraciones de altura/actitud (bajo/replegar, medio/auto, alto/recuperar), cuatro presets. |
| 0.540 | Auditoría documental y decisión de no promover todavía: se mantiene motor 0.538 como candidato. |

### Evidencia 0.539

| Preset | Pases | Pérdidas | Recepciones laterales (observador 328) | Solicitudes de conducción | Avance >=4 / par superado |
|---|---:|---:|---:|---:|---:|
| 0.520 | 23 | 3 | No disponible | No disponible | No disponible |
| 0.530 | 26 | 2 | 2 | 0 | 0 / 0 |
| 0.532 | 26 | 2 | 2 | 1 | 0 / 0 |
| 0.538 | 26 | 2 | 2 | 1 | 0 / 0 |

60 s por preset, 240 s simulados, no partidos completos. Ambas recepciones registradas en bloque medio. El candidato conserva resultados del preset 0.532 en esta muestra, no demuestra superioridad. tests/lab_buildup_538.cjs (8599d0ed514b521e46036567b467a8dbacd0c88b): 109 PASS (96 comprobaciones de etiqueta, modos, finitud y errores en 24 corridas, 12 de casos controlados, 1 de logs). Regresión de portero 248 PASS en candidato; 20/20 lanzamientos organizados, 7/10 largos con segunda trayectoria aérea observada. Regresión de perfil 25 PASS en reference532. Total 382 comprobaciones en tres suites, no escenarios independientes. DOM simulado; pendientes otras regresiones históricas, Safari, Pages, datos reales y partidos completos.

### Plan histórico del bloque 0.541–0.550 (resultados arriba)

No acumular más reglas sin activación comprobada. Primero diagnosticar la única solicitud de conducción que no logra progresar: tiempo hasta decisión siguiente, perfil real, destino aplicado, presión y pérdida/cambio de acción. Construir escena de salida lateral con pase desde central y alternativa interior, ambos perfiles de banda, ambos equipos, presiones progresivas y varias semillas; registrar contactos y acciones completas sin inyectar resultado. Evaluar ajuste mínimo de continuidad de conducción con revalidación de pasillo y opciones de pase, no forzar éxito. Medir escalonamiento y disponibilidad interior, atracción y liberación real, y continuidad tras segunda jugada en saques largos. Solo promover internamente con evidencia comparable. Mantener etapas MP1–MP11 y 0.500–0.599/0.600–0.699/0.700–0.799/0.800–1.0; no alterar la entrada pública.

## Auditoría 0.532 · perfil lateral y deuda de validación (6 diciembre 2026)

- Estado recuperado directamente del historial Git: 0.530 (modo 328) incorporado en a72ca2b42cb43ae49bf6e03bb4c046354c39b4f5; corrección de función duplicada y segunda jugada en 3e52152a70d9807c5faf4be147a7cdcf692587ef. Conserva estructura inicial en ventana de 7 s y hasta cuatro contactos, propone salidas interiores/exteriores, registra perfil, avance, superación del par y contacto de segundo balón. No acreditar efectividad sin pruebas. Las 248 comprobaciones anteriores corresponden a reference520, no al candidato 0.530.
- Hallazgo reproducido: el perfil 0.530 recortaba primero el ángulo entrante a 90 grados y después lo multiplicaba por 0.6. Un pase desde atrás quedaba fuera del hemisferio de recepción y la función devolvía null incluso en un caso lateral libre. Además, el perfil anticipado empleaba el balón en movimiento en lugar de la procedencia estable del pase.
- 0.531 (auditoría) y 0.532 (corrección): modo 329 solo en candidato principal, añade selección de perfil compatible con hemisferio de recepción, dirección de ataque y giro desde orientación actual. Conserva límites de percepción, espacio, incertidumbre y pasillo. En vuelo raso usa origen; al contacto se restringe a pases rasos del propio equipo. No modifica tiempo de control ni velocidad angular o locomoción. reference530 mantiene 328 sin 329; reference520 mantiene 327 sin 328/329. No promueve la entrada pública ni toca física base. Código 7c5fa64492613fe48574488e3f5e1a3f41b29309.
- tests/lab_profile_532.cjs (f50e63891c276481175fa190819dac00e09a298e): 25 comprobaciones PASS ejecutadas contra el HTML real con DOM mínimo y rival percibido controlado. Ambos sentidos: referencia 0.530 devuelve null, candidato 0.532 propone perfil de costado (90 grados); contracasos de bloqueo e incertidumbre rechazan la propuesta. Incluye arranque y compatibilidad de presets. No es validación de recepción dinámica, conducción, superación real del adversario, atracción de presión, partido ni Safari. La suite 0.520 se desacopla de la etiqueta principal y se inicia explícitamente en reference520 (e13bd0dd5ee4ed30a892bcf8aa75edd65d82268a); no repetida aquí. Restantes suites históricas: revisar etiquetas y ejecutar antes de promoción.
- Regresión del portero repetida expresamente sobre el **candidato 0.532**: 248 comprobaciones PASS (incluye las 44 de un ensayo parcial, no sumar ambas). 20 saques reales, cinco sistemas y ambos equipos, corto/largo; 20/20 lanzados con posiciones en destino y tipo de pase correcto; 7/10 largos produjeron segundo balón aéreo observado durante los cinco segundos posteriores. Seis secuencias adicionales de saque y seis cesiones con distribución, ambos lados y tres políticas. Se conservan las comprobaciones reglamentarias de fuera de juego y los estados finitos. La ejecución en candidato no certifica el resto de la física ni la calidad de la progresión. Reproducir con `node tests/lab_keeper_520.cjs --candidate`. Total de esta entrega: 273 comprobaciones de suites distintas (25 de perfil + 248 de portero), no 273 escenarios independientes.

### Orden histórico previsto para 0.533–0.540 (resultados arriba)

| Versión | Objetivo | Estado |
|---|---|---|
| 0.533 | Control orientado tras recepción real, respetando giro y tiempo de control | Pendiente |
| 0.534 | Medir avance y superación efectiva del extremo rival, no solo solicitud de conducción | Pendiente |
| 0.535 | Conexiones interiores desde central/lateral y escalonamiento de medios | Pendiente |
| 0.536 | Detectar atracción efectiva de presión sobre poseedor sin conducción forzada | Pendiente |
| 0.537 | Identificar hombre libre y aprovechar ventaja mediante pase seguro | Pendiente |
| 0.538 | Disputa, llegada y conservación de segunda jugada | Pendiente |
| 0.539 | Contrastar 0.520/0.530/0.532 y candidato final, ambos lados y presiones; ejecutar regresiones | Pendiente |
| 0.540 | Auditoría, decisión de promoción interna y documentación de límites | Pendiente |

No cerrar 0.531 (alineación dinámica con el par) por la inspección geométrica aislada; se mantiene como comprobación transversal de 0.533–0.539. Mantener el criterio original: primero comportamiento individual y percepción/decisión (0.500–0.599); luego táctica colectiva (0.600–0.699); validación integrada con tracking reservado (0.700–0.799); producto y compatibilidad (0.800–1.0); iOS tras estabilidad. La matriz MP1–MP11 y etapas A–C siguen vigentes. No usar nuevos números como sustituto de evidencias ni declarar cerrados los bloques.

## Entrega 0.520 · iniciación del juego desde portero (0.511–0.520)

Prioridad solicitada por el entrenador: corregir la falta de despliegue en saque de meta y cesión al portero. Modo 327 incorporado al motor principal. Referencia 0.510 preservada. Selector independiente por equipo: Corto, Largo o Automático. En automático se intenta salida corta si existe central accesible y con margen, de lo contrario se planifica el envío largo. Se conserva la excepción de fuera de juego del saque de meta y no se extiende a la cesión en juego abierto.
- Corto: centrales a ambos lados del portero; laterales/carrileros abiertos a altura del par rival dentro de límites de profundidad; medios escalonados; referencias altas y delantero profundo. Adaptado por roles a cinco sistemas, incluida línea de tres. Preparación antes del golpeo y mantenimiento de la estructura durante el pase. En cesión, inicio de la organización durante el viaje del balón y espera acotada tras recepción cuando existe margen; no garantiza que todos alcancen destino antes de golpeo en juego abierto bajo presión.
- Largo: referencia de caída, delantero como primer receptor previsto, compañeros cercanos a distintas alturas y equilibrio detrás; plan fijado antes del lanzamiento en saque de meta, conservado durante vuelo y disputa. Contacto aéreo puede generar segundo balón local sin convertir automáticamente el cabezazo en remate; resultado sujeto a disputa y ejecución. El equipo conserva destinos próximos durante la segunda trayectoria o balón suelto durante un intervalo limitado. No es un modelo de rebote físico calibrado.
- Nueva escena reproducible goalKick520, «Saque de meta · organización» dentro de Situaciones y semilla. Selector por equipo junto al sistema y actitud defensiva. El selector forma parte del contexto de auditoría, no se ha añadido persistencia en archivo de decisiones.
- Prueba tests/lab_keeper_520.cjs: 248 comprobaciones PASS, 20 saques (cinco sistemas, ambos equipos, corto/largo), 20/20 lanzados con posiciones de campo en destinos previstos y tipo de pase correcto; 7/10 largos generaron segundo balón aéreo observado durante los cinco segundos siguientes; seis secuencias adicionales de saque y seis cesiones con recepción y distribución real, ambos lados y tres políticas. En escenario automático de saque se escogió corto; en la cesión de prueba se escogió largo ante información percibida insuficiente. No interpretar como tasa general ni como validación empírica.
- Código: c5dc443025fd2ed53746b31621f785fd60dfc336, ff34257ef02439df0d8f3e7543be4781b2d26cb3; revisión de interfaz/auditoría 30e0f2ef40fa361a77e5e17e474014120c51003d posterior a prueba. Suite 85c9783cd534ccc56464f6008d0169d04cd33f09. Pruebas sobre motor real con DOM simulado; pendientes Safari, despliegue Pages, partidos completos y regresiones históricas tras este cambio. No se modifican las entradas históricas.
 
Bloque posterior 0.521–0.530 (histórico, validación incompleta): recepción del lateral a altura de par, perfil de recepción y superación efectiva de la primera línea, respuesta rival al corto/largo, temporización de la distribución, llegada y conservación de segunda jugada, contraste con 0.510 en diferentes niveles de presión. Mantener la física consolidada.

## Entrega 0.510 · primera etapa de inteligencia táctica individual (0.500–0.510)

- 0.500–0.504: arquitectura de observación de decisiones del poseedor en motores compartidos y juego libre. Conserva cascada original y registra contexto longitudinal (iniciación, zona media, finalización por distancia), espacio percibido, incertidumbre, mejor pase progresivo, mejor pase de seguridad y conducción propuesta por pos261Carry. Son alternativas locales filtradas, no enumeración exhaustiva de acciones. Riesgo/claridad de línea y espacio actual/proyectado a 0.5 s, distancia, fuera de juego percibido, disponibilidad temporal y coste angular. Reutiliza percepción y memoria originales, sin nuevos sorteos. Registra rama efectiva y si prepara golpeo, lanza, explora, mueve o espera. Exportación tacticalDecisions con hasta 2000 muestras y contador de descartes. La etiqueta scan describe estado de exploración, no mide mirada real; los contextos longitudinales no equivalen a todos los espacios de fase.
- 0.505–0.508: modo 326 optativo en tactical510. Después de recuperación, pared, salida de presión y progresión tras reciclaje, antes de conducción genérica, permite pase progresivo con al menos un escalón rival percibido, avance >=9, espacio >=6, riesgo <=2.5, perfil dentro del cono de golpeo y ventaja longitudinal >=4 frente a conducción disponible; o descarga no progresiva cuando no hay conducción/pase progresivo local, presión actual y proyectada <4, espacio receptor >=6, riesgo <=2 y perfil compatible. Excluye portero, defensas/pivote posicional, escaneo activo, cadena de reciclaje, finalización y zonas profundas. No agrega nueva política de giro, conserva la ya existente y mide sus decisiones. El conteo de escalones rivales es aproximación geométrica, no línea superada verificada. No se toca locomoción, golpeo, control, árbitro ni formación guiada. Contabilidad separada de solicitud, lanzamiento, recepción, intercepción, otro contacto, cancelación/censura, incluidos metadatos de preparación y rodadura.
- 0.509–0.510: 16 corridas libres de 15 s (240 s), ambos equipos, progression, supportEscape, trap y finish, semillas 13001–13004, base y ensayo. Por motor: 50 pases, 2 remates, 12 pérdidas; 172 decisiones; 13 con pase progresivo local, 45 con pase de seguridad, 67 con conducción candidata, 88 sin esas alternativas locales; 6 con incertidumbre >.75. Categorías solapadas salvo ausencia de las tres. 44 giros de salida de presión, 26 esperas de apoyo, 33 conducciones posicionales, 66 decisiones con estado de escaneo. Modo 326 no produjo intervención espontánea. Se comprobó en casos controlados espejo una elección real de chooseAction con percepción generada por el motor, lanzamiento y captura inyectada; no una recepción autónoma completa de ese caso. Contracasos de riesgo, incertidumbre, competencia de conducción, finalización y preparación angular. Mantener ensayo optativo; no atribuir mejora de juego.

**Prueba de neutralidad:** comparación con archivo auténtico del commit 0.499 `48c64ad79a1872adfa16d9a395c2c992c1e34c27`, no únicamente preset. Tres pares de 10 s (trap, progression, supportEscape), 50 muestras por escena. 150/150 muestras idénticas en posiciones, velocidades, perfiles, balón, poseedor, tipo de vuelo, velocidad de rodadura, marcador y recuentos. No demuestra neutralidad universal, pero protege la base probada.

Código `e0364fb2e44bd173fcea70b5b1b8bd485e431bc1`; nueva prueba tests/lab_tactical_510.cjs `59bbd4c3447947a12f80bd6e8fa48b0e03792b7a`: 94 PASS. Regresiones ejecutadas en esta entrega: 57+109+91+462 = 719 PASS; otras suites adaptadas a etiqueta 0.510, no repetidas aquí. Pruebas sobre motor real con DOM simulado. No validación Safari, despliegue Pages, partidos completos ni datos empíricos. La base 0.499 se conserva en su commit histórico, el preset consolidado actual tiene mismos modos.

Próximo bloque 0.511–0.520: aprovechar los registros para detectar por qué la prioridad original consume las alternativas antes de llegar al ensayo; distinguir falta real de opciones de problemas de visibilidad, coste de giro y seguridad. Crear situaciones reproducibles de decisiones contrapuestas, evaluar alternativas y consecuencias con pares de secuencias reales, refinar la política de giro/conservación frente a presión inmediata sin cambiar física y activar solo modificaciones verificadas.

## Entrega 0.499 · cierre de desarrollo físico-técnico (0.491–0.499)

- 0.491–0.493: inventario verificado de las cuatro entradas HTML. Los archivos históricos 0.148, 0.191 y 0.261 no se han modificado. Congelar 321, 323, 324 y 325 como ensayos voluntarios; no borrar sus referencias ni añadir modos al preset principal. Simplificar la validación repetida de compatibilidad mediante caché por identidad del conjunto de modos; reemplazar el conjunto al salir del híbrido (no mutarlo). No altera las decisiones físicas o tácticas. Corregir el observador de apoyos para no comparar saltos de destino entre muestras no consecutivas, ni contabilizar llegadas de una posesión interrumpida como si continuara. Exportar versión del observador y disponibilidad de auditoría explícita. No comparar como equivalentes métricas históricas de apoyo que cambian de definición.
- 0.494–0.495: cuatro corridas de 60 s, 4-3-3 contra 4-3-3, altura media y actitud auto, escena trap azul con semilla 13001 y supportEscape rojo con semilla 13002. Referencia coach294 y consolidado 0.499. Totales por motor:

| Indicador | coach294 | consolidado 0.499 |
|---|---:|---:|
| Pases | 52 | 57 |
| Remates | 2 | 2 |
| Pérdidas | 17 | 8 |
| Goles | 1 | 1 |
| Máxima velocidad de jugador muestreada (u/s) | 8 | 8 |

La auditoría avanzada no está disponible en coach294; no interpretar sus contadores nulos como cero. El preset coach294 comparte código del laboratorio, no es una copia congelada de la 0.294 histórica. No hay validación de superioridad general. Los tiempos de ejecución del harness varían entre 31.8 y 34.2 s por corrida de 60 s; no equivalen a FPS ni a rendimiento de Safari; no se ha medido mejora de CPU atribuible a la caché con benchmark A/B. 240 s de juego simulado, no partidos completos.
- 0.496–0.497: regresiones de cinco sistemas, altura/actitud de ambos equipos; comprobar transición libre/formación y restauración en ambos sentidos de posesión, posiciones, velocidades, balón, formación, modos y configuración defensiva; formato de guardado physical-0400 preservado. Validación de compatibilidad y sustitución del preset, incluidos casos duplicados y desconocidos. No se afirma reproducción exacta de estados arbitrarios en vuelo, ni persistencia completa de los flujos aleatorios, ni verificación del almacenamiento/descarga en navegador.
- 0.498–0.499: nueva suite tests/lab_closeout_499.cjs (510 PASS); once suites anteriores ejecutadas nuevamente (1385 PASS: 57+109+91+462+118+168+42+112+110+66+50). Total 1895 comprobaciones PASS en el motor real con DOM mínimo simulado. Una ejecución agrupada agotó tiempo; se repitieron las suites en bloques y se confirmaron resultados y actualización de etiquetas. Código `48c64ad79a1872adfa16d9a395c2c992c1e34c27`, suite de cierre `2604879002bd20ab99a44a584a284456029dbc58`. Las entradas históricas mantienen sus blobs previos. No promoción de index.html, no verificación de Pages, Safari, partido completo ni calibración real.

**Decisión de cierre:** se congela la base 0.499 para empezar la etapa 0.500–0.599 de inteligencia táctica individual. Cierre del ciclo de desarrollo, no certificación física ni de producto. Mantener la física y los controles, medir antes de modificar, priorizar las decisiones del poseedor (conducción, pase, giro, conservación, finalización) y las opciones de ayuda perceptibles; no continuar acumulando experimentos de apoyo 321/323/324/325 hasta tener un protocolo que evidencie activación y eficacia. Siguiente bloque 0.500–0.510: inventario de decisiones, jerarquía contextual, diagnóstico de elecciones y alternativas, escenarios comparables y regresiones. Conservar 0.499 como referencia de comportamiento al introducir el primer modo táctico nuevo.

## Entrega 0.490 · asignación base y recepción de apoyos (bloque 0.481–0.490)

- 0.481–0.484: modo 325 experimental. Opera dentro de selectAttackSupports, antes de asignar puestos, en vez de añadir otro destino a posteriori. Mantiene el filtro original de espacio de ayuda, exclusión de portero/defensas y roles de finalización. Busca pareja visible y viable a distinta altura dentro de elegibles, conserva pareja útil, prioriza conservar incumbentes; protege equilibrio previo, amplitud, cobertura y órdenes en los candidatos. No cambia la definición de espacios de fase ni relaja los filtros de seguridad. Pruebas controladas de sustitución, conservación y protección del equilibrio en ambas direcciones.
- 0.485: nueva situación sintética seleccionable supportEscape (Presión lateral · seguridad y continuidad), con poseedor lateral, interiores escalonados, tres rivales cercanos y referencia abierta en lado débil. Recolocación inicial mediante mecanismo existente; no datos reales ni equivalencia específica de roles para todos los sistemas.
- 0.486–0.487: observador común de llegada a un destino de apoyo (distancia inicial >=2 y llegada a menos de 1 unidad del destino guardado; reinicio si cambia más de 3), lanzamientos a receptores asignados y desenlace del contacto (destinatario, intercepción, otro compañero o censura/pendiente); conserva identidad del pase durante rodadura. No prueba intención, calidad técnica ni continuidad posterior causal. Exportación supportCoordination.assignment y pendingPass. La llegada se comprueba por coordenadas del jugador, no por una propuesta; el destino puede haber cambiado dentro de la tolerancia. Prueba de llegada con coordenada controlada y de golpeo/captura con contacto inyectado.
- 0.488–0.489: 12 corridas de 20 s, dos presets, tres escenas (supportEscape, trap, circulation), ambos equipos, semillas 13001–13003, sistema por defecto. 240 s simulados. Resultados idénticos por motor: 54 pases, 0 tiros, 15 pérdidas, 306 muestras, 35 con dos apoyos disponibles, 22 triángulos, 1 seguridad/continuidad simultáneas, 4 llegadas registradas, 17 pases dirigidos a apoyo, 12 recibidos por destinatario, 1 intercepción, 1 otro compañero y 3 pendientes al finalizar las corridas; 6 cambios de lado, 4 progresiones posteriores según observador geométrico. No implica mejora respecto al bloque previo porque escenarios y duración difieren.
- Diagnóstico 325: 7389 evaluaciones, 939 fuera de contexto, 731 dos opciones útiles sin necesidad de cambio, 5703 sin pareja viable, 16 parejas correctas conservadas, 0 reasignaciones espontáneas. Modo 325 no mejora los resultados medidos. Se mantiene aislado en assign490; consolidado conserva modos de 0.460–0.480. Los ensayos 321, 323, 324 y 325 permanecen disponibles para trazabilidad, no incorporados a política predeterminada. Se recomienda congelar su expansión y auditar duplicaciones antes de decidir retirada.
- 0.490: integración de observación y escenario, sin promoción de rutas públicas antiguas.

Código: `bf6ac9ca53610ff416edfa397d7ec0a7f28035ae`. Nueva suite `tests/lab_assignment_490.cjs` (`58cb3dbb26ca7a4b8b78315d06a21576406ceded`): 50 PASS. Regresión 0.480: 66 PASS (`f9acb01fdce8b6e73a5a1eda6b134169177c7089`). Otras suites: etiquetas actualizadas, no repetidas aquí. DOM mínimo simulado; pendientes navegador, partidos completos y validación real.

Próximo bloque 0.491–0.499 (cierre de etapa, no presunción de validación): inventario de modos y redundancias; congelar ensayos sin evidencia; contraste con coach294, regresiones completas, comprobación de controles de altura y actitud defensiva, guardado/restauración y formación/libre; evaluar estabilidad en secuencias largas, coste del observador, limitaciones y plan de consolidación para 0.500. No eliminar referencias ni promover sin pruebas.

## Entrega 0.480 · reajuste selectivo de apoyos (bloque 0.471–0.480)

- 0.471: diagnóstico de los motivos de no activación de la pareja 323, con categorías excluyentes por evaluación: contexto, percepción, presión insuficiente, salida existente, roles insuficientes, geometría/seguridad y mejora insuficiente. Exportación en supportCoordination.diagnostic.
- 0.472–0.475: modo 324 (repair480 optativo). Exige exactamente uno de los apoyos asignados disponible por jlVisiblePass; conserva ese apoyo sin sobrescribir su destino y propone solo al otro interior una posición a distinta altura y ángulo, con filtros de espacio, visibilidad, riesgo, fuera de juego, separación, prioridades y órdenes. Mantiene plan 0.65 s si sigue válido. No modifica la orientación ni crea una nueva coordinación específica exterior. Pruebas espejo de selección, conservación del destino de referencia, reutilización e invalidación por bloqueo. El destino del apoyo útil sigue sujeto a las reglas normales del motor.
- 0.476–0.479: ampliar contraste a escenas existentes trap, flank y circulation, ambos equipos, semillas 13001–13003, 15 s por corrida, tres presets. No se crea una nueva escena de interfaz ni se valida una cadena completa específica del reajuste. 18 corridas/270 s. Cada motor registra 40 pases, 4 tiros, 15 pérdidas, 3 cambios de lado completos, 0 progresiones posteriores, 229 muestras de apoyo, 55 con exactamente un apoyo disponible, 36 con dos, 17 triángulos y 1 con seguridad/continuidad simultáneas. Ninguno de los dos ensayos se activó espontáneamente.
- Diagnóstico de 323: 9804 evaluaciones, 7462 fuera de contexto, 1871 sin condición de presión/circulación, 47 con salida existente, 269 sin dos roles elegibles y 155 sin pareja geométrica/segura; 0 propuestas aceptadas. Son pasos temporales, no episodios independientes. 324: 9804 evaluaciones, 0 planes espontáneos. Igualdad de resultados no acredita eficacia.
- 0.480: preservar política principal y mantener ambos ensayos separados. El objetivo prioritario es ahora diseñar escenarios de activación real y reducir restricciones redundantes sin eliminar seguridad, no continuar acumulando versiones sin evidencia.

Código: `bced0391fe14eedeb3c84649171b41ec9b986674`. Prueba `tests/lab_repair_480.cjs` (`ce621aae59e72b9f631c2a2f38bd031b381ad7f3`): 66 PASS; regresión 0.470: 110 PASS (`269880fbbdd115d14472a2b75c99287690db33b8`). Otras suites: etiquetas de inicio actualizadas, no repetidas aquí. Pruebas del motor con DOM mínimo simulado; pendientes Safari, partidos completos, calibración real. No promoción de entradas históricas.

Próximo bloque 0.481–0.490: distinguir restricciones estructurales de seguridad, crear escena reproducible con activación durante juego real, medir llegada del apoyo y recepción posterior, contrastar restricciones de rol y tiempo de desplazamiento; evaluar si conviene abandonar 323/324 y mejorar directamente la asignación base de apoyos. Antes de cerrar 0.499, auditoría de regresión física, selectores defensivos, interfaz y comparación prolongada con 0.294.

## Entrega 0.470 · estabilidad y coordinación de apoyos (bloque 0.461–0.470)

- 0.461: observador común de apoyos en libre, exportado en supportCoordination. Muestreo nominal de 0.2 s, contabiliza los dos apoyos asignados (no todos los receptores), ambos disponibles mediante jlVisiblePass, triángulos con distancias 6–22, separación >=7 y ángulo 36–144 grados, y escalones de seguridad y continuidad (profundidades <=-3 y >=3). Cambios de asignación o salto de destino >4 entre muestras del mismo poseedor; puede haber huecos entre muestras. Son descriptores, no causas demostradas ni medidas empíricas.
- 0.462–0.467: modo 323 optativo, selecciona dos interiores ya asignados a apoyo. Uno retrasado y otro adelantado, en dirección de circulación, con líneas visibles y mejora conjunta de riesgo sobre destinos base. Mantiene plan hasta 0.65 s si sigue válido; revisa restricciones en cada evaluación, invalida cuando desaparecen condiciones, no altera posición instantánea ni orientación corporal. Respeta equilibrio, amplitud, fuera de juego, bloqueo y órdenes. No modifica apoyos existentes si el poseedor ya tiene salida. Se comprueba selección, roles, reutilización e invalidación en casos espejo con observaciones controladas.
- 0.468: proteger roles anchos y prioridades de equilibrio en ajuste; no prueba de preservación global de anchura real.
- 0.469–0.470: 30 secuencias de 8 segundos, cinco sistemas, ambos equipos, mismas semillas y escena trap que 0.460. Tres configuraciones. Resultados:

| Indicador | Consolidado 0.470 (modos 0.460) | support460 | pair470 |
|---|---:|---:|---:|
| Pases | 51 | 57 | 51 |
| Tiros | 1 | 0 | 1 |
| Pérdidas | 17 | 24 | 17 |
| Muestras de apoyos | 212 | 234 | 212 |
| Dos apoyos disponibles | 27 | 25 | 27 |
| Triángulos disponibles | 10 | 7 | 10 |
| Seguridad y continuidad simultáneas | 0 | 0 | 0 |
| Cambios de asignación | 17 | 20 | 17 |
| Saltos de destino >4 | 57 | 72 | 57 |
| Cambios de lado completos | 2 | 0 | 2 |
| Planes de pareja 323 en libre | 0 | 0 | 0 |

El ensayo 321 muestra más cambios y saltos de destino, menos disponibilidad relativa y más pérdidas; no prueba que la inestabilidad cause todas las pérdidas. El modo 323 no se activó espontáneamente en esta muestra, por lo que la igualdad de resultados no avala su eficacia. Se conserva aislado en pair470, con las mismas reglas principales de 0.460 en consolidado. No promover la entrada pública.

Código: `8bcd86ec131f7021b960d7a4f81841151cec3fc3`. Prueba `tests/lab_pair_470.cjs` (`5e7c059cb46a406b56d6f4fd8254110a9513640a`): 110 PASS, incluye contracasos geométricos y selección real de pareja con memoria controlada en ambas direcciones. Primer escenario positivo de prueba no cumplía todas las condiciones; se sustituyó por un caso reproducible. Regresión 0.460: 112 PASS (`d4d59b7f38b86bfd7cfe07aeb3444a309f1e3f2e`). Otras suites: etiquetas de inicio actualizadas, no repetidas aquí. DOM mínimo, no Safari ni partidos completos. Distancias en unidades internas. No acreditar mejora de juego en 0.470 principal.

Siguiente bloque 0.471–0.480: detectar motivos concretos de no activación de 323 (roles, percepción, reserva, geometría, mejora requerida), ensayar reajuste de un apoyo manteniendo al otro si ya es útil, preparar escenas de presión lateral con apoyo interior y ancho, validar contactos reales y retención, ampliar semillas/duración y decidir promoción solo con resultados comparables.

## Entrega 0.460 · diagnóstico comparable, apoyo local y progresión (bloque 0.451–0.460)

- 0.451: observador común a motores compartidos en libre, exportado en comparableCirculation. Inicio en contacto de pase raso desde origen lateral (>=12 unidades del centro), no progresivo (<=3 unidades) y receptor más interior; plazo de 9 s desde primer contacto y hasta cuatro contactos. Llegada al lado contrario exige desplazamiento lateral >=24 y alcanzar 8 unidades más allá del centro. Progresión posterior: avance >=5 unidades de un poseedor o receptor del mismo equipo dentro de 3 s. Es descriptor geométrico retrospectivo, no intención táctica ni medición validada. Incluye origen del pase antes de rodadura. Razones solapadas sobre candidatos conocidos: geometría, visibilidad/memoria, distancia, fuera de juego, riesgo/claridad de línea, espacio receptor, cooldown, incertidumbre, perfil (coste de giro, no rechazo por sí solo), jugador visitado. No sumar razones como posesiones.
- 0.452–0.456: modo 321 propone un único destino interior de seguridad ante presión, si no hay salida existente. Distancias acotadas (12 desde jugador, 10 desde destino original), separación, percepción propia del apoyo, carril y espacio. Respeta bloqueos, equilibrio, roles anchos, cobertura y órdenes. No implementa un triángulo coordinado de tres ni nueva regla de perfil; quedan pendientes. Ensayo voluntario support460, no activado por defecto por resultados desfavorables.
- 0.457: conservar jugadores de amplitud fuera del ajuste; no nuevo mecanismo de amplitud colectiva.
- 0.458: modo 322 en libre, tras contacto que completa cadena activa de reciclaje, permite priorizar pase visible de avance >=6 o conducción existente si espacio y percepción lo permiten. No sustituye finalización, salida de presión previa ni recuperación. Una propuesta espontánea, sin avance posterior verificado por observador.
- 0.459–0.460: comparación de tres presets, cinco sistemas en ambos equipos, una semilla por sistema, situación trap, 8 s cada corrida: 30 secuencias/240 s. Resultado:

| Indicador | reference450 | consolidado 0.460 | support460 |
|---|---:|---:|---:|
| Pases | 51 | 51 | 57 |
| Tiros | 1 | 1 | 0 |
| Pérdidas | 17 | 17 | 24 |
| Inicios de secuencia (observador común) | 11 | 11 | 10 |
| Cambios de lado completos | 2 | 2 | 0 |
| Progresiones posteriores observadas | 0 | 0 | 0 |

Por ello se aísla 321 del candidato; 162 propuestas por paso del motor no equivalen a 162 apoyos eficaces. 322 se mantiene como candidato acotado sin afirmar superioridad. Rechazo de línea: 447 de 631 lecturas de candidatos en referencia450/consolidado, razones solapadas y perfiles 430; no implican 447 pases fallidos. Muestra reducida; no concluir causalidad general. No promover entrada histórica.

Código: `38e116dcc3c881151520fdaa9952e447fe10362b`, selección conservadora y origen rodadura `2d987452aba4ff40e6418fba64e7c4e54e2fbf3b`. Prueba `tests/lab_support_460.cjs` actualizada en `6a98aa09f96b530cd618b71451536ab1e3108ae0`: 112 PASS; regresión 0.450: 42 PASS (fijada a reference450 en `f40ff527a68828820744762d1fe6bec30242504b`). Otras suites: etiquetas de inicio actualizadas, no ejecutadas en esta entrega. DOM simulado; pendientes navegador, partido completo, calibración real, evaluación espacial de triángulos y apoyos.

Siguiente bloque 0.461–0.470: aislar por qué el modo 321 degrada la posesión (selección, estabilidad temporal, separación y bloqueo); ensayar coordinación de dos apoyos con histéresis y conservación de equilibrio/amplitud, medir disponibilidad real de línea y recepción, ampliar semillas y duraciones, conservar solo mejoras contrastadas.

## Entrega 0.450 · diagnóstico y continuidad de la circulación (bloque 0.441–0.450)

Modo 320, activo solo en simulación libre de la candidata. Se conservan las reglas de percepción, seguridad, golpeo y control previas. No se crea una nueva coordinación espacial de los apoyos ni una regla específica de progresión tras alcanzar el lado débil; quedan pendientes.
- 0.441–0.443: contadores de lecturas con/sin candidato visible, con/sin pase que supera los filtros, giros solicitados, pases solicitados frente a lanzados. Son lecturas repetidas, no posesiones independientes; no atribuyen la falta de pase a una causa única.
- 0.444–0.447: conservar objetivo lateral y origen de la secuencia durante un máximo de nueve segundos y cuatro contactos de pase, con enlaces hacia el lado objetivo, sin elegir jugadores ya utilizados; continuar si recibe un compañero aunque no sea el destinatario. Conservar metadatos cuando el balón sigue rodando. Invalidar al terminar, perder balón o interrumpir; no forzar pases ocultos ni ignorar filtros de riesgo. No altera los destinos sin balón.
- 0.448: reconocer llegada mediante contacto real al lado contrario (avance lateral acumulado >=24 unidades internas y al menos ocho más allá del eje), no por solicitud de pase. Pendiente regla de progresión específica posterior.
- 0.449–0.450: prueba de tres enlaces espejo usando golpeos y capturas reales con contacto inyectado; contracaso de intercepción; ocho secuencias libres de 15 segundos (dos semillas, ambos equipos, dos motores, situación trap). Resultados: 34 pases, 2 tiros, 13 pérdidas por motor. En candidata: 30 lecturas, 25 sin opción que supera filtros y 5 con opción, 21 solicitudes de escaneo, 5 pases solicitados/lanzados/recibidos; una cadena llegó al lado contrario, dos terminaron por pérdida/intercepción después de contacto y una censurada. La referencia 0.440 carece de estos nuevos contadores; no inferir que registró cero cambios de lado ni superioridad. Queda por comparar con la misma definición aplicada a ambas y comprobar la progresión posterior.

Código comprobado en GitHub: blob `6358ccf85126dc754e320b9144dade0cfd2a3e83`; corrección de metadatos `b4fa06a4f09c45a3f15b9b7cd5ef1107c066ccbc`. Nueva prueba `tests/lab_recycle_450.cjs` (`4def7b363a790881c8be28e78dbb8d4efa94920b`): 42 PASS después de corrección; regresión 0.440: 168 PASS. Las otras suites se han fijado a sus presets históricos y no se han vuelto a ejecutar todas en esta entrega. Una llamada agotó tiempo tras guardar el motor; lectura posterior confirmó la escritura. Pruebas sobre HTML real con DOM mínimo simulado; no partido completo, navegador ni validación empírica.

Siguiente bloque 0.451–0.460: aplicar observador de cadenas idéntico a referencias sin alterar decisiones, separar motivos de rechazo por línea, distancia, presión, incertidumbre, disponibilidad temporal y perfil; introducir propuesta local de apoyo de seguridad/interior sin desplazar equilibrio, validar progresión tras cambio de lado y contrastar más semillas/sistemas. No promover aún.

## Entrega conjunta 0.431–0.440 · continuidad y salida de presión

- 0.431–0.432: etiqueta de corredor de continuidad visible en la recepción, con velocidad >=2, orientación compatible, componente hacia portería rival, espacio y trayectoria en la oposición percibida actual y proyectada. Incertidumbre máxima .45. No equivale a demostrar que una parada sea necesaria o innecesaria.
- 0.433–0.435: modo 317, frenado al 25% del normal mientras siga siendo aplicable el corredor y no haya recuperación reciente, golpeo ni acción técnica en curso; se mantiene control, límites y giro gradual; proyección breve del destino. Modo 319, alternativa de conducción de cuatro unidades al principio de la posesión, solo si no existe pase progresivo visible adecuado, fuera de últimos 30, sin escaneo ni secuencia de circulación activa; no se usa en modo guiado. No simula separación pie-balón.
- 0.436–0.438: modo 318, extiende la lógica ya existente de giro y apoyo de seguridad a corredores laterales de medio campo bajo presión y permite continuar una circulación iniciada hasta distancia 65 de portería, antes limitada a 48. No fuerza pases a compañeros ocultos ni cambia los filtros de seguridad. Prueba específica confirma propuesta de pase lateral tras reciclar más allá del límite previo, no un cambio de lado completado.
- 0.439: 36 secuencias de diez segundos (tres semillas, tres situaciones, ambos equipos, dos motores) y contracasos espejo. Resultados agregados:

| Indicador | 0.430 | 0.440 |
|---|---:|---:|
| Pases | 94 | 100 |
| Tiros | 5 | 5 |
| Pérdidas | 43 | 45 |
| Episodios cerrados | 69 | 71 |
| Corredores visibles en recepción | 9 | 10 |
| Paradas tras recibir en movimiento | 43 | 46 |
| Paradas con corredor identificado en recepción | 0 | 0 |
| Siguiente pase >=5 unidades de avance | 4 | 6 |
| Salidas de presión | 5 | 5 |
| Cambios de lado | 0 | 0 |

El modo 317 produjo 200 propuestas por paso temporal, no 200 recepciones exitosas. Modo 319 no se activó en juego libre de esta muestra, pero pasó casos de selección, presión proyectada y prioridad de pase. El modo 318 se verificó en contracasos de propuesta, sin evidencia de cambios de lado completados. La muestra no permite concluir que la nueva candidata sea superior ni que las paradas sean errores. Mantener experimental y referencia seleccionable.

- 0.440: integración en candidato con 0.430 como referencia, sin promoción de entradas históricas.

Código: `c2f69e57af049ea4936b7ed05f5f17a1f1058c51`; prueba `tests/lab_continuity_440.cjs` (`fefdf90ba44a387322c8842b3ba206bd25018c5b`), 168 comprobaciones PASS. Regresiones 118, 462 y 91 ejecutadas antes de guardar sus actualizaciones de etiquetas/presets; la llamada agrupada agotó su tiempo después de guardar esas tres actualizaciones, y se verificó su presencia en GitHub. Las restantes 109 y 57 PASS en llamada separada. Total 1005 comprobaciones si se cuentan todas las suites. DOM mínimo simulado; no partido completo, Safari ni calibración real.

Próximo bloque 0.441–0.450: ampliar escenas de recepción con carrera y presión que cambia durante control, evaluar pares de ejecución con contacto completo, instrumentar activación por episodio, e investigar falta de cambios de orientación (identificar eslabón que falla: percepción, disponibilidad del apoyo, giro, ejecución o recepción). Priorizar diagnóstico y contracasos antes de aumentar agresividad.

## Entrega conjunta 0.421–0.430 · secuencias técnicas y elegibilidad

- 0.421: botón de exportación JSON independiente dentro de Fase Tracking; esquema fase-manager-technical-audit-v1; contexto, resumen, hasta 2000 episodios finalizados, episodio pendiente y contador de descartes. Descarga del navegador pendiente de prueba visual.
- 0.422–0.424: clasificación de recepción por origen y presión retrospectiva (menos de 3, 3 a menos de 6, 6 o más unidades), velocidad de contacto y del jugador, error angular, duración y resultado del control. Indicador de parada: velocidad inicial >=2 y final <0.5 al completar control; no establece que fuera innecesaria ni demuestra control orientado exitoso.
- 0.425–0.427: episodio desde recepción hasta siguiente pase y su contacto, tiro, pérdida, dos segundos sin golpeo o censura. Avance y distancia del poseedor se miden hasta golpeo, no durante su movimiento sin balón posterior. Resultado del pase: conservación, avance, cambio de lado (>=24 unidades y cruce del eje lateral), salida de presión aproximada (receptor inicial con rival a <3 y siguiente receptor sin rival a <5). Son descriptores, no prueba de intención, progresión táctica ni ruptura de línea. Cambios de contexto e interrupciones cierran el episodio; pendientes explícitos.
- 0.428: comparación de referencia420 frente a consolidado, 3 semillas (73, 13001, 25003), 3 situaciones (trap, progression, flank), 10 segundos por corrida, azul en posesión inicial. 18 corridas, 180 segundos simulados. Las 9 parejas coinciden en recuentos: por motor, 45 pases, 2 tiros, 23 pérdidas, 30 episodios cerrados, 19 paradas tras recepción en movimiento, 1 pase siguiente con avance >=5 unidades, 3 salidas de presión según el descriptor y 0 cambios de lado. No mejora observable en esta muestra.
- 0.429: corrección acotada del contacto con balón que ya dejó de rodar. El camino de captura de balón parado ignoraba cooldown y otorgaba radio de 2.2 también al contrario; ahora filtra elegibilidad, mantiene radios 2.2/1.65 como en rodadura, y selecciona contacto elegible más cercano. Activable por modo 316, incluido en candidata. Contracasos espejo comprueban rival elegible frente a jugador en cooldown, radio y expulsado. No se modifica la asignación del recuperador ni se altera física de pase.
- 0.430: consolidar candidata con referencia 0.420 seleccionable; no promover otras entradas.

Código: `e2d298264bedaf1bad18c6c96811ae1ed6a3a382` y corrección de medición `57925d99cc81aa99766c5b9c38832712b70a40e4`. Nueva prueba `tests/lab_sequences_430.cjs` (`a5e27721c12eea98ed7e4a69dfd754c9e191e497`): 118 comprobaciones PASS. Regresiones previas 462+91+109+57 PASS (presets históricos fijados en `d398b264530096105fe7fba9a3dbe0b0d6e88119` y `c34fecb1276d5893f87910d5b5bafc7182a3d7c3`). Total 837. Un primer intento de prueba falló por etiqueta de versión desactualizada antes de guardar el cambio; corregido y repetido. DOM mínimo simulado; no partido completo, Safari, descarga real, validación empírica ni prueba de neutralidad total de la instrumentación. No afirmar que las 19 paradas sean errores: necesitan contexto y contracasos. La nueva regla pasó pruebas de selección, sin efecto demostrado en las corridas.

Próximo bloque propuesto 0.431–0.440: aislar paradas de recepción con corredor visible y presión baja frente a paradas necesarias; probar contracasos y ambos equipos; evaluar ajustes acotados de continuidad sin anular control, salida de seguridad ni orden del entrenador; contrastar más secuencias de salida de presión y cambio de lado. No activar correcciones sin evidencia de la condición y conservar referencia.

## Entrega conjunta 0.411–0.420 · auditoría físico-técnica

Se conserva la política de decisión y la física de 0.410. Se añade medición descriptiva por equipo en los motores compartidos, no usada por los jugadores ni por las secuencias aleatorias. El panel de Fase Tracking muestra un resumen; los contadores completos están disponibles en fmAuditSnapshot dentro del motor. Las unidades son internas, no metros calibrados. La presión es una etiqueta retrospectiva (rival a menos de 3 unidades), no información nueva para decidir.

- 0.411–0.413: recepciones, interceptaciones, presión, velocidad de contacto, duración prevista y desenlace del control (completado, perdido, censurado o pendiente), distancia de continuidad.
- 0.414: distinguir elegibilidad del primer toque y lanzamiento registrado de la devolución directa (ventana de 1/60 s) o preparada. No equivale a una combinación completada ni a una tasa de éxito.
- 0.415–0.416: tiempo y distancia de conducción, pasos con reducción por giro, rodadura y contactos/intercepciones tras rodadura.
- 0.417–0.419: pruebas de los cinco sistemas, ambos equipos, aplicación de selectores alto/medio/bajo y actitud, conservación de posiciones y modos al entrar en formación, restaurar y volver a libre. No prueba visual ni validación táctica de cada sistema.
- 0.420: 10 secuencias de 10 s y 3 de 30 s; contraste exploratorio de la misma escena de presión, semilla 13001, 4-3-3, bloque medio y actitud auto. La referencia 0.294 no dispone de los contadores nuevos porque no es un motor compartido; se comparan solo pases, tiros y pérdidas.

| Referencia | Pases | Tiros | Pérdidas | Recepciones registradas |
|---|---:|---:|---:|---:|
| 0.294 | 15 | 2 | 2 | No disponible |
| 0.404 | 14 | 2 | 4 | 12 |
| 0.420 | 15 | 2 | 3 | 14 |

La distancia acumulada durante los controles en movimiento fue 1.003 unidades en 0.404 y 2.247 en 0.420 en esa única secuencia. No atribuir causalidad ni superioridad a una muestra. Hubo un contacto de rodadura espontáneo en las secuencias de 10 s; se añadieron casos controlados espejo de captura de rodadura y lanzamiento de pared. No se ha comprobado una pared autónoma completa.

Código: `cd206f66e2703b33ef58b5c92293fce97ae361d4`. Prueba reproducible `tests/lab_audit_420.cjs` (`b1b1d1ac993b43842ad1d1a93f104a381899bd2e`): 462 comprobaciones PASS; regresiones 91+109+57 PASS (test 0.410 actualizado únicamente en etiqueta `f9757aa22d1836fa93733b205dbeb4fd8483ea99`). Total 719 comprobaciones. Ejecución real del script con DOM mínimo simulado; no partido completo, navegador, tacto ni validación empírica. Dos intentos de construir la prueba extendida tuvieron errores sintácticos del propio arnés, resueltos antes de guardar y ejecutar la prueba definitiva. Entradas históricas intactas.

Próximo bloque propuesto 0.421–0.430: exportación y segmentación reproducible de indicadores, control de censura y presión, contraste por semillas y por escenarios, validación de secuencias de pase-control-progresión, y revisión de posibles paradas de recepción y salida de presión. Mantener el candidato separado hasta la puerta de promoción.

## Entrega conjunta 0.405–0.410 · continuidad, primer toque y conducción

- 0.405: conservar parte de la velocidad de recepción cuando el corredor observado, la orientación y la distancia permiten seguir moviéndose (312). Reduce la frenada al 55% de la habitual bajo esas condiciones; una proyección breve evita cancelar inmediatamente el movimiento por un destino de conducción estático. No activa una carrera cuando está parado ni sustituye una acción técnica en curso.
- 0.406: exigir continuidad adelantada visible y libre antes de adoptar el perfil receptor experimental (313).
- 0.407: activar comprobación de velocidad real de contacto (308) y hacer coincidir el cono del primer toque con el de golpeo efectivo (315); si supera 60 grados, exige controlar primero. Aplicado a las combinaciones guiadas existentes, no a todas las decisiones autónomas.
- 0.408: activar factor contextual de velocidad con balón (310); conserva ritmo más alto con espacio, menor con presión y valor conservador ante incertidumbre.
- 0.409: moderar la velocidad deseada en cambios pronunciados de dirección según la velocidad actual (314); conserva aceleración/frenada y no gira instantáneamente.
- 0.410: integrar estos modos en una candidata y comprobar compatibilidad de modos compartidos y pruebas. Las referencias 0.404 y 0.401 siguen accesibles; no cambiar entradas históricas ni coeficiente de rodadura.

Código: `faa66d4b9ae2cfb3dee90e6bdd1f1f4265b8213c`. Regresión nueva `tests/lab_physical_410.cjs` (`dad04989d275d168777092abaaf9b32bc915b3c8`), 91 comprobaciones PASS; incluye casos espejo de frenado, presión, incertidumbre, giro y elegibilidad del primer toque, y 16 secuencias de cuatro segundos (cuatro situaciones, dos equipos, dos presets, semilla 13001). Los recuentos de pases, tiros y pérdidas coincidieron en las ocho parejas. Regresiones previas: 109/109 de 0.404 (fijada al preset histórico mediante `c2f60ae162865cc23c48d4e8afcd90dcadc72189`) y 57/57 de 0.401. Total 257 comprobaciones, no partidos. Pruebas ejecutadas en V8 sobre HTML real con DOM mínimo simulado; no se ejercita el layout real. No se acredita superioridad, ni que cada regla haya producido un resultado de juego en las secuencias. No hay prueba de partido completo, Safari ni calibración real.

Siguiente bloque propuesto: 0.411–0.420, instrumentar activación y resultado de cada regla, medir continuidad de la recepción, secuencias de primer toque/recepción interceptada, conducción tras cambio de orientación y contrastes contra 0.294/0.404 en ambos equipos y cinco sistemas, verificar controles defensivos y modos guiados, y realizar prueba prolongada antes de ampliar el repertorio. No promover aún a la entrada histórica.

## Entrega conjunta 0.402–0.404 · rodadura, control y perfil receptor

- 0.402: activa anticipación acotada del recuperador asignado ante balón en rodadura (305); incorpora el último intervalo fraccionario al buscar el punto de detención alcanzable. Respeta percepción, cooldown, horizonte y límites del campo. No cambia quién debe recuperar ni el frenado del balón.
- 0.403: activa el coste de controlar pases según velocidad de contacto (307); estima velocidad en el punto de contacto del tramo barrido, no al final del paso temporal. Sin cambios en el coeficiente de frenado ni en las reglas arbitrales.
- 0.404: incorpora las variantes 174/224 de perfil antes y después del contacto, incluyendo la recepción de un balón en rodadura. Conserva el giro progresivo, la oposición percibida y la intensidad del pase. No implica control orientado exitoso ni superioridad táctica demostrada.
- La candidata experimental inicia con estos modos; referencia 0.401 seleccionable, entradas históricas intactas. Se conserva el formato de guardado y la selección táctica.

Código: `ce163add1e2e68053cee74a8a8049bfae4f1bc0f`. Prueba: `tests/lab_reception_block.cjs`, commit `0226969d3a0c620eb5fea2e0cacff4fc40e42d1d`. Ejecutada sobre el HTML real con DOM mínimo simulado: 109 comprobaciones PASS, 12 secuencias de tres segundos (tres situaciones, dos equipos, dos presets; semilla 13001). Los recuentos de pases, tiros y pérdidas coincidieron entre los presets en esas seis parejas. El perfil previo se consultó 689 veces en la candidata; no hubo oportunidades de rodadura en esas secuencias, por lo que la anticipación se probó aparte en casos espejo, con cooldown, distancia y frenado. Pendiente comprobar interceptaciones en rodadura en secuencias de juego, efectividad del perfil y controles, regresión global, navegador/Safari y validación externa. No promover la candidata a la entrada histórica.

Siguiente: 0.405 continuidad de movimiento tras control; 0.406 revisión de perfil previo; 0.407 primer toque; 0.408 ritmo de conducción; 0.409 cambio de dirección; 0.410 auditoría de bloque. No se declaran ejecutados.

## Entrega 0.401 · corrección físico-técnica

El pase al espacio guiado calculaba el punto de encuentro con un tiempo de vuelo normal aunque la intensidad seleccionada cambiara el vuelo. Se transmite ahora la potencia normalizada (0.8/1/1.2) al cálculo iterativo y a la ejecución, se actualiza la descripción al cambiar el selector y se conserva la intensidad normal en acciones autónomas y motores históricos. No se toca el modelo de fricción, las posiciones tácticas ni el esquema de guardado physical-0400. Límite de anticipación de 1.2 s conservado.

Commit del código: `9fe3ecd1e07c475a151e789aa54497fb4d453bf5`. Prueba reproducible: `node tests/lab_through_pass_power.cjs` (commit `5af6eb8d349764c313fbab91bd4f5f9d17a8f977`). El script se ejecutó en V8 con acceso al HTML recuperado y adaptadores de filesystem/DOM y tiempo de llegada simplificado: 57 comprobaciones PASS y compilación sintáctica del script completo; no equivale a ejecución de partido, regresión global ni prueba Safari. Un primer caso de prueba no distinguía potencias por saturación del horizonte; se corrigió el caso para comprobar distancias cortas y se añadió comprobación separada del límite. Ninguna promoción de las otras entradas.

## Hitos y puertas de aceptación

| Hito | Alcance / prioridad | Estado |
|---|---|---|
| 0.300 | Consolidación de rutas, modos y física 0.294 | Parcial; varias entradas y presets |
| 0.400–0.499 | Coherencia físico-técnica, pase, rodadura, recepción, perfil, conducción, primer toque | 0.440 ejecutada con continuidad contextual y contraste multisemilla; siguiente: localizar eslabones fallidos y ampliar contracasos |
| 0.500–0.599 | Táctica individual y percepción/decisión en espacios de fase | Pendiente de consolidación; integrar MP1/MP3/MP4 y A2/A3/A5 |
| 0.600–0.699 | Táctica colectiva, complementariedad, presión/cobertura, transiciones | Pendiente de consolidación; MP2/MP5–MP9 |
| 0.700–0.799 | Validación integrada con tracking reservado, inspector y escenarios reales | Pendiente; MP10/MP11 y A7 |
| 0.800–1.0 | Producto jugable, rendimiento, interfaz, persistencia y compatibilidad | Pendiente; etapa B; iOS etapa C después de estabilidad |

No confundir número de versión con porcentaje completado. Esta ordenación de hitos es operativa; no elimina los requisitos antiguos. Antes de promover a las entradas estables: pruebas de sintaxis y arranque, ambos equipos/sistemas y modos, repetición por semilla, pases/recepciones/rodadura, órdenes, bloque alto/medio/bajo y actitud, reglas y comparación contra 0.294 y 0.400. Ejecutar simulaciones completas, comprobar contracasos y prueba visual/táctil. Mantener el código candidato separado hasta entonces.

---

## Historial anterior (alcance funcional conservado)

# Hoja de ruta vigente · matriz posicional integral · 0.148

Actualizada el 19 de noviembre de 2026. Esta sección sustituye las prioridades de las entradas históricas inferiores. La matriz aportada por el usuario es el alcance funcional del desarrollo; docs/MATRIZ_POSICIONAL.md conserva su síntesis y convenciones. No se considera implementada por estar documentada ni por ofrecer cinco sistemas en el selector.

## Tarea activa y siguiente entrega

En curso: **MP3**, coordinación de doble pivote y conexiones interiores. 0.146 incorpora una primera regla condicionada en 4-2-3-1 (docs/DOBLE_PIVOTE_0146.md). 0.147 añade una conexión lateral del mediapunta ante línea bloqueada, condicionada por percepción y ocupación (docs/MEDIAPUNTA_0147.md). Verificación autónoma inicial: una de cuatro situaciones completa recepción y continuación; ver docs/SECUENCIA_MEDIAPUNTA_0147.md. Comparación completada: cuatro recepciones sin regla frente a tres con ella en cuatro escenarios; la secuencia roja existe en ambas variantes (docs/COMPARACION_MEDIAPUNTA_0147.md). No beneficio demostrado. 0.148 incorpora continuidad acotada y revalidada del destino (docs/CONTINUIDAD_INTERIOR_0148.md), sin cambio de recuentos en la muestra automática. Próximo: disponibilidad temporal de conexión y coordinación con interiores de otros sistemas. Prioridad: si un pivote se aproxima a la primera línea, el otro conserva una referencia a distinta altura; evitar dos aproximaciones redundantes sin imponer posiciones fijas ni anular órdenes explícitas.

MP2 continúa abierto. En 0.144 se extendió la complementariedad a los cinco sistemas y en 0.145 se añadió continuidad acotada. La verificación posterior cubre 40 casos controlados de aproximación y recepción/intercepción tras pase transversal (docs/RECEPCION_EXTERIOR_0145.md): 20 abiertos con recepción efectiva y 20 cerrados interceptados. El pase lo ordena el ensayo, no la selección autónoma. Pendientes: selección oportuna de la conexión en secuencia colectiva, continuidad perceptiva del destino al cambiar de orientación corporal, recepción en situaciones más variadas y validación de partido. No cerrar MP2 ni declarar completa la matriz por estas pruebas.

## Alcance, orden y estado

| Bloque | Desarrollo comprometido | Estado en 0.148 | Criterio de cierre |
|---|---|---|---|
| MP1 · Referencias | Cinco sistemas, 11 posiciones, 30 sectores; distinguir roles nominales y momentáneos | Parcial: cinco sistemas y sectores; distinción carrilero/atacante interior en 3-4-3 | Roles detallados de los 55 puestos y convenciones simétricas verificadas, sin convertir zonas en puestos fijos |
| MP2 · Complementariedad exterior | Lateral-interior-extremo, lateral-extremo-mediapunta, carrilero-atacante; incluir medio exterior de 4-4-2 y carrilero-interior de 3-5-2 | En curso: primera regla extendida a los cinco sistemas; casos lateral–medio exterior y carrilero–interior en 0.144; continuidad acotada en 0.145 y recepción/intercepción verificadas en 40 casos controlados | Alternativas activables/cancelables, estabilidad temporal, ocupación compatible y recepción efectiva |
| MP3 · Conexiones interiores | Pivote-interiores, doble pivote escalonado, pareja de medios, mediapunta-delantero | Parcial: doble pivote escalonado (0.146) y alternativa interior del mediapunta (0.147) | Unos ofrecen conexión y otros equilibrio; evitar dos respuestas redundantes al mismo estímulo |
| MP4 · Apoyo y profundidad | Punta que desciende, ruptura de interior/extremo, alternancia de dos delanteros, fijación sin movimiento obligatorio | Pendiente | Ocupación del espacio liberado sin carreras automáticas ni pérdida injustificada de equilibrio |
| MP5 · Progresión y compensación | Conducción del central exterior/central, avance o interiorización del lateral/carrilero, pivote entre centrales, cadena de compensaciones | Existen mecanismos previos; adaptación pendiente | Soluciones a distintas alturas, protección de espacio liberado y respeto a órdenes explícitas |
| MP6 · AO por zona y carril | Tablas ofensivas Z1–Z6 de cada sistema; relaciones C1–C5, amplitud alejada y reorganización tras cambio de orientación | Parcial; falta correspondencia completa | Reglas por rol/contexto trazables y alternativas según oposición; sin trasladar todo el bloque hacia el balón |
| MP7 · DO por sistema | Primera presión, distancias de líneas, intervalos, coberturas, mediapunta junto a punta, línea de cinco contextual con carrileros | Motor defensivo previo disponible; matriz pendiente | Presión/cobertura/repliegue coherentes con bloque, balón, orientación y protección; convenciones de zonas explícitas |
| MP8 · TO | Recuperaciones Z1–Z6: conservar/progresar, primer apoyo, profundidad, acompañamiento, finalización con ventaja y equilibrio | Mecanismos previos parciales; matriz pendiente | Selección contextual y coordinación entre próximos, intermedios y alejados, sin ataque rápido obligatorio |
| MP9 · TD | Pérdidas Z1–Z6: presionar/temporizar/replegar, cerrar centro, proteger profundidad y contraataque | Mecanismos previos parciales; matriz pendiente | Decidir según distancia, orientación, coberturas y ventaja; no hacer que todos persigan al poseedor |
| MP10 · Decisión explicable | D_i=f(S,P_i,B,C,A,M): rol, objetivo, sector, desplazamiento, relación, activación, cancelación y alternativa | Inspector parcial | Salida completa y verificable por jugador, con percepción limitada, prioridades y revisión temporal |
| MP11 · Validación integrada | Calidad espacial, temporal, coordinación, adaptación, eficacia y equilibrio | Pruebas sintéticas parciales | Secuencias en ambos sentidos y cinco sistemas, contracasos, muestras adicionales, contraste real y verificación Safari/iPhone |

## Trazabilidad de las catorce secciones aportadas

I (estructura, sectores, momentos y códigos) → MP1/MP10.
II–VI (cinco matrices de posiciones y reglas R1–R6) → MP1–MP9: cubrir cada regla por sistema, no solo una regla genérica compartida.
VII (carriles) → MP2/MP6.
VIII (defensa por zona) → MP7.
IX (transiciones) → MP8/MP9.
X (relaciones por sistema) → MP2–MP5.
XI (condiciones de movilidad) → MP2–MP10.
XII (1320/6600 contextos) → cobertura combinatoria de MP11, sin afirmar que sean 6600 movimientos o fichas ya verificadas.
XIII (función y salida de decisión) → MP10.
XIV (calidad táctica) → MP11, aplicada también a cada incremento.

DL/DT/DD son descripciones geométricas; AP/AL/RP/CP expresan funciones de movilidad; FI puede ser estática y CB/BA son relaciones funcionales. No imponer una trayectoria única por etiqueta.

Z1 propia/Z6 rival siempre respecto al equipo analizado. La tabla defensiva aportada se interpreta desde el equipo atacante: documentar esa conversión antes de usarla en decisiones del defensor. C1–C5 se leen mirando hacia la portería rival.

## Reglas de entrega y límites

Implementar toda la matriz por bloques funcionales, con prioridades, alternativas y condiciones; no codificar posiciones obligatorias ni 6600 guiones rígidos. Cada entrega debe indicar qué reglas pasan a ejecución real, sus pruebas, resultados y límites. Conservar órdenes dibujadas, recepción, disputa, percepción, movimiento físico y reglas arbitrales.

El cierre de un bloque requiere evidencia de su comportamiento; la presencia de código o una prueba aislada no basta. Mantener registro por sistema, momento, zona/carril y regla implementada. Las mejoras de distribución deben contrastarse también con conexión, conservación, amplitud y protección tras pérdida.

No se promete una fecha ni un número fijo de versiones para finalizar. Los hitos A1–A7 del motor siguen abiertos y esta ruta los complementa; no los sustituye ni los da por completados. La concentración general no está resuelta y la 0.143 no demuestra reducción agregada del agrupamiento.

---

## Historial de la hoja de ruta

# Actualización 0.140 · 15 de noviembre de 2026

Integrado equilibrio a mayor profundidad para diferenciarlo de los apoyos cortos. Mejora espacial media parcial: consultar docs/EQUILIBRIO_0140.md para datos, costes y casos adversos. La amplitud global empeora en ocho muestras y no está demostrada una mejora de conservación. Prioridad siguiente: sostener amplitud al ganar profundidad y comprobar conectividad tras recepción en rojo/73. Hitos A1–A7 y Safari/iPhone pendientes. Las entradas inferiores son históricas.

# Fase Manager — Hoja de ruta de continuidad

## 0.121 — Pases a apoyos en movimiento · 6 de noviembre de 2026

Motor 1bf3d0ccb8a468921cd499ee177fdfb6f548bb42. La selección automática anticipa también carreras laterales visibles sin retroceso, manteniendo límites de alcance, riesgo de línea, presión y fuera de juego. 64 pares nuevos con apoyo libre/bloqueado y contracasos de velocidad oculta. Barrido completo: 112/114 programas aprobados, dos fallos heredados (attacking_heights y offball), cero límites. Ver [informe 0.121](docs/PASE_LATERAL_121.md). Los siete hitos y la comprobación visual Safari/iPhone siguen abiertos.

Se retoma la entrega de mejoras funcionales con pruebas asociadas. Siguiente foco: continuidad del apoyo tras el pase y recepción en movimiento, comprobando llegada efectiva; incorporar el diagnóstico de los dos fallos pendientes sin posponer indefinidamente los incrementos del motor. Las entradas inferiores son históricas.

## Estado verificado 0.119 — 4 de noviembre de 2026

Motor publicado 0.119. Auditoría acumulada de 114 programas: 105 aprobados, nueve fallidos y cero límites. Se corrigieron las pruebas de centros, conservación y tiro para observar el golpeo tras el giro, y la identidad del jugador sintético en block_stability. player_roles pasa en el barrido global. Quedan abiertos los siete bloques de la etapa A con criterios de cierre actualizados en docs/AUDITORIA_CIERRE_119.md y docs/CIERRE_MOTOR_TACTICO.md. Siguiente prioridad: memoria reciente y selección de receptor, seguida de continuidad de apoyos y llegada efectiva de coberturas. La comprobación visual en Safari/iPhone está pendiente.

Las entradas siguientes son historial y deben interpretarse con la auditoría vigente.


## Contraste de conectividad — 0.108

Cuatro comparaciones con/sin separación de recorridos: dos casos pierden disponibilidad de una segunda línea útil y dos quedan iguales. Ver docs/LINEAS_TRAS_SEPARACION_108.md. Próximo paso: condicionar el desvío por accesibilidad y ángulo de pase; validar con casos nuevos antes de publicar cambios de motor.

## 0.116 — Recuperar amplitud desde un bloque agrupado

En iniciación/reorganización se reserva un candidato libre por banda vacía antes de asignar nuevas compensaciones. Si las posiciones previstas siguen dejando una banda libre, se corrige la coordenada lateral de un compañero disponible sin retirar los apoyos cortos, equilibrio, relevo vigente ni ocupante de la otra banda. possession_shape comprueba los destinos finales y la posición de seguridad respecto al balón. En una secuencia autónoma de tres segundos por equipo (semilla 73, bloque inicialmente en y=32), anchura física 0.115→0.116: azul 26,9→29,7; rojo 26,7→30,7 unidades. No demuestra eficacia general. Pasan possession_shape, structural_supports, attack_space, simulation_entry, line_chain, line_collective y recovery_reorder. line_structure sigue fallando; siguiente prioridad. No se repitió la batería completa.

## 0.115 — Auditoría global, diagonales y reanudación durante el giro

docs/AUDITORIA_MOTOR_115.md: 113 programas sobre 0.114, 85 aprobados, 24 fallos, 4 límites; 5 fallos resueltos en reevaluaciones dirigidas. Quedan 19 fallos por investigar y cuatro programas largos no concluidos. Reanudaciones: se mantienen posiciones hasta el golpeo, no solo hasta la decisión. Diagonales: basculación anticipada ensayada, no integrada; 8/8 recepciones en ambas variantes, distancia al receptor mejora solo en cuatro. Prioridad: anchura, compensación y disponibilidad efectiva de líneas de pase.

## 0.114 — Altura del bloque y protección del carril interior

Contraste con la guía de AFOPRO: docs/AFOPRO_DEFENSA_ZONAL_114.md. Selector de altura bajo/medio/alto por equipo independiente de la actitud; veto al seguimiento individual si abre un pase interior percibido sin cobertura efectiva. Tests zonal_centre en ambos sentidos y regresiones de bloque, área, cadena, marcajes, relevo, simulación y continuidad. Pendiente validar basculación física ante diagonales y trampas colectivas de presión.

## 0.113 — Defensa mixta zonal y al hombre

Zonas móviles según balón, sistema y línea. Jugadores sin otra prioridad pueden hacerse responsables de un rival observado dentro de su zona; un solo marcador explícito por rival, retención acotada, entrega/salida al alejarse o perder la observación. El destino se desplaza de forma limitada para cerrar línea de pase o proteger lado de portería; los relevos, órdenes, presionante y cobertura conservan prioridad. Si el marcado recibe y es accesible, su defensor tiene preferencia moderada para convertirse en presionante. Panel de defensa muestra actitud y dorsales emparejados. Selectores por equipo: equilibrada, buscar recuperación y priorizar repliegue. Con una línea restante prioriza protección, con dos contención, con tres presiona según intención, pérdida reciente o señales observadas (pase atrás, perfil, recepción que requiere giro, balón en vuelo bajo). El repliegue también puede activarse con ventaja a partir del minuto 75 simulado. Número de líneas por mediana longitudinal de cada línea nominal, con tolerancia; preíndices y umbrales heurísticos, no lectura biomecánica validada de mal control o bote. hybrid_defense en ambos sentidos; contrastes de espacio, bloque, área, relevo, cadena, protección, simulación y continuidad. No se demuestra reducción general de goles/pases concedidos.

## 0.112 — Organización real durante el blocaje

El portero no libera automáticamente a los 3,5 s. En control con manos modelado tras detener un tiro, valora apoyos cortos realmente separados y perfilados o referencia larga; reserva tiempo de giro para soltar antes de 8 s. Muestra segundos restantes al reevaluar una espera en los últimos cinco. Si supera ocho con balón aún en manos, córner rival del lado correspondiente; una cesión con pies no activa sanción. Durante la espera: centrales y laterales abren salida, medio de base no asignado al apoyo corto ofrece otra altura, jugadores de banda y punta dan continuidad/profundidad. Pruebas controladas en ambos sentidos: movimiento real de defensores durante un segundo, espera más allá de 3,5, salidas tempranas, plazo y córner, pies bajo presión, continuidad. No se modelan todos los posibles controles legales con las manos ni se ha validado la frecuencia de salidas en partidos completos.

## 0.111 — El portero prepara la iniciación o activa ataque directo

Tras controlar un tiro rival en su área distingue blocaje de pase recibido con los pies. En automático, observa y reevalúa mientras los defensas buscan salidas a distintas bandas y el punta no asignado al apoyo corto da profundidad. Tras una pausa inicial de 0,65 s, puede lanzar en largo a un atacante observado y habilitado a 32–55 unidades cuando falta amplitud corta o la referencia tiene ventaja de espacio; con salidas cortas seguras separadas lateralmente puede iniciar en corto. Deja de esperar estructura a los 3,5 s del blocaje (1,5 s tras pase sin presión); recepción con pies bajo presión conserva respuesta inmediata. Tiempos heurísticos, no regla arbitral. Conserva giro antes del golpeo y saques de meta anteriores. keeper_catch en ambos equipos, más distribución, objetivo largo, juego aéreo, simulación y continuidad. Sin validación de eficacia en partidos completos.

## 0.110 — Apoyos desde el receptor previsto (experimental, opcional)

Casilla sobre el campo, inicialmente desactivada. En pase raso dirigido visible con llegada estimada viable en el próximo segundo, los desvíos laterales pueden evaluarse desde el destino, con el perfil y las memorias del receptor. No controla el balón antes de tiempo. FLIGHT_TEST=1 node tests/spacing_possession.cjs compara opción apagada/encendida. Recepciones con dos salidas / recepciones observadas: azul 401 4/7→1/4; 402 2/5→0/3; 501 3/7→9/13; 502 1/3→1/3; rojo 401 0/2→0/2; 402 0/1→6/10; 501 0/2→0/3; 502 0/2→0/2. Solo se cuentan pases en vuelo al comienzo del paso; jugadas truncadas a 12 s. Muestra pequeña y resultados mixtos; no activar por defecto ni afirmar eficacia general. Próximo contraste: separar efecto del perfil corporal previo y del cambio de poseedor en los casos adversos.

## 0.109 — Separar sin perder una salida

Si hay conflicto físico, el desvío lateral no puede reducir la calidad de pase percibida respecto a la posición actual o el recorrido previsto. Prioriza un segundo ángulo de ≥30° entre opciones seguras, pero solo si baja el conflicto físico. Sin poseedor se conserva la separación física. En ocho contrastes con/sin valoración (GRADE_TEST=1 node tests/spacing_possession.cjs), proporción con dos salidas mejora en cuatro, empeora en uno y empata en tres. Pasos con dos salidas / pasos con poseedor, antes→después: azul 401: 22/177→79/178; 402: 9/137→23/165; nuevos desde banda 501: 9/123→24/176; 502: 9/85→9/232. Rojo 401 y 402: 0/66 y 0/55 sin cambios; 501: 15/100→15/62 (posesión más corta); 502: 15/66 sin cambios. Sin eficacia general demostrada.

## 0.108 — Separación de recorridos ofensivos

Tras demoras y órdenes, proyecta recorridos de compañeros hasta 0,7 s. Si dos trayectorias compiten por espacio, el jugador de menor prioridad puede desviarse lateralmente sin cambiar el destino táctico guardado ni recolocar su cuerpo. Respeta poseedor, receptor, portero, pared y órdenes activas. Sin oposición oculta. run_spacing compara 45 pasos físicos con intenciones fijadas y tres compañeros inicialmente agrupados: 224→144 observaciones pareja-paso a distancia <4 en cada sentido, entre esos tres y el poseedor. No son episodios independientes ni resultados de partido; no garantiza que nunca coincidan, especialmente con órdenes simultáneas protegidas. Seis pruebas dirigidas incluyendo continuidad.

## 0.107 — Conservar tras descarga y reorganizar el bloque

Tras robo, cuatro segundos de objetivos de seguridad, amplitud y profundidad que persisten después del pase y se cancelan al perder o reiniciar. El recuperador conserva la búsqueda inmediata de descarga. El nuevo poseedor, con espacio percibido y lejos del remate, reevalúa cada 0,15 s si aún falta una salida segura o progresiva. Margen máximo de 1,4 s desde recepción durante reorganización, 0,75 s fuera de ella; no espera impuesta bajo presión ni duración mínima para todos los controles. Umbrales de diseño. Pruebas espejo de descarga, conservación condicionada, presión, caducidad y reinicio. No se ha demostrado una mejora global de duración de las posesiones.

## 0.106 — Funciones según espacio de relación

Panel y movimiento comparten clasificador con riesgo de pase percibido. Interacción: primera decisión automática más rápida tras controlar y menor demora de lectura sin balón, sin eliminar control/giro. Apoyo mutuo ofensivo: elegibilidad exclusiva para dos apoyos cortos; búsqueda de líneas desde otras alturas sin usurpar equilibrio/relevos. Cooperación: mayor peso inmediato a estructura y funciones de amplitud/profundidad. En defensa, presionante/cobertura únicos; otros cercanos disuaden dentro de su zona ante receptor observado, sin romper altura; cooperación bascula en bloque. No hay garantía de atraer/fijar un rival ni de que un pase esté disponible al recibir. Prueba específica de cambio de espacio y contraste de destino zonal en ambos sentidos.

## 0.105 — Red de apoyos según el bloque rival

La seguridad escalonada, amplitud y profundidad de iniciación se activan con el bloque rival por delante, sin umbral territorial. Durante el pase raso, el destino de recepción puede ser la referencia aunque esté avanzado. No se fuerza ocupación de remate solo por entrar en último tercio cuando persiste esa estructura. Prueba en ambos sentidos y tres alturas, exclusión tras superar presión, referencia de vuelo y ausencia de recolocaciones instantáneas. Son destinos, no garantía de línea de pase abierta ni de llegada física a tiempo.

## 0.104 — Continuidad tras superación sin temporizador

Sustituye 0,6 s por eventos posteriores a entrada en superación: pase/remate ejecutado, recepción por nuevo poseedor o avance controlado de al menos 3 unidades. Mantiene finalización mientras no se reorganicen líneas rivales por delante; limpia en pérdida/reanudación. No equivale a interpretación táctica completa: también un pase lateral puede activar continuidad. La circulación de iniciación usa ahora bloque por delante, sin límite de 35 unidades; prueba ambas direcciones en campo propio y más adelantado. El detector sigue siendo global y las demás rutinas territoriales de apoyos aún requieren adaptación. Pruebas block_phase, buildup_circulation, game_phases, recovery_outlet, continuity, simulation_entry. Siete bloques abiertos.

## 0.103 — Primera lectura estructural de fases

Definiciones del usuario: iniciación con todo el bloque delante; confort si concede espacio replegándose; disposición tras superar primera presión; superación dejando solo última línea; finalización como desarrollo posterior hasta culminar en portería. Detector estructural global (excluye portero), no inferencia perceptiva individual. Agrupa última línea por saltos longitudinales de 7; tolerancia de superado 2; confort requiere mayoría retrocediendo y distancia mayor que 6. Continuidad tras superación usa 0,6 s provisionalmente: NO definición táctica definitiva ni detector de intención. Retroceso del balón a líneas previas devuelve fase organizativa. No añade coordenadas a memorias, pero el contexto organizativo sí usa esta lectura global: pendiente sustituir por lectura colectiva percibida. Los límites territoriales de rutinas específicas de circulación/ocupación todavía requieren adaptación; no está terminada la integración de todos los principios. Pruebas block_phase, game_phases, recovery_outlet, buildup_circulation, simulation_entry. Siete bloques abiertos.

## 0.102 — Descarga tras recuperación y prioridad al pase

En decisiones automáticas, una recuperación de jugador de campo abre 1,5 s de búsqueda prioritaria de descarga: receptor observado actualmente, a 5–25 unidades, lateral/atrasado (avance máximo 3), habilitado, línea poco expuesta y espacio. Sin salida segura frena y escanea; agotada la ventana recupera decisión contextual normal, evitando bloqueo. En posesión ordinaria, progresión corta segura o apoyo de seguridad preceden a conducción. Conserva finalización contextual, órdenes guiadas y giro previo al golpeo. Prueba nueva recovery_outlet en ambos equipos: descarga, receptor marcado, no arrancada, prioridad ordinaria y reinicio. Parámetros heurísticos; sin validación visual ni eficacia general demostrada. Siete bloques abiertos.

## 0.101 — Circulación en iniciación

Primera integración: ante presión percibida en banda y sin progresión segura elegida, buscar un apoyo fresco hacia el interior/lado contrario, con línea de pase poco expuesta. En campo propio, preparar apoyos respecto al destino del pase raso; adelantar la organización de seguridad escalonada, amplitud y profundidad sin esperar el peso gradual de estructura. No obliga a completar un cambio de orientación ni consulta rivales ocultos. El giro de 0.99 sigue siendo obligatorio: no se ha acelerado artificialmente el golpeo. Cinco pruebas: buildup_circulation, organizing_progression (adaptada al giro diferido), attack_space, kick_orientation, simulation_entry. Umbrales heurísticos; falta validar secuencias completas, ritmo y disponibilidad real de toda la red. Siete bloques abiertos.

## 0.100 — Relevo zonal ante conductor

El presionante superado por más de dos unidades entrega la presión a un defensor disponible, con visión del balón, situado por delante del conductor (lado de portería propia), a un máximo de 12 unidades y 8 lateralmente. Mantiene un solo presionante; el superado no ocupa la cobertura inmediata en ese relevo y recupera su referencia en el bloque. Sin candidato local continúa persiguiendo. Umbrales heurísticos, no defensa zonal completa ni validación de eficacia en partidos. Prueba zonal_handoff: ambos equipos, estabilidad y exclusiones por distancia, orden, visión y defensor no superado. Siete bloques abiertos.

## 0.99 — Perfil de carrera y giro antes del golpeo

Corrección prioritaria solicitada por el usuario: repliegue con referencia corporal al balón; pases/tiros con el pie fuera del cono frontal esperan giro real, sin tacones automáticos. Preparación cancelable por pérdida, atributos de centros/saques preservados y pausa/continuación protegidas. Ver docs/PERFIL_GOLPEO_099.md. Parámetros heurísticos; cabeceo y estimación completa de llegada pendientes. Siete bloques abiertos, no cierre del motor.

## 0.98 — Receptor de pase atrás

Cobertura contextual de receptor central percibido recientemente, alcanzable desde banda cerca de portería; alternativa a líneas prioritarias y continuidad en vuelo raso. Ver docs/PASE_ATRAS_098.md. Ocho pruebas PASS; ocho parejas de ablación sin mejora en exposición/tiros/goles. Nueva conducta acotada, no eficacia general demostrada. Pendiente percepción/preparación previa al pase y causas de inelegibilidad; siete bloques abiertos.

## Contraste centros/pase atrás — 0.97

cross_cutback_relays PASS técnico: ocho parejas de 4 s con/sin cadena, dos equipos/acciones/semillas. 534 observaciones de enlace, 19 cerca de referencia en dos casos de pase atrás; mismos tiros/goles/exposición receptor por pareja. Gol adverso conservado. Ver docs/CENTROS_PASE_ATRAS_097.md. Próxima mejora: amenaza percibida del receptor del pase atrás y tiempos de acceso, no más persistencia por sí sola. Motor sin cambios; no eficacia general demostrada.

## Diagnóstico de cierres finalizado — 0.97

El cierre externo pendiente era recuperación de posesión del equipo defensor (rojo), no fallo de persistencia. El otro episodio cambia de presionante. Ver docs/CIERRES_RELEVO_097.md. Añadida regresión capture→limpieza de toda la cadena. Sin cambios de motor. No seguir ampliando radio/tiempo con estos dos casos; próximo paso: centro/pase atrás prescritos y comparación con/sin cadena. Cobertura efectiva todavía no validada.

## 0.97 — Continuidad acotada de relevo

Diagnóstico: un episodio termina por cambio de presionante y otro por distancia. Radio de entrada 18 conservado, continuidad del mismo relevo hasta 22. Ver docs/CONTINUIDAD_DEFENSIVA_097.md: episodio 17→30 pasos sin llegada observada; no mejora de cobertura demostrada. Pendiente cierres externos y utilidad por tiempo disponible, no ampliar radios indefinidamente. Siete bloques abiertos.

## Contraste físico 0.96 — cobertura aún no validada

defensive_arrival ejecutado: ocho escenarios autónomos de 20 s, semillas 301/302. Solo dos episodios, 14/17 pasos, sin llegada a <=3 unidades observada. Ver docs/LLEGADA_DEFENSIVA_096.md. PASS técnico, no eficacia táctica. Próximo diagnóstico: causa de liberación y duración frente a llegada estimada antes de modificar persistencia. Sin cambio de motor/versión.

## 0.96 — Cadena defensiva

El jugador avanzado puede cubrir la referencia del medio que releva al defensor. Máximo dos enlaces adyacentes y únicos, mismas prioridades/radio/llegada y campo defSlotFor. Ver docs/CADENA_DEFENSIVA_096.md. No cubre la vacante final ni garantiza ocupación física; pendientes centros/pase atrás y llegada con oposición. No cierre de bloques.

## 0.95 — Relevo defensivo

Medio elegible cubre referencia abandonada por presionante de última línea, sin retirar cobertura inmediata ni órdenes. Selección por llegada y continuidad, no segunda persecución al balón. defSlotFor restaurable/limpiado con estado defensivo. Ver docs/RELEVO_DEFENSIVO_095.md. Pendiente vacante secundaria del medio, ocupación física y exposición a centros/pase atrás; no cierre de bloques.

## 0.94 — Última línea cerca de portería

Menor anchura y menor arrastre hacia la banda, graduales en últimos 30→15 de profundidad propia; referencia longitudinal última línea limitada al lado propio del balón con margen interior. Otras líneas/presión/cobertura conservadas. Ver docs/AREA_094.md. Pendiente exposición real a centros/pase atrás y compensación del defensor saliente; no mejora general ni cierre de bloques demostrados.

## 0.93 — Bloque defensivo coordinado

defensiveBlockTargets en movement: un presionante/una cobertura, resto en tres alturas compartidas y carriles del sistema, basculación lateral conjunta. Ajustes individuales acotados y prioridades explícitas conservadas. Ver docs/BLOQUE_DEFENSIVO_093.md para pruebas/límites. Pendiente defensa de área, compensación del puesto del presionante y aglomeración física sostenida; no garantiza orden instantáneo ni cierra bloques.

## 0.92 — Ocupación racional ofensiva

Coordinación final de destinos para evitar espacio compartido, reservas de recepción/poseedor/órdenes/pared, prioridad seguridad→compensaciones→apoyos, separación lateral acotada sin alterar profundidad. Ver docs/OCUPACION_092.md. attack_space: 4→0 parejas próximas en ocho fixtures integrados; no equivale a separación física garantizada. Contraste autónomo mixto, especialmente 3-5-2. Pendiente proximidad sostenida, estabilidad de carril y red de pases. No cierre de bloques ni calibración real.

## 0.91 — Relevos por llegada

arrivalTime ordena candidatos, conserva sustituto si está a <=0,6 s del mejor. Radio 24 y prioridades intactos. Cinco pruebas PASS; comparación autónoma con contracaso documentada en docs/RELEVOS_091.md. No demuestra mejora general ni ocupación física: siguiente paso medir tiempo real de hueco/llegada y seguridad tras pérdida antes de ampliar candidatos. Siete bloques abiertos.

## Prioridad vigente tras auditoría 28-10-2026

Ver docs/AUDITORIA_MOTOR_090.md: secuencia de cierre actual por encima de prioridades históricas. Diagnóstico COVER_DIAG PASS: 2679 consultas sin candidato, exclusiones solapadas dominadas por distancia (5726), apoyo (1395) y foco (840). No ampliar radio a ciegas. Próxima implementación: cobertura por llegada/continuidad, medir hueco físico y preservar seguridad. Siete bloques A1–A7 abiertos; no siete versiones. Motor permanece 0.90. Reintento corregido en 0.89, no pendiente actual.

## Contraste autónomo 0.90

line_autonomous PASS: ocho escenarios de 20 s con ambos equipos activos, selección real de sistemas y acciones autónomas. 906/9600 pasos con relevo, 2183 observaciones jugador-paso de salida sin sustituto, 36 cambios de equipo propietario/vuelo. Métricas no equivalen a ocupación física ni recuperaciones. Ver docs/CONTRASTE_AUTONOMO_090.md. Próximo paso: diagnosticar exclusiones de candidatos y auditar liberación en pérdidas. Motor sigue 0.90; no declarar resuelto el orden colectivo.

## Contraste colectivo controlado de 0.90

Completada prueba line_collective de salidas simultáneas con desplazamiento físico y liberación, ocho escenarios de 30 s. Pendiente integración con acciones autónomas, pérdidas y oposición reactiva, y medida de huecos efectivos. No confundir asignaciones únicas con ocupación garantizada. Motor sigue en 0.90.

## 0.90 — Continuidad de compensaciones

Una salida establecida (más de 8 unidades durante 1 segundo) mantiene su condición hasta volver a 5 unidades de su referencia. Evita apagar la cadena por oscilaciones en el umbral de activación. Perder la función de avance sigue liberando inmediatamente; prioridades y elegibilidad de sustitutos no cambian. Al liberarse, una nueva salida debe superar otra vez 8 unidades y esperar 1 segundo. Parámetros heurísticos, no calibrados con tracking. line_chain añade casos espejo para los cuatro sistemas: persistencia a 7, liberación a 5, no reactivación a 7 y nueva espera. No demuestra estabilidad colectiva en partido real ni cierra bloques pendientes.

## 0.89 — Fiabilidad de comparaciones

Corregida restauración parcial de campos opcionales al repetir una jugada. Regresión ampliada a igualdad del estado completo guardado e identidad de nodos SVG. Pendientes estructurales de 0.88 continúan: vacante final, coordinación defensiva y contraste colectivo. No es un nuevo comportamiento táctico ni calibración con tracking.

## 0.88 — Cadena de relevos con balón

Compensación secundaria de la referencia del primer sustituto, con prioridad a vacantes originales y sin ciclos. Pendientes evaluación de la vacante final en ataque, coordinación defensiva y contraste colectivo. No cerrar el motor ni afirmar aprendizaje de tracking.

## 0.87 — Primera compensación temporal entre líneas

Referencia por puesto, sustitución elegible desde línea posterior y retorno progresivo al terminar la función. Pendientes coberturas encadenadas, defensa y evaluación colectiva de vacantes secundarias. Evidencia SkillCorner no usada para ajustar umbrales; no afirmar aprendizaje automático ni cierre del motor.

## 0.86 — Primer ajuste de estabilidad tras Game 3

Referencia longitudinal amortiguada con desfase acotado y persistencia de dos funciones de seguridad. Contraste controlado de desplazamiento objetivo/físico, no validación de partido completo. Pendientes comparación colectiva contextual, distribución por fases y retardos temporales; no cerrar los siete bloques ni afirmar reproducción aprendida.

## Prioridad tras contraste de otro partido

Game 3: 203 ventanas de circulación/conducción analizadas, métricas reales derivadas y fuente verificable en docs/ESTRUCTURA_PARTIDO_3.md. Pendiente comparar trayectorias del motor y probar centro de bloque amortiguado + funciones persistentes, sin congelar jugadores. No declarar motor entrenado ni cerrar bloques. Versión jugable sigue 0.85.

## 0.85 — Continuidad del perfil al recibir

Conservar perfil abierto ya adquirido al controlar raso con espacio percibido; mantener preparación conservadora con presión, incertidumbre o perfil cerrado. No cierra el modelo de recepción ni los siete bloques del motor. Próximos aspectos: elección de salida tras control y validación contextual.

## 0.84 — Perfilación y relación de fase

Separar orientación de carrera y perfil de apoyo cercano, abrir balón/avance y anticipar al recibir. Integrar demora de perfilación en conexión de apoyo mutuo. No completa percepción de cabeza, compenetración ni validación de partido; siete bloques siguen abiertos. Mantener los cuatro sistemas seleccionables de 0.83.

## 0.83 — Sistemas seleccionables por equipo

Selectores azul/rojo: 4-3-3, 4-2-3-1, 4-4-2 y 3-5-2. Cada sistema define referencias longitudinales/laterales y funciones por dorsal; actualiza roles, referencias de arquitectura y funciones dependientes del rol, no solo una etiqueta. Conserva posiciones y velocidades al cambiar, apoyos locales y seguridad de 0.82. Sistema por jugador incluido en instantáneas y guardados; recuperar una instantánea antigua sin sistema vuelve a 4-3-3. Reiniciar conserva la selección actual. No redefine aún posiciones de saque inicial ni un bloque defensivo específico por sistema: son arquitecturas con balón, no cuatro modelos de juego completos. No añade redistribución automática tras expulsión. Parámetros de diseño sin calibración de partido real/Safari. Siete bloques abiertos, 0.53.1 excluida; publicar main/Pages.

## 0.82 — Arquitectura base con balón

Petición del usuario: mantener estructura y red de receptores. Primera base 4-3-3: referencias por puesto relativas al balón, dos destinos de seguridad escalonados, reconstrucción gradual desde posiciones de recuperación. Apoyos, receptor y órdenes conservan prioridad. Ver docs/ARQUITECTURA_POSESION_082.md para parámetros, evidencia histórica Metrica leída y límites: no entrenado/validado contra un partido, no selector de múltiples sistemas ni garantía de apoyos instantáneos. Siete bloques abiertos; 0.53.1 excluida. Publicar main/Pages.

## 0.81 — Referencia defensiva según incertidumbre

A2/A4: en contención/retroceso fuera del presionante y primera cobertura, compara referencias de campo a menos de 16 unidades por distancia + 2 × radio de incertidumbre, desempate por id. Evita que un recuerdo próximo casi caducado desplace siempre a un rival visible ligeramente más lejano. Conserva ponderación gradual, referencia de pérdida y retroceso de 0.80. Parámetro heurístico, no probabilidad ni mejora defensiva general demostrada. containment_reference comprueba ambos sentidos y estados, recencia, límite local, movimiento oculto y restauración. Siete bloques abiertos; 0.53.1 excluida; sin validación científica/Safari. Copia local recuperada de main 317763d tras mantenimiento del entorno. Publicar main/Pages.

## 0.80 — Contención y retroceso perceptivos

A2/A4: el ajuste hacia rival cercano de defensores fuera de los dos primeros puestos usa oposición observada/recordada, excluye porteros y pondera el recuerdo con confianza lineal hasta caducidad. Mantiene referencia de pérdida, recuperación de profundidad y políticas del presionante/cobertura. No sigue coordenadas ocultas. containment_perception prueba ambos equipos, contención/retroceso, observación, memoria gradual, caducidad, restauración y movimiento; falla en 0.79 por dependencia del rival oculto. Coordinación, balón y otras partes defensivas conservan información global: no completa percepción ni demuestra mejora defensiva general. Siete bloques abiertos; 0.53.1 excluida; sin validación científica/Safari. Publicar main/Pages.

## 0.79 — Centro con referencia reciente

Finalización A2/A3/A6: centros automáticos requieren receptor visto hace menos de 0.5 s, además de espacio y posición habilitada percibidos. Sin candidato se mantienen pase/conducción; no prohíbe todo pase hacia recuerdos ni modifica centros manuales o física aérea. Umbral heurístico. cross_selection añade casos espejo de receptor oculto antiguo y refresco visual. Siete bloques abiertos; fases aún parciales, 0.53.1 excluida; sin validación científica/Safari. Publicar main/Pages.

## 0.78 — Superación ligada a su opción concreta

A3/A4: gamePhase consulta el riesgo de la salida progresiva corta elegible, no el de otro pase mejor puntuado. Conserva prioridad de iniciación/finalización. La preferencia por salida corta frente a alternativa expuesta o recuerdo antiguo también se aplica en Superación; evita que el cambio de etiqueta desactive la continuidad de 0.75/0.77. Prueba espejo de fase y pase ejecutado; el caso falla en 0.77. Progresión profunda abierta sigue disponible. No demuestra líneas realmente superadas ni cierra el detector de fases. Siete bloques abiertos; 0.53.1 excluida; sin validación científica/Safari. Publicar main/Pages.

## 0.77 — Conservar con información reciente

A2/A3/A4: en fases organizativas, espacio del poseedor >=4, si el mejor pase depende de un recuerdo de al menos 0.5 s, prioriza salida corta observada ahora y con los criterios de riesgo/espacio existentes. Conserva prioridad de progresión corta cuando es elegible. No elimina recuerdos ni inventa posiciones ocultas; no cambia finalización, portero, acciones manuales o presión inmediata. Umbral heurístico: no calibrado científicamente. organizing_memory prueba ambos equipos y 16 semillas: apoyo fresco, movimiento oculto, refresco, recuerdo reciente y apoyo marcado; falla contra 0.76 y pasa con 0.77. Siete bloques abiertos, modelo de fases parcial y 0.53.1 excluida. Publicar main/Pages.

## 0.76 — Fases y principios explícitos

Primera integración de las diez fases solicitadas. gamePhase vincula lecturas ofensivas y planes defensivos a principios; la organización ofensiva utiliza opciones percibidas, presión y remate además de profundidad, sustituyendo el corte único de 65. Conservación y progresión corta comparten política. Defensa añade explicación al inspector sobre conductas existentes, sin nueva política defensiva. Alcance, tabla y pendientes en docs/FASES_PRINCIPIOS_076.md. Sin detector global completo ni secuencia rígida; siete bloques abiertos y 0.53.1 excluida. Pruebas sintéticas, no validación científica/Safari. Publicar main y mismo Pages.

## 0.75 — Progresión corta con continuidad

A3/A4: corrige un hueco de 0.74: una salida progresiva corta segura desactivaba la circulación pero podía acabar eligiéndose el pase profundo expuesto. En zona organizativa aproximada (avance <=65), espacio del poseedor >=4 y riesgo del mejor pase >=4, elige progresión corta fresca (avance >3, distancia <=25, riesgo <=3, espacio >=5), o apoyo lateral/retrasado si aquella falta. No fuerza retroceso cuando hay avance claro. Conserva el resto de la política y reglas. Prueba espejo en 16 semillas: progresión corta, pase profundo abierto y alternativa de conservación con receptor marcado. La prueba falla contra 0.74 y pasa con 0.75. No es reconocimiento completo de fases ni garantía de posesión. Siete bloques abiertos; 0.53.1 excluida; sin validación científica/Safari. Publicar main/Pages.

## 0.74 — Conservar como principio organizativo

Petición del usuario: conservación y progresión en iniciación y disposición posicional. Aproximación inicial, NO identificación completa de fases: poseedor hasta avance 65. Sin presión inmediata (espacio >=4), si mejor pase tiene riesgo >=4 y no hay salida progresiva corta segura, prioriza apoyo lateral/retrasado fresco, distancia <=25, riesgo <=3 y espacio >=5, antes de conducir/forzar avance. En avance <35 y presión <3.5, aprovecha salida corta progresiva o de conservación antes del despeje aleatorio. Conserva progresión abierta, percepción y reglas; no asegura completar pases. No aplica nueva política al último tercio ni sustituye salida del portero. Umbrales heurísticos. Prueba organizing_possession: ambos sentidos, iniciación presionada y zona media sin presión, 16 semillas, apoyo marcado/oculto y progresión abierta. Siete bloques abiertos; 0.53.1 excluida; sin validación científica/Safari. Publicación main/Pages.

## 0.73 — Confianza gradual en la separación

A2/A4: la penalización de aglomeración en destinos de apoyo y separación lateral pondera cada compañero por 1 - edad del recuerdo / duración individual de memoria. La observación actual pesa 1; el recuerdo caduca con peso 0. No actualiza posiciones ocultas ni modifica el formato guardado: confianza derivada al consultar. Recuperación habilitada conserva su veto de ocupación hasta caducidad; coordinación global y línea táctica siguen pendientes. No modela colisiones ni garantiza mejor rendimiento táctico. Prueba spacing_confidence.cjs en ambos sentidos: decaimiento, destino, refresco y restauración. Siete bloques abiertos; 0.53.1 excluida; sin validación científica o Safari/iPhone. Publicación main/Pages.

## 0.72 — Compañeros observados al ocupar espacios

Incremento A2/A4: la separación lateral de jugadores no asignados a apoyo y la ocupación del destino de recuperación habilitada usan compañeros observados/recordados (knownTeammates), sin consultar sus coordenadas ocultas. Mantiene el criterio perceptivo existente de los apoyos y el formato de memoria/guardado. Pruebas espejo de observación, recuerdo sin actualización oculta, refresco al mirar, caducidad, expulsión, movimiento, pausa y restauración; además recuperación directa/desvío. La 0.71 falla el caso oculto (destinos y=16/24); la 0.72 no cambia ese destino por movimiento no visto. No es evitación física de colisiones: puede haber aproximación a un compañero desconocido. Línea táctica de fuera de juego y coordinación de funciones continúan globales; no completa percepción sin balón. Siete bloques abiertos; 0.53.1 excluida; sin validación científica ni Safari/iPhone. Publicar main y mismo Pages.

## 0.71 — Separación según percepción

Incremento A2/A4: la separación lateral de jugadores de campo no asignados a apoyo usa espacio percibido, con recuerdos e incertidumbre, en lugar de la posición real del rival más cercano. Los apoyos conservan su política perceptiva existente. Pruebas espejo: rival oculto, observación directa, recuerdo sin actualizar coordenadas ocultas, caducidad, movimiento y restauración. La comparación con 0.70 reproduce el fallo previo (destino lateral 16 frente a 24 según un rival no visto); 0.71 conserva el destino en ese caso. No completa percepción sin balón: línea táctica de fuera de juego, coordinación de funciones y separación respecto a compañeros siguen usando información compartida/global. Sin validación científica ni Safari/iPhone. Siete bloques abiertos; investigación 0.53.1 excluida; publicación en main y mismo Pages.

## 0.70 — Frenada durante la recepción

Incremento A2/A6: durante preparación de recepción rasa, permite frenar la velocidad existente si error de perfil <=60°, velocidad alineada al cuerpo <=45°, espacio percibido >5 y corredor observado de 3 unidades con separación >3.2. Integra frenada analítica sin acelerar ni inventar conducción; de lo contrario mantiene control estático. No adelanta la liberación ni cambia primer toque, controles aéreos o formato de guardado. No es todavía control orientado completo ni modelo de toque separado del balón. Prueba espejo, desplazamiento/frenada, presión, mala orientación, pausa, restauración y balón siguiendo al receptor. Umbrales heurísticos; sin validación científica/Safari. Siete bloques abiertos; 0.53.1 excluida; publicar main/Pages.

## 0.69 — Selección de centros

Incremento A3/A4/F04: para el centro automático, el receptor necesita espacio percibido >2.5, además de posición habilitada y ubicación de remate. Si no hay candidato, se valoran las otras opciones existentes; no se garantiza posesión ni remate. Conserva memoria e incertidumbre, física aérea y centros manuales. Caso espejo: poseedor (80,10), receptor y marcador (90,32); 0.68 centraba, 0.69 no fuerza ese centro. Prueba alternativa libre, apertura de marcaje, recuerdo/caducidad y 32 decisiones marcadas. Umbral heurístico, no probabilidad ni validación científica/Safari. Siete bloques abiertos; 0.53.1 excluida; publicar main/Pages.

## 0.68 — Conducción lateral

Incremento A3/A4/O01: si no existe corredor progresivo viable, añade conducción lateral de 5 unidades, mínimo desplazamiento real 4 dentro de límites. Conserva separación percibida >3.2, presión >4 y comparación con pases. No obliga a avanzar, no fuerza regate bajo presión ni consulta coordenadas rivales ocultas. Pruebas espejo, movimiento físico, avance prioritario, presión inmediata, cierre de todas las rutas y rival oculto. Parámetros heurísticos; sin validación científica ni nueva prueba Safari/iPhone. Siete bloques abiertos; 0.53.1 excluida; publicar main/Pages.

## 0.67 — Desvío de recolocación

Incremento A2/A4/O04 sobre 0.66: compara regreso directo y desvíos laterales de ±4/±8, acotados al campo, para delanteros adelantados sin función de apoyo. Elige el recorrido geométrico más corto con destino no ocupado y corredor percibido >2.5; si ninguno cumple mantiene la alternativa ordinaria. No garantiza evitar un rival en movimiento. Conserva física, órdenes, apoyos y libertad después del golpeo. La línea táctica sigue siendo global, como antes: no completa percepción sin balón. Siete bloques abiertos, investigación 0.53.1 excluida; publicar main/Pages. Sin validación científica ni nueva comprobación Safari/iPhone.

## 0.66 — Recuperar posición habilitada

Incremento A2/A4/O04: delantero no asignado a apoyo, más de 1.5 unidades por delante de la línea, recupera hacia línea menos 0.7 conservando altura lateral. Solo con posesión del equipo, destino libre de compañeros a menos de 4 y corredor percibido >2.5. Sin teletransporte ni restricción después del golpeo; órdenes y apoyos conservan prioridad. Reutiliza la línea táctica GLOBAL ya existente: no completa percepción sin balón. Prueba espejo, movimiento físico, destino ocupado, corredor bloqueado, jugador habilitado y balón en vuelo. Umbrales heurísticos, sin validación científica/Safari. Siete bloques abiertos; 0.53.1 excluida; publicar main/Pages.

## 0.65 — Progresión menos expuesta

Incremento A3/O03: bajo presión percibida <4 y mejor pase ordinario con riesgo >=8, prioriza una alternativa progresiva observada ahora (avance >3, distancia <=25, riesgo <=3, espacio >=5) antes del apoyo de conservación. Caso espejo: poseedor (50,32), receptor profundo (74,32), alternativa (54,50), rivales (48,32)/(60,32). 0.64 elegía el profundo tapado; 0.65 elige la alternativa. Conserva pase profundo abierto y rechaza alternativa marcada. Parámetros heurísticos; sin validación científica ni Safari/iPhone. Siete bloques abiertos, 0.53.1 excluida, publicar main/Pages.

## 0.64 — Destino coherente del envío largo

Incremento A3/A6/F01: el envío largo selecciona receptores con avance >=32 y distancia total <=55, dentro de los márgenes 3–97/2–62. En juego abierto compara espacio percibido, antigüedad y distancia a 42; descarta fuera de juego percibido. Destino intencional igual a posición conocida del receptor, sin desplazarlo por límites del golpeo. Sin candidato, envía al espacio sin receptor asociado. Saque de meta conserva exención y lectura global de reanudación. No añade control aéreo ni garantiza recepción. Siete bloques abiertos; 0.53.1 excluida; publicar main/Pages.

## 0.63 — Salida contextual del portero

Incremento A3/A6/F01: en juego abierto, con espacio percibido >=7, busca un receptor observado ahora, habilitado, a 8–25 unidades, no retrasado, riesgo de línea <=3 y espacio receptor >=5. Ordena por espacio, riesgo, distancia y avance; si no existe o hay presión, envía en largo. Sustituye la elección aleatoria inicial de largo, sin cambiar saques de meta ni órdenes manuales. No garantiza recepción; parámetros no calibrados. Siete bloques siguen abiertos y 0.53.1 excluida. Publicar en main/Pages.

## 0.62 — Salida de conservación bajo presión

Incremento A3/O01: con presión percibida menor de 4 y mejor pase ordinario con riesgo de línea >=8, puede preferir apoyo lateral/retrasado observado ahora (avance <=3, longitud <=25, riesgo <=3, espacio receptor >=5). Mantiene comparación ordinaria si no hay tal salida; no garantiza completar el pase. No declara segura una posición recordada antigua. Criterios heurísticos, no probabilidades. Siguen abiertos siete bloques. Publicación en main/Pages; 0.53.1 excluida.

## 0.61 — Alternativas de ángulo de tiro

Incremento A3/A4/F04: mantiene el centro libre y, si está cerrado, compara destinos laterales a y=29/35 en la línea de gol. Selecciona separación percibida >1.65 y proyecta esa intención hasta el final del vuelo, conservando dispersión de ejecución. Si todos están tapados, continúa con pase/conducción. No modela toda la superficie de portería ni probabilidad de gol; el portero no veta el tiro. Siguen abiertos los siete bloques; 0.53.1 no se integra. Publicación en main y mismo enlace Pages.

## 0.60 — Elegir remate o continuidad

Incremento A3/A4 (F04/D04): antes del tiro automático se comprueba la separación de la línea central a portería respecto a defensores de campo percibidos. Si es <=1.65 unidades, se valoran las alternativas existentes de pase, conducción o exploración. El portero no veta el tiro por ocupar su posición. No cambia el tiro manual, la ejecución ni el arbitraje. No compara aún todos los ángulos de portería, probabilidades de gol ni ventajas completas.

Recuento de cierre actualizado: siguen abiertos los **7 bloques de trabajo** de docs/CIERRE_MOTOR_TACTICO.md; esta entrega avanza selección de soluciones/finalización, pero no cierra esos bloques. No equivalen a siete versiones: falta descomposición y validación suficiente para un número fiable de entregas. Se conserva la prioridad de motor, incrementos comprobables y publicación en main/Pages; no se integra 0.53.1.

## 0.59 — Pase automático al espacio

Incremento A2/A4/A6: reutiliza el cálculo de encuentro del pase guiado para compañeros observados que avanzan. Solo anticipa con observación actual y destino visible, avance mayor de 0.5, riesgo de línea no superior en más de 0.5 y espacio de recepción no inferior en más de 1. Evalúa después ese destino frente a los otros pases y la conducción. El fuera de juego se valora sobre el receptor al golpeo, no sobre el punto futuro de recepción. Los recuerdos sin observación actual siguen usando la última posición, sin velocidad oculta. No sincroniza todavía rupturas ni garantiza completar el pase; no cierra A. Publicación en main y mismo enlace Pages; investigación 0.53.1 conservada y excluida.

## 0.58 — Conducción corta ante línea cerrada

Incremento A2/A4: el poseedor compara recorridos de avance 7 y 3, rectos o diagonales. Descarta los recorridos sin separación percibida suficiente antes de elegir el mejor. Conserva la comparación con el pase y no fuerza la conducción bajo presión inmediata. Caso espejo: rival a 5 unidades delante bloquea los recorridos largos, pero deja una diagonal corta accesible. No modela todavía una secuencia completa de fijación/pase ni garantiza superar al defensor. Mantiene publicación en main y el mismo enlace de Pages; 0.53.1 sigue excluida.

## 0.57 — Elegir receptores habilitados

Incremento A6 de decisión táctica automática: un receptor percibido en fuera de juego queda excluido de la selección de pases y centros. Antes recibía una penalización que podía ser compensada por el avance. Si falta una salida habilitada, se mantiene la alternativa de conducción u observación; las acciones manuales y el arbitraje no cambian. La percepción incompleta aún puede provocar un fuera de juego real.

Prioridad vigente: motor táctico, pruebas acotadas, publicación de cada incremento probado en GitHub y main para el mismo enlace GitHub Pages, según autorización posterior del usuario. Las restricciones históricas de mantener main intacta quedan sustituidas; las ramas de investigación 0.53.1 siguen conservadas y excluidas.

## 0.56 — Desmarque de apoyo con cambio de altura

Incremento A1/A2: si la mejor alternativa lateral sigue tapada por oposición percibida, el apoyo puede retrasar su destino 4 u 8 unidades, con desplazamiento lateral opcional. Solo acepta una alternativa con menor riesgo percibido y una mejora suficiente de espacio, separación y coste de movimiento. Conserva el límite previo de fuera de juego; no consulta posiciones rivales ocultas. El inspector identifica el cambio de altura.

Evidencia acotada a escenarios sintéticos y regresiones; no demuestra mejora táctica general. 0.53.1 sigue aparcada. Se priorizan simulación y comportamiento táctico; el guardado sigue siendo opcional. GitHub es destino autorizado del código; main permanece intacta.

## Corrección: prioridad simulación

El usuario no considera prioritario guardar decisiones. Se priorizan simulación y motor táctico; guardado plegado como herramienta opcional. El botón superior estaba desactivado en choose/review guiados: ahora Simular partido entra en modo libre desde la posición actual; después pausa/reanuda. Se conserva la parada reglamentaria. PASS simulation_entry.cjs y continuity.cjs. Publicación GitHub de 0.55 bloqueada por revisión automática; código local conservado.

## 23-10-2026 — 0.55: comparación de decisiones

Incremento de estadísticas y experiencia del entrenador (B) sobre 0.54. La tabla conserva los últimos ocho intentos terminados desde una misma situación: intención, órdenes sin balón, duración simulada, posesión final, desplazamiento longitudinal del balón, tiros totales de ambos equipos y goles azul/rojo. «Comparar otra decisión» conserva la tabla y restaura el punto de partida. Continuar, reiniciar, cambiar de modo o recuperar un guardado limpia la comparación. Importar un archivo solo escribe un espacio: no limpia la comparación hasta recuperarlo.

Los intentos pueden terminar tras duraciones distintas. Avance positivo significa hacia portería roja; no equivale a una puntuación táctica ni a un ranking. Los resultados no se guardan ni exportan; los guardados 0.54 siguen siendo compatibles. Motor táctico sin modificaciones; A2/A4/A7 siguen abiertos y 0.53.1 permanece aparcada.

Publicación de prueba: se actualiza el Site existente, conservando su URL y acceso privado. La URL contiene 054 por continuidad, pero el encabezado muestra la versión vigente. GitHub: rama `codex/fase-manager-0.55`, sin modificar main.


## 23-10-2026 — 0.54: situaciones portátiles

Entrega independiente solicitada por el usuario para avanzar la hoja de ruta. Parte de `63e5d82` (tres guardados locales) y conserva la investigación 0.53.1 aparcada. Añade exportación JSON de la decisión guiada actual y carga de archivos en uno de los tres espacios. La carga no modifica la jugada en pantalla; Recuperar decisión la restaura pausada. Conserva el formato de los guardados anteriores y la semilla reproducible.

Se comprueban tamaño, versión, integridad y estructura antes de escribir; se rechazan claves peligrosas y cadenas con marcado HTML. El espacio de destino se fija antes de leer el archivo. Un error de lectura, validación o almacenamiento no sustituye el guardado anterior. El checksum detecta corrupción accidental, no autentica al autor de un archivo.

Alcance: avance de persistencia de B; motor táctico 0.53 sin cambios. A2/A4/A7 y las demás lagunas tácticas siguen abiertas. No se declara cerrada la etapa A ni validada la defensa 0.53.1. Las menciones inferiores a «no iniciar 0.54» son históricas y quedan sustituidas por esta entrega. Descarga y selector de archivos pendientes de comprobación real en Safari/iPhone; pruebas Node con DOM simulado.


## 23-10-2026 — Prioridad vigente: entregas acotadas y guardado de decisiones

Por instrucción del usuario se cierra la ronda abierta de investigación: **0.53.1 queda aparcada, no aceptada para main**. No se exige resolverla para avanzar en tareas independientes. Las prioridades históricas de continuar indefinidamente 0.53.1 quedan sustituidas por esta decisión; A4/A7 siguen abiertos.

Recuperación verificada: `main@82c6c02`, remoto de investigación `5ecf9ed` y local `5d610b1`. Se reúnen las dos líneas en `d172bd5` (rama `codex/fase-manager-0.53.1-preserved`), conservando ambos informes, pruebas y datos. Los cambios pendientes de otras carpetas no se tocan. La mejora independiente parte deliberadamente de la 0.53 estable en `codex/fase-manager-decision-storage`; no incorpora la política defensiva rechazada ni borra su investigación.

Entrega: tres espacios locales para guardar una decisión pausada del modo guiado y recuperarla tras cerrar/abrir la aplicación. Conserva posiciones, memoria perceptiva, órdenes, marcador, reloj, disciplina, selección técnica y semilla; se recupera pausada. Se bloquea guardar durante ejecución, balón libre, reanudaciones y modo libre. Se informa de espacios vacíos, datos incompatibles/dañados y almacenamiento bloqueado/lleno. No hay sincronización entre dispositivos, importación externa, autoguardado ni partidas completas en vuelo.

Es un adelanto acotado de persistencia de B autorizado al desbloquear tareas independientes; no declara terminada A ni el videojuego comercial. Motor táctico sin cambios respecto a 0.53. El siguiente incremento debe elegir un requisito independiente y terminar en una función comprobable, con regresiones pertinentes; no reiniciar una investigación defensiva abierta sin un objetivo acotado.


Fecha: 20-10-2026. Motor **0.53**, desarrollado sobre `main@13c0330` (motor anterior 0.52, `a19f743`). Incremento acotado de protección de finalización; no se inicia 0.54.

Se conservan expresamente las etapas **A) motor táctico; B) videojuego comercial; C) adaptación a iOS**. Los estados son de alcance, no porcentajes. «Implementado» no significa «validado científicamente». Fuente detallada de requisitos e identificadores: [MATRIZ_COBERTURA_TACTICA.md](docs/MATRIZ_COBERTURA_TACTICA.md). Esta síntesis fija las prioridades actuales; se conserva la trazabilidad en [HOJA_DE_RUTA.md](docs/HOJA_DE_RUTA.md).

## Funcionalidades terminadas en su alcance acotado

- Base de simulación libre/guiada, pausa, reinicio, comparación y restauración de decisiones.
- Órdenes sin balón, selección persistente de dos apoyos y amplitud contextual.
- Orientación, recepción rasa con preparación, memoria individual y movimiento con aceleración/frenada/giro.
- Pases y combinaciones guiadas de primer toque; conducciones y acciones de duelo; tiros, centros, cabeceos y despejes; envío largo del portero.
- Procedimientos reglamentarios enumerados en PROJECT_CONTEXT.md.
- Incrementos defensivos 0.49–0.53 e inspector de decisiones/destinos.
- Auditoría A0 y conservación de instantáneas e informes históricos.

Estas entregas no cierran sus bloques generales. Los resultados efectivos de las pruebas de recuperación figuran en DEVELOPMENT_LOG.md, incluidos fallos o bloqueos si los hubiera.

## Etapa A — Motor táctico y deportivo: EN DESARROLLO

| Bloque original | Estado preciso | Trabajo restante / aceptación |
|---|---|---|
| A0 Auditoría | Completado como inventario y planificación | Mantener matriz, evidencia y límites en cada incremento. |
| A1 Apoyos/contexto | Parcial: apoyos persistentes y amplitud contextual implementados | Validar utilidad, continuidad, seguridad y equilibrio en escenarios nuevos y posesiones prolongadas. |
| A2 Criterios y espacios | Parcial: orientación, memoria, llegada y capacidades; apoyos con percepción propia | Completar atención/percepción sin balón, recepción/anticipación y contornos de accesibilidad; comprobar estabilidad y cambios de función. |
| A3 Ventajas | Pendiente de modelo completo; hay puntuaciones y recuentos locales | Comparar conservar/progresar/finalizar por ventaja numérica, posicional, cualitativa y dinámica con casos contrarios. |
| A4 Conductas/ciclo | Parcial: ataque, órdenes y defensa 0.49–0.53 | Ampliar y validar protección de finalización, fijación/superación, rupturas sincronizadas, ayudas y reorganización adaptativa. |
| A5 Individualidad/relaciones | Parcial: perfiles físicos, reacción, precisión y memoria | Fatiga/recuperación y áreas restantes; definir resonancia y ajuste recíproco observables, sin inferir psicología de tracking. |
| A6 Técnica/reglas | Parcial: repertorio y procedimientos acotados | Controles en movimiento/aéreos, portero, contacto y lagunas IFAB; casos positivos/negativos por acción y regla. |
| A7 Validación integral | En curso; cierre pendiente | Regresiones, ambos sentidos/modos, simulación prolongada, oposición reactiva, datos reservados por partido y utilidad además de posiciones. |

Secuencia vigente de cierre: (1) defensa tras pérdida; (2) criterios y espacios; (3) ventajas; (4) conductas/ciclo; (5) individualidad/relaciones; (6) técnica/reglas; (7) consolidación de validación. A7 y las regresiones reglamentarias acompañan todos los pasos. No se pospone el respeto de reglas a A6.

### Incremento 0.53 — IMPLEMENTADO CON VALIDACIÓN ACOTADA

**Protección de la zona de finalización e identificación de líneas de tiro expuestas durante la presión defensiva.** Extender el análisis actual de líneas de pase para valorar cuándo abandonar una posición de protección habilita una finalización rival. No asumir que presionar o temporizar es siempre mejor.

Criterios de aceptación del incremento (resultados y límites en [informe 0.53](docs/PROTECCION_FINALIZACION_053.md)):

1. Identificar exposición relevante de tiro considerando balón, portería, orientación/acceso, tiempo de llegada y respaldo; documentar hipótesis y umbrales provisionales.
2. Comparar posición/destino de presión con protección/temporización y explicar la decisión en el inspector.
3. Probar casos espejo en ambos equipos: línea expuesta sin ayuda, ayuda disponible, ayuda comprometida por orden, amenaza no relevante y acceso inmediato que justifica presionar.
4. Conservar conocimiento perceptivo limitado: no introducir posiciones rivales ocultas como si fueran observadas; documentar información global que siga utilizándose.
5. Comprobar tiros y pases realmente ejecutados, trayectorias y oposición reactiva, no solo destinos estáticos. Medir protección, llegada y consecuencias sin garantizar bloqueo ni éxito defensivo.
6. Preservar órdenes, recepción, continuidad, restauración, fuera de juego, reanudaciones y disciplina; ejecutar las regresiones pertinentes.
7. Registrar código, pruebas, resultados adversos y límites antes de marcar el incremento completado. No declarar cerrado A4 ni todo el marco por completar 0.53.

La 0.53 añade protección del poseedor visible y cobertura de tiro sin sustituir presión/temporización ni protección de pases. Casos espejo, pruebas dinámicas con tiros/pases y oposición libre, y regresiones acompañan la entrega. En 20 parejas sintéticas: 3 reducen goles, 16 empatan, 1 empeora. No demuestra mejora general ni cierra A4/A7. Pendientes dentro del bloque: investigar el contracaso adverso, trayectorias/intercepciones más completas, receptores potenciales y validación externa. No se desarrolla ni se asigna aquí una versión 0.54.

### Cierre de A y entrenamiento posterior

Cierre de A exige requisitos con evidencia, simplificaciones declaradas, pruebas de continuidad y reglas, escenarios contrarios y validación táctica representativa. Un conjunto de pruebas verde no basta para afirmar realismo científico.

Después del núcleo: modo entrenamiento con situaciones guardadas, mejora específica persistente, retención y transferencia. Está pendiente; los jugadores actuales no aprenden. Mantener identidad/perfiles y evaluar resultados antes de atribuir aprendizaje.

## Etapa B — Videojuego comercial: PENDIENTE

Se aprovechará la base existente. La interfaz de prototipo y sus contadores no equivalen a una versión comercial.

- Definir bucle de juego, objetivos, progresión y experiencia del entrenador.
- Desarrollar interfaz y controles de producto, accesibilidad y adaptación a tamaños de pantalla.
- Implementar partidas persistentes, carga/guardado y recuperación de estado.
- Consolidar estadísticas y presentación de resultados útiles al jugador.
- Estabilizar rendimiento, errores y compatibilidad; completar pruebas de uso.

Aceptación: versión 1.0 jugable con sesiones completas, persistencia fiable, interfaz comprensible y rendimiento/compatibilidad comprobados. Detalles comerciales y monetización no están cerrados en esta consolidación.

## Etapa C — iOS: PENDIENTE

- Adaptar la aplicación existente mediante la ruta prevista Capacitor/Xcode, conservando HTML/JavaScript donde proceda.
- Configurar proyecto iOS, controles táctiles, tamaños de pantalla y ciclo de vida de la aplicación.
- Probar dispositivos reales, persistencia y rendimiento; preparar TestFlight.
- Preparar ficha, recursos, privacidad y requisitos de distribución; tramitar publicación en App Store cuando el producto esté listo.

Aceptación: compilación instalable, pruebas reales y TestFlight satisfactorios y cumplimiento de los requisitos vigentes al publicar. No hay todavía proyecto iOS ni evidencia de publicación.

## Disciplina de continuidad

Cada cambio futuro debe indicar versión/commit, requisitos atendidos, pruebas ejecutadas, resultados y límites. Conservar fixtures e informes como históricos y distinguirlos de validaciones del motor actual. Antes de escribir comprobar HEAD y evitar sobrescribir cambios concurrentes. La consolidación 13c0330 fue documental. La entrega 0.53 modifica el motor de forma acotada, añade pruebas/evaluación y conserva la documentación e instantáneas históricas.

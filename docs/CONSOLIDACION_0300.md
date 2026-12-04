# Auditoría integral de consolidación — Fase Manager 0.300

Fecha: 2/12/2026. Base congelada para pruebas: 0.294, blob 97481813f9d31605e380f6d047123f13da485e47. La numeración representa hitos, no 300 motores completos. Esta auditoría cubre todos los identificadores registrados en el motor actual, las familias de funciones base y los informes históricos de integración; no reproduce exhaustivamente cada versión histórica anterior a 0.150 ni todas las combinaciones posibles.

## Decisión principal
Un único preset de trabajo para simulación libre: 260, 261, 262, 263, 264, 273, 274, 275, 276, 277, 278, 282, 283, 284, 291, 292, 293, 294. Mantener exactamente la física 292/293 valorada por el entrenador. Retirar del preset (no borrar) 285 y 286 tras ablación y réplica. Conservar 0.294 completo como referencia histórica. No activar políticas anteriores simultáneamente sin pruebas. Fase Tracking 1.92 permanece como infraestructura de medición/calibración y no como segundo motor autónomo. El modo guiado aún desactiva el motor híbrido (enterDecisionMode/ftEndHybrid, jmOn exige !guided); la unificación de ambos usos queda pendiente.

## Inventario de políticas registradas
66 identificadores de contadores, 57 con ruta condicional identificada (incluye bucle de jmAttackTargets), 20 seleccionados en el preset 0.294, 37 alternativas apagadas, 9 sin guardia específica de intervención. 0.300 selecciona 18; 39 quedan fuera. Sin guardia no significa función inexistente: por ejemplo 170 es PRNG reproducible y 171/175/178 son observadores. Los contadores son heterogéneos: varias funciones activas no usan jlTrial y un cambio aceptado no equivale a acción lograda.

| ID | Subsistema | Función | 0.294 | 0.300 / decisión |
|---|---|---|---|---|
| 150 | Colectivo | Alturas escalonadas de interiores | Desactivado | Archivo experimental |
| 151 | Colectivo | Pareja de apoyos por alturas | Desactivado | Archivo experimental |
| 152 | Colectivo | Complemento interior a amplitud | Desactivado | Archivo experimental |
| 153 | Colectivo | Ruptura | Desactivado | Archivo experimental |
| 154 | Individual | Pase supera líneas | Desactivado | Archivo experimental |
| 155 | Colectivo | Mantener fijación (proxy) | Desactivado | Archivo experimental |
| 156 | Colectivo | Escalonamiento de remate | Desactivado | Archivo experimental |
| 157 | Defensa | Ajuste defensivo local | Desactivado | Archivo experimental |
| 158 | Percepción | Intercepción causal | Desactivado | Archivo experimental |
| 159 | Colectivo | Persistencia de pareja | Desactivado | Reensayar aisladamente |
| 160 | Medición / hito | Sin guardia de intervención propia en código actual | No es selector activo | No activar por número |
| 161 | Medición / hito | Sin guardia de intervención propia en código actual | No es selector activo | No activar por número |
| 162 | Medición / hito | Sin guardia de intervención propia en código actual | No es selector activo | No activar por número |
| 163 | Colectivo | Ruptura condicionada | Desactivado | Archivo experimental |
| 164 | Individual | Salida de espera | Desactivado | Archivo experimental |
| 165 | Individual | Elección progresiva | Desactivado | Archivo experimental |
| 166 | Finalización | Pase atrás desde banda | Desactivado | Archivo experimental |
| 167 | Finalización | Escalonamiento de área | Desactivado | Archivo experimental |
| 168 | Finalización | Remate contextual | Desactivado | Archivo experimental |
| 169 | Medición / hito | Sin guardia de intervención propia en código actual | No es selector activo | No activar por número |
| 170 | Medición / hito | Sin guardia de intervención propia en código actual | No es selector activo | No activar por número |
| 171 | Medición / hito | Sin guardia de intervención propia en código actual | No es selector activo | No activar por número |
| 172 | Individual | Progresión temprana | Desactivado | Archivo experimental |
| 173 | Individual | Continuidad A-B-C | Desactivado | Reensayar aisladamente |
| 174 | Técnica | Perfil de control | Desactivado | Reensayar aisladamente |
| 175 | Medición / hito | Sin guardia de intervención propia en código actual | No es selector activo | No activar por número |
| 176 | Colectivo | Ruptura temporizada | Desactivado | Archivo experimental |
| 177 | Individual | Pase de ruptura | Desactivado | Archivo experimental |
| 178 | Medición / hito | Sin guardia de intervención propia en código actual | No es selector activo | No activar por número |
| 179 | Medición / hito | Sin guardia de intervención propia en código actual | No es selector activo | No activar por número |
| 194 | Defensa | Presión con cobertura | Desactivado | Archivo experimental |
| 195 | Defensa | Marcaje asignado | Desactivado | Archivo experimental |
| 196 | Colectivo | Apertura exterior | Desactivado | Archivo experimental |
| 197 | Colectivo | Separación de apoyos | Desactivado | Archivo experimental |
| 204 | Defensa | Cobertura del presionante | Desactivado | Archivo experimental |
| 207 | Colectivo | Selección de pareja complementaria | Desactivado | Archivo experimental |
| 219 | Colectivo | Selección complementaria visible | Desactivado | Archivo experimental |
| 222 | Transición | Refresco al cambio de poseedor | Desactivado | No promover: aumento de pérdidas |
| 224 | Percepción | Orientación antes de recepción | Desactivado | Reensayar aisladamente |
| 225 | Percepción | Dirección de exploración | Desactivado | Archivo experimental |
| 235 | Colectivo | Apoyo visible lateral | Desactivado | Reensayar aisladamente |
| 245 | Defensa | Ajuste lado débil defensivo | Desactivado | Archivo experimental |
| 260 | Colectivo | Estructura posicional y salida | Seleccionado | Conservar |
| 261 | Individual | Conducción progresiva | Seleccionado | Conservar |
| 262 | Finalización | Referencia y llegada al área | Seleccionado | Conservar |
| 263 | Finalización | Servicio raso/aéreo | Seleccionado | Conservar |
| 264 | Finalización | Pared | Seleccionado | Conservar |
| 265 | Finalización | Guardia de centro aéreo | Desactivado | Archivo experimental |
| 266 | Finalización | Ocupación alternativa área | Desactivado | Archivo experimental |
| 267 | Finalización | Pared dentro de área | Desactivado | Archivo experimental |
| 268 | Finalización | Conexión central | Desactivado | Archivo experimental |
| 273 | Colectivo | Conservar salida de seguridad | Seleccionado | Conservar |
| 274 | Colectivo | Llegada perceptivamente accesible | Seleccionado | Conservar |
| 275 | Colectivo | Limitar altura de llegada | Seleccionado | Conservar |
| 276 | Colectivo | Separación de destinos | Seleccionado | Conservar |
| 277 | Individual | Continuidad cerca de área | Seleccionado | Conservar |
| 278 | Colectivo | Conservar equilibrio | Seleccionado | Conservar |
| 282 | Finalización | Carril seguro servicio raso | Seleccionado | Conservar |
| 283 | Colectivo | Liberar exclusión de apoyo | Seleccionado | Conservar |
| 284 | Individual | Salida corta portero | Seleccionado | Conservar |
| 285 | Colectivo | Veto temporal de llegada | Seleccionado | Archivar selector, conservar código |
| 286 | Individual | Alternativa tercer jugador | Seleccionado | Archivar selector, conservar código |
| 291 | Individual | Giro y circulación bajo presión | Seleccionado | Conservar |
| 292 | Física | Rodadura residual | Seleccionado | Conservar |
| 293 | Física | Física continua pase raso | Seleccionado | Conservar |
| 294 | Colectivo | Apoyo interior bajo presión | Seleccionado | Conservar |

## Familias base y dependencias
- Física: advancePlayer, orientBody, arrivalTime, releaseKick, update, pos292/293; perfiles cinemáticos globales activos en híbrido. La fuerza aún se aproxima por longitud de pase y los tiros/aéreos no comparten la física continua. No calibración empírica completa.
- Técnica: passExecution, prepareReception, kickTo/advanceKickPreparation, aerialContact, acciones guiadas. 174 y 224 son intervenciones distintas sobre el perfil de recepción y pueden interactuar. 158 anticipación histórica presupone una geometría temporal anterior; revisar antes de reactivar.
- Percepción: perceives, observeTeammates, observeRivals, knownTeammates, perceivedOpposition; memoria limitada y orientación. 225 tiene apenas oportunidades.
- Táctica individual: chooseAction contiene jerarquías con retornos tempranos; 291 precede a 261/260, pared 264 puede preceder a salida de presión, 277/286 compiten por continuidad cerca del área y 173 usa la misma función base fuera de esa zona. 154/165/177 modifican elección progresiva en cascada.
- Táctica colectiva: attackingTargets, selectAttackSupports, separateAttackRuns, defensiveBlockTargets. 207/219 compiten por los mismos dos puestos; 151/159/197/235 operan sobre estabilidad y destinos. 260 fija referencias y limita elegibilidad de las alternativas antiguas. 262 y 266 son alternativas de ocupación de área; 273/274/275/276/278 guardan apoyo, acceso y equilibrio. 283 libera propuestas rechazadas por 274/275; 285 añade otro veto no tenido en cuenta al liberar elegibilidad, por tanto posible conflicto. 294 genera apoyo interior antes de 262. Conservar defensa original valorada por entrenador; 157/194/195/204/245 no promover sin ensayo específico.
- Espacios de fase: phaseRelations clasifica interacción/ayuda/cooperación por ETA, carril y perfil; alimenta decisiones y visualización, no equivale a validación semántica. Cinco sistemas de juego disponibles; la matriz completa de zonas y momentos sigue siendo marco de trabajo.
- Tracking: ftApplyProfile y ftRef calibración general; ftShadow/ftBall/ftAccess/ftReceiver/ftSpace observación, registro y exportación. ftRoleMode, ftSupportExperiment, ftCollectiveMode, ftSpaceMode, ftPolicyMode, ftAttackMode, ftWidthMode son opciones independientes apagadas en preset principal. MLP temporal opcional no ST-GNN validada; no aprendizaje táctico desplegado. No afirmar que todos los datos o capacidades se integran de forma activa.

## Resultados reproducibles
- 25 ensayos 20 s, cinco formaciones y cinco escenarios con semillas 13101–13105, 0.294 vs familias: base 18 pérdidas/4 entradas área/2 tiros; percepción 174+224+225 17/4/2; apoyos 159+219+235 17/5/2; refresco 222 35/3/2; ruptura 173+176 16/4/2. En 222 un escenario pasa de 1 a 16 pérdidas. 219 0/7360 propuestas aceptadas, 176 0/54, 225 0/2. No promover conjuntos; aislar 159,173,174,224,235.
- Ablación 12 ensayos 20 s en tres semillas reutilizadas: base 14 pérdidas/4 entradas/2 tiros; sin 285 12/4/2; sin 286 14/4/2; sin ambos 12/4/2. 285 había rechazado 52/52 comprobaciones en la referencia de 25 ensayos (no significa inactividad); 286 0/10 aceptadas.
- Réplica 15 ensayos 30 s, cinco formaciones, semillas nuevas 13201–13205: base 19 pérdidas/3 entradas/1 tiro; sin ambos 18/3/1; sin ambos +173 18/3/1. Promover únicamente retirada reversible de los dos vetos/candidatos al preset experimental 0.300; no evidencia de superioridad general. 52 simulaciones, 1190 s agregados (19 min 50 s), 142800 pasos a 120 Hz, incluye réplicas de referencia reutilizadas; 10 semillas distintas, no 52 partidos independientes. No errores numéricos ni límites detectados; observador de políticas sin errores en primeras 25 pruebas. Restauración correcta. Contadores globales de turnovers incluyen recuperaciones tras tiro; entradas de equipo de escena, tiros globales.
- Fuentes: docs/manager-0-300-consolidation-summary.json, consolidation-part0/1.json, arrival-ablation.json, replication-part0/1.json; arneses correspondientes en tests/. Historial en ROADMAP_INTEGRATION.md, informes 0.179/0.200/0.210/0.220/0.250/0.290/0.294.

## Publicación y prioridades
Candidata experimental 0.300: https://aanogom429-del.github.io/Fase-manager/lab/experimental.html ; commit main 5371194c7a3e2aabe072c01910a5b9635a2ac5f1. Controles principales simulación libre, probar situación y espacios; versiones anteriores en investigación avanzada. Arranque con 0.300, no 0.292. Motor estable 0.261 y raíz 0.148 no sustituidos. Sin prueba de navegador real de esta interfaz; la prueba numérica no certifica Safari ni despliegue Pages. No declarar unificación guiada completa ni validación científica.

Siguiente hito: validar uso del entrenador en 0.300, unificar transiciones de modo sin perder física ni reglas (incluyendo guardado y restauración), completar trayectoria de rodadura y anticipación, perfiles y recepción; después coordinación de apoyos y finalización, y contraste independiente con Tracking. Priorizar tareas funcionales y registrar criterio de aceptación antes de activar una política. No activar toda la colección antigua ni perseguir números de versión.

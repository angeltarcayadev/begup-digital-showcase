# Análisis estadístico · BEGUP

Resumen del análisis del proyecto final de **Probabilidad y Estadística** (Tecnicatura Superior en Ciencias de Datos e IA, IES N.º 10). El informe completo y la presentación se entregaron por separado; acá están los datos, las medidas y las decisiones que salen de ellos.

## 1. Relevamiento

| Dato | Valor |
| --- | --- |
| Instrumento | Encuesta propia en Google Forms: 27 preguntas en 12 secciones, con saltos |
| Difusión | WhatsApp, del 16 al 20/11/2026 (respuestas válidas entre el 16 y el 18/11) |
| Respuestas | **32** recibidas, **29** válidas (se excluyeron 3 fuera de la población) |
| Población | Estudiantes de nivel superior que cursaron en Jujuy en 2026, de 18 años o más |
| Muestra | 20 de terciario y 9 de universidad · 20 viajan desde otra localidad |
| Muestreo | No probabilístico: por conveniencia y bola de nieve |
| Ética | Anónima, voluntaria, con consentimiento y solo para mayores de 18 |

![Portada del formulario en Google Forms](../assets/encuesta/formA1_portada.png)

## 2. Punto 1 · Variable cuantitativa discreta

**X = días por semana de cursada presencial en 2026** (pregunta P7). Toma valores enteros de 1 a 6.

| Días (xᵢ) | fᵢ | frᵢ | Fᵢ | Frᵢ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 2 | 0,069 | 2 | 0,069 |
| 2 | 3 | 0,103 | 5 | 0,172 |
| 3 | 3 | 0,103 | 8 | 0,276 |
| 4 | 5 | 0,172 | 13 | 0,448 |
| **5** | **13** | **0,448** | 26 | 0,897 |
| 6 | 3 | 0,103 | 29 | 1,000 |
| **Total** | **29** | **1,000** | — | — |

| Medida | Valor | Cálculo |
| --- | --- | --- |
| Media | **4,14 días** | Σ xᵢ·fᵢ / n = 120 / 29 |
| Mediana | **5 días** | El dato 15.º cae en 5 (Fᵢ pasa de 13 a 26) |
| Moda | **5 días** | fᵢ = 13 |
| Desvío estándar muestral | **1,43 días** | Varianza 2,05 |

| Diagrama de bastones | Frecuencia relativa acumulada |
| :---: | :---: |
| ![Diagrama de bastones de los días de cursada](../assets/analisis/grafico1_punto1_bastones.png) | ![Frecuencia relativa acumulada de los días de cursada](../assets/analisis/grafico2_punto1_acumulada.png) |

**Lectura.** La distribución es asimétrica hacia la izquierda: la media (4,14) queda por debajo de la mediana (5) porque unos pocos cursan 1 o 2 días. **21 de 29 (72 %) cursan 4 días o más**: para ellos, cada visita a una oficina o terminal es un día menos de clase o de trabajo.

**Decisión.** Acreditación automática mensual de los boletos y validación digital de la documentación.

## 3. Punto 2 · Variable cualitativa nominal

**Y = situación del estudiante con el BEGUP en 2026** (pregunta P11).

| Situación | fᵢ | % |
| --- | :---: | :---: |
| **Lo tengo o lo tuve este año** | **14** | **48,3** |
| No lo necesito | 7 | 24,1 |
| Lo necesito, pero no lo tramité | 4 | 13,8 |
| Me lo rechazaron por un requisito | 2 | 6,9 |
| No sabía que existía | 2 | 6,9 |
| **Total** | **29** | **100** |

Moda: **«Lo tengo o lo tuve este año»**. En una variable nominal no se calculan media ni mediana.

| Barras | Sectores |
| :---: | :---: |
| ![Gráfico de barras de la situación con el BEGUP](../assets/analisis/grafico3_punto2_barras.png) | ![Gráfico de sectores de la situación con el BEGUP](../assets/analisis/grafico4_punto2_sectores.png) |

**Cruce con la localidad.** Los 9 que no viajan son los 7 que no lo necesitan y los 2 que no sabían que existía. De los **20 que viajan**, 14 tienen el BEGUP y **6 lo necesitan y no lo tienen: 3 de cada 10**. Motivos: el horario de atención choca con la cursada o el trabajo, las filas, no saber cómo hacerlo y el requisito de 2 materias aprobadas.

**Decisión.** Trámite 100 % digital y una prórroga de un cuatrimestre para renovar.

## 4. Datos complementarios

Las preguntas del trámite las respondió solo una parte de la muestra: se leen como evidencia del problema, no como porcentajes generalizables.

| Indicador | Resultado | Base |
| --- | --- | --- |
| Trabajó durante 2026 | 22 de 29 (76 %) | Todos |
| Visitas presenciales en 2026 (inscripción, validación y retiro) | Media 8,1 · mediana 9,5 | 16 que tramitaron |
| Perdió clases u horas de trabajo por el trámite | 10 de 16 | 16 que tramitaron |
| Esperó más de 1 hora la última vez que retiró boletos | 7 de 13 | 13 que retiran en terminal |
| Le descontaron boletos por retirarlos fuera del día asignado | 9 de 13 | 13 que retiran en terminal |
| Usaría una app para tramitar y recibir los boletos | 27 de 29 | Todos |

## 5. Limitaciones

- **Muestra chica:** 29 respuestas, por debajo de las 70 planteadas como mínimo.
- **No es al azar:** la difusión por WhatsApp llegó sobre todo a contactos cercanos; 11 de 29 viajan desde Libertador Gral. San Martín.
- **Sesgo de selección:** en la muestra trabaja el 76 %, frente al 33 % que informa la EPH-INDEC (2.º trimestre de 2026, Jujuy-Palpalá).
- **Datos autodeclarados:** visitas y descuentos dependen de la memoria de cada estudiante; el gasto semanal (P10) se excluyó porque mezclaba unidades.

Por eso los resultados **describen a quienes respondieron** y no se generalizan a todos los estudiantes de Jujuy.

## Fuentes

- Gobierno de Jujuy. BEGUP: Boleto Estudiantil Gratuito Universal y Provincial. begup.jujuy.gob.ar
- INDEC. Encuesta Permanente de Hogares, 2.º trimestre 2026, aglomerado Jujuy-Palpalá.
- Todo Jujuy. Notas sobre el BEGUP 2026.
- Encuesta propia «Encuesta BEGUP 2026», Google Forms.

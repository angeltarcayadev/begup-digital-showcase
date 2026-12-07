# 🚌 BEGUP: de la fila a lo digital

### Encuesta a estudiantes de Jujuy + prototipo funcional para tramitar y viajar sin filas

[![BEGUP: de la fila a lo digital](./assets/banner.png)](https://begup-app.vercel.app)

![Estado](https://img.shields.io/badge/Estado-prototipo%20funcional-F2A900?style=flat-square)
![Estadística](https://img.shields.io/badge/Estadística-encuesta%20propia%20·%20n%20%3D%2029-6A1B9A?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-módulos%20ES-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Vercel%20Functions-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20+%20Storage-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-hosting-000000?style=flat-square&logo=vercel&logoColor=white)
[![Licencia](https://img.shields.io/github/license/angeltarcayadev/begup-digital-showcase?label=licencia&style=flat-square)](https://github.com/angeltarcayadev/begup-digital-showcase/blob/main/LICENSE)

Proyecto final de **Probabilidad y Estadística** sobre el **BEGUP**, el Boleto Estudiantil Gratuito Universal y Provincial de Jujuy. Con una encuesta propia medí cuánto les cuesta a los estudiantes de nivel superior tramitar el boleto, y con esos datos propuse y construí un **prototipo funcional**: el estudiante sube su documentación desde el celular, recibe los boletos del mes y viaja con un QR o con su carnet, que el chofer valida en la máquina **Point**.

Fue desarrollado en la Tecnicatura Superior en Ciencias de Datos e Inteligencia Artificial del **IES N.º 10**, sede Fraile Pintado, y se defendió el **1 de diciembre de 2026**.

> 📊 **29 estudiantes** encuestados: **72 %** cursa 4 días o más por semana, los que tramitaron fueron **8 veces al año** en persona y **27 de 29** usarían una app.

> 🔒 Este repositorio es una muestra: no tiene datos personales ni el código completo. La encuesta fue anónima.

## Miralo

[![App](https://img.shields.io/badge/App-begup--app.vercel.app-F2A900?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=101010)](https://begup-app.vercel.app)
[![Análisis](https://img.shields.io/badge/Análisis-estadístico%20completo-6A1B9A?style=for-the-badge&logo=googlesheets&logoColor=white&labelColor=101010)](documents/analisis_estadistico.md)
[![Portafolio](https://img.shields.io/badge/Ver%20en-mi%20portafolio-E02D2D?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=101010)](https://angeltarcaya.vercel.app)

## 📊 Resultados

| Indicador | Resultado |
| --- | --- |
| Respuestas válidas | **29** de 32 (20 de terciario y 9 de universidad) |
| Días de cursada presencial | Moda **5** · mediana **5** · media **4,1** · desvío **1,43** |
| Cursan 4 días o más por semana | **21 de 29** (72 %) |
| Situación más frecuente con el BEGUP | «Lo tengo o lo tuve» (**14 de 29**) |
| Viajan desde otra localidad y no lo tienen | **6 de 20** (3 de cada 10) |
| Visitas presenciales por año para el trámite | **8,1** en promedio (n = 16) |
| Usarían una app para tramitar y recibir boletos | **27 de 29** |

> Los resultados describen a quienes respondieron: el muestreo no fue al azar y no se generalizan a toda la provincia. 📖 [Ver el análisis completo](./documents/analisis_estadistico.md)

---

## 🧩 El problema

El BEGUP ya tiene un portal online, pero el trámite sigue siendo presencial: **lo digital se sumó al papel en lugar de reemplazarlo.**

- Los **nuevos beneficiarios** tramitan sí o sí en persona, en una oficina.
- Los boletos se **retiran en la terminal** en días asignados; los estudiantes reportan descuentos si van otro día.
- Los **renovantes** cargan la documentación online y después la llevan en papel a validar: doble trabajo.
- Para renovar piden **2 materias aprobadas**, y quien ingresó en una instancia tardía tiene menos tiempo.

Y no es un tema menor: hay unos **25 mil beneficiarios activos**, **33 empresas** y **532 tramos** en la provincia.

## 📈 El análisis

La consigna pedía analizar dos variables de la encuesta.

| Punto | Variable | Tipo | Resultado | Decisión |
| --- | --- | --- | --- | --- |
| 1 | Días por semana de cursada presencial | Cuantitativa discreta | Moda 5 días; 72 % cursa 4 o más | Acreditación automática y validación digital |
| 2 | Situación con el BEGUP | Cualitativa nominal | Moda «Lo tengo»; 6 de 20 que viajan no lo tienen | Trámite 100 % digital y prórroga para renovar |

| Punto 1 · Diagrama de bastones | Punto 2 · Gráfico de barras |
| :---: | :---: |
| ![Diagrama de bastones de los días de cursada presencial](./assets/analisis/grafico1_punto1_bastones.png) | ![Gráfico de barras de la situación con el BEGUP](./assets/analisis/grafico3_punto2_barras.png) |

## ✅ La solución

Que lo digital reemplace al papel: **tramitar, recibir y usar los boletos sin ir a ninguna oficina.** Cada parte responde a uno de los problemas.

| Propuesta | Cómo funciona | Responde a |
| --- | --- | --- |
| Validación digital | DNI con Mi Argentina y constancia con el QR de la institución | Trámite presencial |
| Carga única | Lo que se sube online alcanza: sin fotocopias | Doble trabajo |
| Boletos al celular o al carnet | Se acreditan solos cada mes; la Point del chofer lee el QR o el carnet | Retiro en terminal |
| Prórroga para renovar | Un cuatrimestre más si no llegaste a las 2 materias; la app avisa cuántas faltan | Requisito académico |

> 🎯 **Meta:** pasar de 8 visitas por año a 0, ampliando el portal que ya existe.

### Módulos del prototipo

| Módulo | Ruta | Quién lo usa | Qué hace |
| --- | --- | --- | --- |
| Presentación | `/` | Público | Explica la propuesta y da acceso a las dos vistas |
| Inicio | `/estudiante` | Estudiante | Saldo del mes y estado del trámite |
| Documentos | `/estudiante/documentos` | Estudiante | Sube constancia y analítico y envía el trámite |
| Boletos | `/estudiante/boletos` | Estudiante | Saldo e historial de acreditaciones y viajes |
| Viajar | `/estudiante/viajar` | Estudiante | QR firmado que se renueva cada 45 s |
| Carnet | `/estudiante/carnet` | Estudiante | Carnet tipo SUBE; se puede bloquear si se pierde |
| Máquina Point | `/chofer` | Chofer | Escanea el QR o lee el carnet, registra ida o vuelta y descuenta 1 boleto |

### Validación en la Point

- 🟢 **Boleto válido:** descuenta 1 boleto BEGUP, registra ida o vuelta y muestra el saldo que queda.
- 🔴 **No se puede validar:** QR vencido, carnet bloqueado, trámite no aprobado, sin boletos en el mes o lectura repetida en menos de un minuto. El chofer ve el motivo y se cobra pasaje común.

### Capturas

| Inicio | Documentos | Viajar con QR |
| :---: | :---: | :---: |
| ![Pantalla de inicio del estudiante con el saldo del mes](./assets/app/03_resumen.png) | ![Carga de constancia y analítico desde el celular](./assets/app/04_documentos.png) | ![QR para viajar que se renueva cada 45 segundos](./assets/app/05_viajar_qr.png) |
| **Carnet digital** | **Point: lista para validar** | **Point: boleto válido** |
| ![Carnet BEGUP tipo SUBE con opción de bloqueo](./assets/app/06_carnet.png) | ![Máquina Point del chofer lista para escanear](./assets/app/07_point_lista.png) | ![Máquina Point con el boleto validado](./assets/app/08_point_validado.png) |

---

## 🏗️ Arquitectura

```mermaid
flowchart LR
    subgraph Celulares
        A[Estudiante · /estudiante]
        B[Chofer · /chofer · máquina Point]
    end

    subgraph Vercel["Vercel · funciones Node.js /api"]
        C[Sesión y QR firmados · HMAC-SHA256]
        D[Trámite y acreditación mensual]
        E[Validación de viajes · anti doble lectura]
    end

    F[(Supabase PostgreSQL<br/>estudiantes · trámites · movimientos)]
    G[(Supabase Storage<br/>bucket privado de documentos)]

    A & B -- HTTPS --> Vercel
    Vercel -- service role, solo servidor --> F
    D --> G
```

- **Frontend** en HTML, CSS y JavaScript con módulos ES, sin compilación, pensado primero para el celular.
- **Backend serverless:** una función de Vercel por ruta en `/api`.
- **Base de datos:** Supabase (PostgreSQL). El saldo no se guarda: se calcula como **acreditaciones menos viajes** con una vista.
- **Archivos:** los documentos del trámite van a un bucket privado de Supabase Storage.

## 🔐 Seguridad

- **QR que vence:** el QR para viajar es un token firmado con HMAC-SHA256 que dura **45 segundos**, así una captura de pantalla no sirve después.
- **Sin claves en el navegador:** la clave de Supabase vive solo en las variables de entorno del servidor; las tablas tienen RLS activado y sin políticas públicas.
- **Anti doble lectura:** un mismo estudiante no puede descontar dos viajes en menos de un minuto.
- **Carnet bloqueable:** si se pierde, el titular lo bloquea desde la app y la Point lo rechaza, sin perder boletos.
- **Encuesta anónima:** no se pidió nombre, DNI, correo ni teléfono; la app usa datos ilustrativos.

---

## 📂 Contenido de este repositorio

Este es un **repositorio de muestra**: el código completo de la app es privado.

```
├── assets/
│   ├── app/            → capturas del prototipo
│   ├── analisis/       → tablas y gráficos de los puntos 1 y 2
│   └── encuesta/       → capturas del formulario de Google Forms
├── code_snippets/      → firma del QR, validación de viajes y vista de saldos
└── documents/          → análisis estadístico completo
```

---

## 👥 Créditos

<p align="center">
  <a href="https://github.com/angeltarcayadev">
    <img src="https://github.com/angeltarcayadev.png" alt="Foto de Angel Tarcaya" width="130">
  </a>
  <br>
  <strong>Angel Tarcaya</strong>
  <br>
  <sub>Encuesta · análisis estadístico · diseño y desarrollo full stack del prototipo</sub>
</p>

### Institución

- **Institución formadora:** IES N.º 10, sede Fraile Pintado · Tecnicatura Superior en Ciencias de Datos e Inteligencia Artificial, 2.º año.
- **Materia:** Probabilidad y Estadística · proyecto final 2026.

## Autor

**Angel Eduardo Tarcaya** · Desarrollador web · Datos e IA · Jujuy, Argentina

[![Portafolio](https://img.shields.io/badge/Portafolio-angeltarcaya.vercel.app-E02D2D?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=101010)](https://angeltarcaya.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-angeltarcayadev-181717?style=for-the-badge&logo=github&logoColor=white&labelColor=101010)](https://github.com/angeltarcayadev)
[![Email](https://img.shields.io/badge/Email-angeltarcaya.dev@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white&labelColor=101010)](mailto:angeltarcaya.dev@gmail.com)

✉️ **Contacto:** angeltarcaya.dev@gmail.com

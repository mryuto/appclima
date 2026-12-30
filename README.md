# 🌦️ AppClima

Aplicación web de pronóstico meteorológico para ciudades de **Paraguay**. La página inicial permite elegir un departamento y una ciudad; el pronóstico detallado se muestra en una segunda página.

## ✨ Características

- Pronóstico de 7 días con selección interactiva.
- Selección de una ciudad paraguaya para consultar su pronóstico.
- Selección encadenada de departamento y ciudad.
- Temperatura y condición climática por hora.
- Gráficos de temperatura diarios y semanales.
- Indicadores de máximas, mínimas y promedio.
- Avisos para condiciones meteorológicas severas.
- Cambio entre grados Celsius y Fahrenheit.
- Datos de respaldo locales si la API no está disponible.
- Diseño adaptable para escritorio y dispositivos móviles.

## 🌐 API de datos

Los datos meteorológicos se obtienen de la **API pública de Open-Meteo**:

<https://open-meteo.com/>

Open-Meteo proporciona pronósticos y coordenadas sin requerir una API key ni registro.
Las coordenadas de las ciudades disponibles se mantienen en el diccionario `CITIES` de `app.js`; la URL de consulta se genera con la latitud y longitud de la ciudad seleccionada.

## 🚀 Ejecución local

No requiere instalación de paquetes ni compilación. Sirve la carpeta con un servidor local para usar ambas páginas:

```bash
python3 -m http.server 8000
```

Después, abre <http://localhost:8000> y selecciona departamento y ciudad. El pronóstico se carga en `pronostico.html`.

## 🛠️ Tecnologías

- HTML5
- CSS3
- JavaScript
- Open-Meteo API

## 🤖 Modelo utilizado

La interfaz y la documentación fueron asistidas por **Gemini Helium**.
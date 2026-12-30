# 🌦️ AppClima

Aplicación web de pronóstico meteorológico para **Asunción, Paraguay**. Presenta las condiciones actuales, el pronóstico de siete días, la temperatura por hora y el detalle semanal en una interfaz moderna y adaptable.

## ✨ Características

- Pronóstico de 7 días con selección interactiva.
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

## 🚀 Ejecución local

No requiere instalación de paquetes ni compilación. Puedes abrir `index.html` directamente en el navegador o servir la carpeta con un servidor local:

```bash
python3 -m http.server 8000
```

Después, abre <http://localhost:8000>.

## 🛠️ Tecnologías

- HTML5
- CSS3
- JavaScript
- Open-Meteo API

## 🤖 Modelo utilizado

La interfaz y la documentación fueron asistidas por **Gemini Helium**.
# Trabajo Final – ReactJS & React Native (WE Educación Ejecutiva)

## Descripción general
Este proyecto corresponde al **Trabajo Final** del curso **ReactJS & React Native** de **WE Educación Ejecutiva**. La aplicación fue desarrollada en **React Native** utilizando **Expo** y **Expo Router**, e incluye una navegación por múltiples pantallas, autenticación básica y una calculadora funcional.

## Autor
**Diego Alonso Chiang Meléndez**

## Objetivo del proyecto
Construir una aplicación móvil que integre:
- Navegación por múltiples pantallas (rutas).
- Flujo básico de autenticación (login) y persistencia local.
- Acceso a funcionalidades internas de la app (presentación y calculadora).
- Estructura de proyecto ordenada y escalable.

## Funcionalidades principales
- **Landing**: pantalla inicial con acceso al login.
- **Login**: validación de credenciales y guardado de datos del usuario en almacenamiento local.
- **Home**: pantalla principal para navegar a las secciones internas.
- **Presentación**: muestra información del usuario guardada localmente.
- **Calculadora**: calculadora con operaciones básicas (suma, resta, multiplicación, división), manejo de signos, borrado y limpieza.

## Tecnologías utilizadas
- **React Native**
- **Expo**
- **Expo Router** (enrutamiento por archivos)
- **TypeScript**
- **AsyncStorage** (persistencia local)
- **expo-font** (carga de fuentes)

## Estructura del proyecto (resumen)
- `app/`: rutas y pantallas (Expo Router).
- `components/`: componentes reutilizables (botones, textos, etc.).
- `hooks/`: lógica reutilizable (hook de calculadora).
- `constants/`: constantes del proyecto (tema/colores).
- `styles/`: estilos globales.
- `assets/`: recursos (imágenes y fuentes).

## Cómo ejecutar el proyecto
1. Instalar dependencias:
   - `npm install`
2. Ejecutar en modo desarrollo:
   - `npx expo start`
3. Abrir en:
   - Emulador Android / iOS, o
   - Expo Go (escaneando el QR), o
   - Web (si aplica en tu configuración).

## Notas
- El flujo de autenticación es de carácter académico (credenciales y datos locales) y está orientado a demostrar navegación, estado y persistencia.
- La navegación está organizada con grupos de rutas, por ejemplo `(auth)` y `(app)`, para separar pantallas de autenticación y pantallas internas.

## Licencia
Proyecto académico desarrollado como parte del curso. Uso y distribución sujetos a fines educativos.

# 🏆 Quinielas

App para llevar el seguimiento de las quinielas entre dos personas.

---

## Publicar en 3 pasos (sin configurar nada a mano)

### Paso 1 — Crear cuenta en Vercel e importar el proyecto

[![Publicar en Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fandreagrimaldi0313%2FQuiniela&branch=claude%2Fprediction-pool-app-41X5T&project-name=quinielas&repository-name=quinielas)

1. Haz click en el botón de arriba
2. Si no tienes cuenta, regístrate con **"Continue with GitHub"** (1 click)
3. Haz click en **Deploy** y espera ~30 segundos

> La app se despliega pero muestra “sin base de datos”. El siguiente paso lo resuelve.

---

### Paso 2 — Conectar la base de datos (Neon Postgres, gratis)

Dentro de tu proyecto en Vercel:

1. Click en la pestaña **Storage**
2. Click en **Create Database**
3. Selecciona **Neon Serverless Postgres** → **Continue** → **Create** → **Connect to Project**
4. Vercel re-despliega la app automáticamente ✅

---

### Paso 3 — ¡Lista!

Abre la URL de tu app y compártela con tu esposo.  
Cada uno elige quién es (Andrea / Esposo) en la pantalla de inicio — el dispositivo lo recuerda.

---

## Cómo funciona

| Quién | Puede hacer |
|-------|-------------|
| Andrea | Crear quinielas (partido + su vaticinio) |
| Esposo | Agregar su vaticinio a cada quiniela |
| Cualquiera | Ingresar el premio una vez que ambos vaticinan |
| — | Al guardar el premio, la quiniela queda **bloqueada para siempre** 🔒 |

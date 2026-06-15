# Marketing Hub — Guía de instalación

Plataforma de control de pendientes y campañas para **Essbio · Nuevosur**, con login por correo y datos compartidos en la nube. Cuando termines, tu equipo entrará desde una dirección web, cada quien con su cuenta, y todos verán y editarán la misma información en tiempo real. Nadie sin cuenta puede ver los datos.

Vas a usar dos servicios, ambos con plan gratuito suficiente para 2–5 personas:

- **Supabase** — guarda los datos y maneja el login.
- **Vercel** — publica la aplicación en internet.

No necesitas saber programar. Sí necesitas seguir los pasos con calma. Calcula unos 30–40 minutos la primera vez.

---

## PARTE 1 — Crear la base de datos (Supabase)

1. Entra a **https://supabase.com** y crea una cuenta (puedes usar tu correo o tu cuenta de Google).
2. Haz clic en **New project**.
   - **Name:** `marketing-hub`
   - **Database Password:** inventa una contraseña fuerte y **guárdala** (no la necesitarás seguido, pero no la pierdas).
   - **Region:** elige **South America (São Paulo)** — es la más cercana a Chile.
   - Clic en **Create new project** y espera ~2 minutos a que se prepare.
3. Cuando esté listo, en el menú izquierdo entra a **SQL Editor** → **New query**.
4. Abre el archivo **`supabase-schema.sql`** (incluido en este proyecto), copia **todo** su contenido, pégalo en el editor y haz clic en **Run** (o Ctrl+Enter).
   - Debe decir *Success*. Esto crea las tablas y activa la seguridad.
5. Ve a **Project Settings** (engranaje abajo a la izquierda) → **API**. Copia y guarda estos dos valores, los usarás en la Parte 3:
   - **Project URL** (algo como `https://abcd1234.supabase.co`)
   - **anon public** key (una cadena larga)

### Activar el tiempo real (para que los cambios se vean al instante)
6. En el menú ve a **Database** → **Replication** (o **Publications**). Activa la publicación para las tablas **`tareas`** y **`campanas`**. Si no encuentras esta opción, no pasa nada: la app funciona igual, solo que cada persona verá los cambios de otra al recargar la página.

---

## PARTE 2 — Crear las cuentas de tu equipo

Tú controlas quién entra. Aquí creas una cuenta por persona (2 a 5).

1. En Supabase, menú izquierdo → **Authentication** → **Users** → **Add user** → **Create new user**.
2. Escribe el **correo** de la persona y una **contraseña** temporal. **Importante:** activa o deja marcado **Auto Confirm User** (así la cuenta queda lista sin tener que confirmar por correo).
3. Repite para cada integrante del equipo.
4. Entrégale a cada persona su correo y contraseña. Podrán cambiarla más adelante si lo configuras, pero para empezar así basta.

> Para agregar a alguien nuevo en el futuro, repites este paso. Para quitarle el acceso a alguien, lo eliminas aquí mismo y deja de poder entrar de inmediato.

### (Opcional pero recomendado) Cerrar el registro abierto
5. Ve a **Authentication** → **Providers** → **Email** y **desactiva** "Allow new users to sign up". Así solo entran las personas que tú creaste, y nadie puede auto-registrarse.

---

## PARTE 3 — Publicar la app (Vercel)

Primero subes el código a GitHub (gratis) y luego Vercel lo toma desde ahí.

### 3a. Subir el código a GitHub
1. Crea una cuenta en **https://github.com** si no tienes.
2. Crea un repositorio nuevo (botón **New**): nómbralo `marketing-hub`, déjalo **Private**, y crea.
3. La forma más simple sin usar comandos: en la página del repo vacío, usa **"uploading an existing file"** y arrastra **todos los archivos de esta carpeta** (las carpetas `app`, `components`, `lib` y los archivos sueltos). Confirma con **Commit changes**.
   - **No subas** las carpetas `node_modules` ni `.next` si llegaran a existir, ni el archivo `.env.local`. El `.gitignore` ya las excluye si usas comandos de git.

### 3b. Conectar Vercel
4. Entra a **https://vercel.com** y crea una cuenta **con tu GitHub** (botón "Continue with GitHub").
5. Clic en **Add New… → Project**. Vercel te mostrará tus repos de GitHub: elige **`marketing-hub`** → **Import**.
6. Antes de desplegar, abre la sección **Environment Variables** y agrega las dos que copiaste de Supabase:

   | Name | Value |
   |------|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | tu Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | tu anon public key |

7. Clic en **Deploy** y espera 1–2 minutos.
8. Vercel te dará una dirección, por ejemplo **`https://marketing-hub-xxxx.vercel.app`**. ¡Esa es tu plataforma! Ábrela, inicia sesión con una de las cuentas que creaste y verás el sistema funcionando.

---

## Listo. Cómo se usa el día a día

- Comparte la dirección de Vercel con tu equipo. Cada persona entra con su correo y contraseña.
- Todos trabajan sobre los **mismos datos**. Si alguien crea o edita una tarea, los demás la ven (al instante si activaste el tiempo real, o al recargar si no).
- Para **cerrar sesión**: botón abajo a la izquierda en el menú.
- La plantilla Excel sigue sirviendo para capturar rápido sin conexión y luego vaciar a la plataforma.

---

## Preguntas frecuentes

**¿Es seguro? ¿Puede entrar un tercero?**
No sin una cuenta. Los datos están protegidos por la seguridad a nivel de base de datos (RLS) que activó el script: sin sesión iniciada, las tablas no devuelven nada. La dirección de Vercel puede ser pública, pero al abrirla solo se ve la pantalla de login.

**¿Cuánto cuesta?**
Para 2–5 personas, los planes gratuitos de Supabase y Vercel son suficientes. No se te cobra salvo que crezcas mucho en datos o tráfico.

**¿Y si una persona deja el equipo?**
Eliminas su usuario en Supabase → Authentication → Users. Pierde el acceso de inmediato.

**Recomendación institucional:** como esto aloja información interna de Essbio/Nuevosur, conviene avisar a tu área de TI dónde quedan los datos (Supabase, servidores en la región que elegiste) y validar que cumple las políticas de la empresa.

**¿Quiero que TI o un técnico lo revise?**
Pásale esta carpeta completa. El código es estándar (Next.js + Supabase) y la estructura es la habitual; cualquier desarrollador la entiende en minutos.

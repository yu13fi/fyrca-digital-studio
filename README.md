# FYRCA Studio Digital

Sitio estático de una página y panel privado para administrar planes, adicionales y propuestas comerciales.

## Estructura

```text
index.html                 Sitio público
.gitignore                 Excluye secretos y archivos locales de Git
404.html                   Página para direcciones inexistentes
aviso-legal.html           Información legal del nombre comercial
privacidad.html            Tratamiento de consultas y derechos
assets/css/styles.css      Estilos del sitio
assets/js/main.js          Interacciones, formularios, animaciones y mascota
assets/images/             Certificación y poses de la mascota
assets/images/favicon.svg  Favicon del sitio y del panel
admin/index.html           Panel privado
admin/assets/admin.css     Estilos del panel
admin/assets/admin.js      Autenticación y operaciones de datos
admin/assets/proposal-pdf.js Generación del PDF de propuestas
supabase/rls-policies.sql  Políticas de acceso para las tablas privadas
robots.txt                 Directivas de rastreo (sitemap pendiente del dominio final)
```

Los archivos `main.js` y `styles.css` de la raíz son copias antiguas; el sitio carga los archivos de `assets/`. Editar estos últimos para cambiar la página.

## Vista local

Desde esta carpeta, iniciar un servidor HTTP local con Python:

```powershell
py -m http.server 8000
```

Abrir `http://localhost:8000` en el navegador. Para detener el servidor, presionar `Ctrl+C` en PowerShell. El panel está en `http://localhost:8000/admin/`.

## Datos y acceso

El panel usa Supabase Auth y las tablas `fyrca_plans` y `fyrca_extras`. Las propuestas se convierten en PDF localmente y no se guardan en la base de datos. El navegador contiene una clave publishable; las políticas RLS de Supabase deben restringir las operaciones a la cuenta administradora. La comprobación de UID en JavaScript mejora el flujo de acceso, pero no reemplaza las políticas RLS.

El esquema de las tablas no está incluido en este repositorio. El archivo `supabase/rls-policies.sql` prepara permisos mínimos y políticas RLS para la cuenta administradora configurada en `admin/assets/admin.js`. Confirmar que las cuatro tablas existen y que el UID corresponde a la cuenta correcta antes de ejecutar el SQL desde Supabase SQL Editor. No publicar nunca una clave `service_role` en el navegador.

## Formularios públicos

Los formularios preparan un mensaje en WhatsApp o abren el correo del dispositivo. El visitante revisa y envía el mensaje; el sitio no almacena estas consultas.

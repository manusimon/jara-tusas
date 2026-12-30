# Iniciar una web nueva desde cero

## 1. Crear el proyecto

Elige una carpeta y repositorio independientes para el nuevo cliente. La plantilla contiene código ejecutable y configuración de agentes, skills, CI y despliegue.

Opción GitHub. Crea un repositorio a partir de Web Starter cuando este se haya publicado como repositorio plantilla. Clona el nuevo repositorio y abre su raíz en Codex.

Opción local. Desde la carpeta desarrollo-web, copia la plantilla a una nueva carpeta dentro de clientes, sin dependencias ni artefactos generados. En PowerShell:

```powershell
$origen = (Resolve-Path "./web-starter").Path
$destino = Join-Path (Get-Location).Path "clientes/cliente-nuevo"
if (Test-Path -LiteralPath $destino) {
    throw "La carpeta de destino ya existe."
}
New-Item -ItemType Directory -Path $destino | Out-Null
Get-ChildItem -LiteralPath $origen -Force |
    Where-Object Name -NotIn @(".git", "node_modules", ".astro", "dist", ".wrangler", "test-results", "playwright-report") |
    ForEach-Object { Copy-Item -LiteralPath $_.FullName -Destination $destino -Recurse }
Set-Location -LiteralPath $destino
git init -b main
```

Si utilizas un repositorio ya clonado, omite la inicialización de Git. Comprueba que `AGENTS.md`, `.codex/agents/` y `.agents/skills/` están en la raíz y abre una nueva sesión de Codex allí.

## 2. Configurar el entorno

Instala Node.js 24.16.0 (mínimo 24.14.0), npm y Git. Dentro del proyecto:

```sh
npm ci
npm run dev
```

Abre [http://127.0.0.1:4321/](http://127.0.0.1:4321/).

Actualiza el nombre de paquete en package.json con npm. Por ejemplo, ejecuta `npm pkg set name=web-cliente` y `npm install --package-lock-only --ignore-scripts`. Actualiza el nombre del Worker en wrangler.jsonc cuando conozcas el destino real.

## 3. Requisitos, contenido y diseño

Completa [el cuestionario](cuestionario-cliente.md). Si necesitas su versión comercial A4 o presupuestos y propuestas, utiliza recursos/documentos-comerciales del espacio desarrollo-web. Guarda información privada y documentos definitivos en el expediente del negocio, fuera del repositorio web. La marca del estudio se aplica a esos documentos y cada cliente desarrolla sus propios tokens y estilo. Crea `docs/proyecto/requisitos.md` mediante project-intake y planner. Sigue [el flujo de trabajo](flujo-de-trabajo.md) y registra el diseño aprobado en `docs/proyecto/diseno.md`.

Sustituye la página de ejemplo, nombre, descripción, idioma, páginas, imágenes, identidad de estilos y elementos de navegación por los propios del cliente. Añade los recursos en src/assets o public según su uso y registra en `siteConfig.indexablePaths` las rutas canónicas reales.

Adapta los textos de las pruebas, las rutas y las interacciones a las nuevas páginas. Extiende tests/accessibility.spec.ts a las vistas reales. Elimina las pruebas del ejemplo que correspondan a funcionalidad reemplazada y conserva los controles equivalentes en los recorridos del cliente.

Configura imágenes sociales, favicon de la marca, SEO local y hreflang si corresponde. Mantén los datos sensibles fuera de Git.

## 4. Verificación local

```sh
npm run check
npm run build
npx playwright install chromium
npm test
npm run preview
```

El comando test inicia su propio servidor preview en el puerto 4173 durante la prueba. Para una revisión manual, ejecuta preview por separado cuando terminen las pruebas.

En Windows se puede usar un navegador instalado:

```powershell
$env:PLAYWRIGHT_CHANNEL = "chrome"
npm test
Remove-Item Env:PLAYWRIGHT_CHANNEL
```

Realiza [el checklist](checklist-produccion.md) antes de publicar y guarda los resultados en `docs/proyecto/revision.md`.

## 5. GitHub

Crea el repositorio para ese cliente y establece main como rama principal. GitHub Actions ejecutará CI en PR a main o push a main. Para cambios posteriores utiliza una rama, revisa el diff, ejecuta pruebas y abre el pull request correspondiente.

## 6. Producción indexable y preview

La plantilla compila sin SITE_URL y con noindex. Cuando el contenido, el diseño y el dominio real estén confirmados y quieras preparar la versión pública indexable, configura las dos variables en la misma sesión de build y tests.

PowerShell:

```powershell
$env:SITE_URL = "https://www.example.com"
$env:SITE_INDEXABLE = "true"
npm run build
npm test
npm run deploy -- --dry-run
```

Bash:

```bash
export SITE_URL="https://www.example.com"
export SITE_INDEXABLE="true"
npm run build
npm test
npm run deploy -- --dry-run
```

Sustituye el dominio de ejemplo por el definitivo. Estas variables se consumen al compilar. El build y las pruebas deben usar los mismos valores. Cuando vuelvas a desarrollar un preview, elimina SITE_INDEXABLE o establece `false` y vuelve a compilar. Si cambias de cliente, actualiza o elimina también SITE_URL. Los previews privados requieren protección de acceso.

## 7. Configurar Cloudflare

Para una web estática usa Workers Static Assets. Ajusta `wrangler.jsonc` con el nombre exclusivo del cliente y la fecha de compatibilidad que corresponda. Mantén assets.directory en ./dist, con manejo de 404 y barra final acordes a Astro.

- En Workers Builds vincula el repositorio y la rama aprobados.
- Establece Node.js compatible y SITE_URL / SITE_INDEXABLE como variables de compilación en producción.
- Usa `npm run build` para compilar y `npm run deploy` como comando de despliegue.
- En previews conserva la indexación desactivada. Revisa la configuración específica de previews del proveedor.
- Configura el dominio mediante Cloudflare, preservando registros existentes de correo y otros servicios.

Para publicación manual, la cuenta confirmada debe estar autenticada con el mecanismo autorizado de Wrangler. Tras las comprobaciones, y cuando proceda publicación, ejecuta `npm run deploy`. Un build por sí solo no publica.

Comprueba las rutas, 404, metadatos, sitemap, HTTPS y acciones del usuario en el dominio final. Completa `docs/proyecto/entrega.md`.

[Documentación de Cloudflare Workers para Astro estático](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/)

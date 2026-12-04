# WDC Store

Tienda digital de productos Total Life Changes (Iaso Tea, Delgada, Resolution, NRG y más) con catálogo, kits, carrito y pedido por WhatsApp.
Es un sitio estático: no necesita servidor, base de datos ni instalación.

## Estructura

```
WDC-Store/
├── index.html        Página principal
├── css/styles.css    Diseño y colores
├── js/productos.js   ← EDITA AQUÍ: número de WhatsApp, moneda, productos, precios y kits
├── js/app.js         Lógica del catálogo, carrito y pedido
├── img/              Fotos de productos (.webp) y favicon
└── .nojekyll         Indica a GitHub Pages que publique los archivos tal cual
```

## Publicar en GitHub Pages

1. Crea una cuenta en https://github.com si no tienes una.
2. Crea un repositorio nuevo y público, por ejemplo `wdc-store`.
3. En el repositorio, entra en **Add file → Upload files** y arrastra **el contenido** de la carpeta `WDC-Store` (index.html, css, js, img y .nojekyll). Pulsa **Commit changes**.
   - Si `.nojekyll` no aparece porque está oculto, no pasa nada: el sitio funciona igual.
4. Ve a **Settings → Pages**. En **Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Pulsa **Save**.
5. En uno o dos minutos tu tienda estará en:
   `https://TU-USUARIO.github.io/wdc-store/`

### Con Git (opcional)

```bash
cd WDC-Store
git init
git add .
git commit -m "WDC Store"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/wdc-store.git
git push -u origin main
```

## Configurar antes de vender

Abre `js/productos.js`. En GitHub puedes editarlo con el ícono del lápiz.

```js
const CONFIG={
  whatsapp:'18095551234',   // tu número con código de país, sin + ni espacios
  moneda:'RD$'
};
```

- **Precios:** cambia el valor `p:` de cada producto y de cada kit. El ahorro de los kits se calcula solo.
- **Agregar un producto:** copia un bloque `{id:'...', ...}`, cambia sus datos y sube la foto a `img/` con el mismo nombre que el `id`, por ejemplo `img/nuevo.webp`.
- **Fotos con fondo transparente:** agrega su `id` a la lista `CUT` en `js/app.js` para que se muestren completas, con sombra.

## Dominio propio (opcional)

En **Settings → Pages → Custom domain** escribe tu dominio (por ejemplo `wdcstore.com`) y sigue las instrucciones de DNS que muestra GitHub.

## Aviso

WDC Store es distribuidor independiente. Total Life Changes, Iaso y los nombres de los productos son marcas de sus dueños.
Mantén el aviso de la FDA del pie de página y evita promesas médicas (curar, tratar o prevenir enfermedades) en las descripciones.

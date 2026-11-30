# The Battle Wolfies

Prototipo de estrategia por etapas para navegador. Despliega a tu manada para defender tu base y tomar la del rival.

## Abrir el juego

Abre `index.html` en un navegador moderno. Si abres el archivo directamente, el juego usa las fichas de unidades incluidas en JavaScript. Al servir la carpeta por HTTP, carga las fichas de `units/` y usa los datos de respaldo para cualquier ficha que falle.

## Editar los estilos

```sh
pnpm install --frozen-lockfile
pnpm build
```

Edita `src/styles.css`. El comando de compilación genera `style.css`, que se incluye en el repositorio para conservar el arranque directo y el despliegue estático. Usa `pnpm watch:css` para recompilar al editar la interfaz.

El progreso se guarda localmente en el navegador. El sitio servido por HTTP tiene su propio guardado, asociado al origen desde el que se abre.

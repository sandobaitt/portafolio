// Filtro de la clase .photo: pasa la foto a los dos tonos del sitio, de carbón
// en las sombras a papel en las luces. Los valores de cada canal van de 0 a 1
// y son cinco puntos de la rampa, de lo más oscuro a lo más claro.
const Duotone = () => (
  <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
    <filter id="duotono" colorInterpolationFilters="sRGB">
      <feColorMatrix
        type="matrix"
        values="0.2126 0.7152 0.0722 0 0
                0.2126 0.7152 0.0722 0 0
                0.2126 0.7152 0.0722 0 0
                0 0 0 1 0"
      />
      <feComponentTransfer>
        <feFuncR type="table" tableValues="0.114 0.31 0.56 0.79 0.949" />
        <feFuncG type="table" tableValues="0.114 0.295 0.53 0.75 0.925" />
        <feFuncB type="table" tableValues="0.11 0.265 0.475 0.68 0.882" />
      </feComponentTransfer>
    </filter>
  </svg>
);

export default Duotone;

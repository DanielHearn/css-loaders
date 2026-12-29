const mergingLoader = {
  name: 'Merging',
  date: '2026-12-29T12:00',
  key: 'merging',
  color: '#7c5cd6',
  code: {
    html: `<div class='mergingLoader' role='status' aria-label='Loading'>
  <svg class='mergingLoader__filter' aria-hidden='true' focusable='false'>
    <defs>
      <filter id='mergingGoo'>
        <feGaussianBlur in='SourceGraphic' stdDeviation='6' result='blur'></feGaussianBlur>
        <feColorMatrix in='blur' mode='matrix' values='1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9'></feColorMatrix>
      </filter>
    </defs>
  </svg>
  <div class='mergingLoader__blobs'>
    <span class='mergingLoader__blob' aria-hidden='true'></span>
    <span class='mergingLoader__blob' aria-hidden='true'></span>
  </div>
</div>`,
    css: `.mergingLoader {
  position: relative;
  width: 6em;
  height: 3em;
  margin: 0 auto;
}
.mergingLoader__filter {
  position: absolute;
  width: 0;
  height: 0;
}
.mergingLoader__blobs {
  position: absolute;
  inset: 0;
  filter: url(#mergingGoo);
}
.mergingLoader__blob {
  position: absolute;
  top: 50%;
  width: 2em;
  height: 2em;
  margin-top: -1em;
  border-radius: 50%;
  background-color: white;
}
.mergingLoader__blob:nth-child(1) {
  left: 0;
  animation: mergingRight 1.74s ease-in-out infinite;
}
.mergingLoader__blob:nth-child(2) {
  right: 0;
  animation: mergingLeft 1.74s ease-in-out infinite;
}
@keyframes mergingRight {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(1.32em);
  }
}
@keyframes mergingLeft {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(-1.32em);
  }
}

@media (prefers-reduced-motion: reduce) {
  .mergingLoader,
  .mergingLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    scss: `$mergingSize: 2em;
$mergingTravel: 1.32em;

.mergingLoader {
  position: relative;
  width: 6em;
  height: 3em;
  margin: 0 auto;

  &__filter {
    position: absolute;
    width: 0;
    height: 0;
  }

  &__blobs {
    position: absolute;
    inset: 0;
    filter: url(#mergingGoo);
  }

  &__blob {
    position: absolute;
    top: 50%;
    width: $mergingSize;
    height: $mergingSize;
    margin-top: -($mergingSize / 2);
    border-radius: 50%;
    background-color: white;
    &:nth-child(1) {
      left: 0;
      animation: mergingRight 1.74s ease-in-out infinite;
    }
    &:nth-child(2) {
      right: 0;
      animation: mergingLeft 1.74s ease-in-out infinite;
    }
  }
}

@keyframes mergingRight {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX($mergingTravel); }
}

@keyframes mergingLeft {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(-$mergingTravel); }
}

@media (prefers-reduced-motion: reduce) {
  .mergingLoader,
  .mergingLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `$mergingSize: 2em
$mergingTravel: 1.32em

.mergingLoader
  position: relative
  width: 6em
  height: 3em
  margin: 0 auto
  &__filter
    position: absolute
    width: 0
    height: 0
  &__blobs
    position: absolute
    inset: 0
    filter: url(#mergingGoo)
  &__blob
    position: absolute
    top: 50%
    width: $mergingSize
    height: $mergingSize
    margin-top: -($mergingSize / 2)
    border-radius: 50%
    background-color: white
    &:nth-child(1)
      left: 0
      animation: mergingRight 1.74s ease-in-out infinite
    &:nth-child(2)
      right: 0
      animation: mergingLeft 1.74s ease-in-out infinite

@keyframes mergingRight
  0%, 100%
    transform: translateX(0)
  50%
    transform: translateX($mergingTravel)

@keyframes mergingLeft
  0%, 100%
    transform: translateX(0)
  50%
    transform: translateX(-$mergingTravel)

@media (prefers-reduced-motion: reduce)
  .mergingLoader,
  .mergingLoader *
    animation: none !important
    transition: none !important`,
    less: `@mergingSize: 2em;
@mergingTravel: 1.32em;

.mergingLoader {
  position: relative;
  width: 6em;
  height: 3em;
  margin: 0 auto;
  &__filter {
    position: absolute;
    width: 0;
    height: 0;
  }
  &__blobs {
    position: absolute;
    inset: 0;
    filter: url(#mergingGoo);
  }
  &__blob {
    position: absolute;
    top: 50%;
    width: @mergingSize;
    height: @mergingSize;
    margin-top: -(@mergingSize / 2);
    border-radius: 50%;
    background-color: white;
    &:nth-child(1) {
      left: 0;
      animation: mergingRight 1.74s ease-in-out infinite;
    }
    &:nth-child(2) {
      right: 0;
      animation: mergingLeft 1.74s ease-in-out infinite;
    }
  }
}

@keyframes mergingRight {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(@mergingTravel); }
}

@keyframes mergingLeft {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(-@mergingTravel); }
}

@media (prefers-reduced-motion: reduce) {
  .mergingLoader,
  .mergingLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}
export default mergingLoader

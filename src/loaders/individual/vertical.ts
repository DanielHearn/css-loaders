const verticalLoader = {
  name: 'Vertical',
  date: '2022-08-23',
  key: 'vertical',
  link: 'https://codepen.io/danhearn/pen/xrqpqY',
  color: '#4a79cf',
  code: {
    html: `<div class="verticalLoader" role="status" aria-label="Loading"></div>`,
    css: `.verticalLoader {
  margin: 0 auto;
  width: 1.5em;
  height: 1.5em;
  border-radius: 1.5em;
  background-color: white;
  animation: verticalloaderanim 1s ease-in-out infinite;
  outline: 1px solid transparent;
}

@keyframes verticalloaderanim {
  0% {
    transform: translate(0, -2.5em);
  }
  50% {
    transform: translate(0, 2.5em);
  }
  100% {
    transform: translate(0, -2.5em);
  }
}

@media (prefers-reduced-motion: reduce) {
  .verticalLoader,
  .verticalLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
      scss: `$verticalLoaderSize: 1.5em;

.verticalLoader {
  margin: 0 auto;
  width: $verticalLoaderSize;
  height: $verticalLoaderSize;
  border-radius: $verticalLoaderSize;
  background-color: white;
  animation: verticalloaderanim 1s ease-in-out infinite;
  outline: 1px solid transparent;
}

@keyframes verticalloaderanim {
  0% {transform: translate(0, -2.5em);}
  50% {transform: translate(0, 2.5em);}
  100% {transform: translate(0, -2.5em);}
}

@media (prefers-reduced-motion: reduce) {
  .verticalLoader,
  .verticalLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `$verticalLoaderSize: 1.5em

.verticalLoader
  margin: 0 auto
  width: $verticalLoaderSize
  height: $verticalLoaderSize
  border-radius: $verticalLoaderSize
  background-color: white
  animation: verticalloaderanim 1s ease-in-out infinite
  outline: 1px solid transparent

@keyframes verticalloaderanim
  0%
    transform: translate(0, -2.5em)
  50%
    transform: translate(0, 2.5em)
  100%
    transform: translate(0, -2.5em)

@media (prefers-reduced-motion: reduce)
  .verticalLoader,
  .verticalLoader *
    animation: none !important
    transition: none !important`,
    less: `@verticalLoaderSize: 1.5em;

.verticalLoader {
  margin: 0 auto;
  width: @verticalLoaderSize;
  height: @verticalLoaderSize;
  border-radius: @verticalLoaderSize;
  background-color: white;
  animation: verticalloaderanim 1s ease-in-out infinite;
  outline: 1px solid transparent;
}

@keyframes verticalloaderanim {
  0% {transform: translate(0, -2.5em);}
  50% {transform: translate(0, 2.5em);}
  100% {transform: translate(0, -2.5em);}
}

@media (prefers-reduced-motion: reduce) {
  .verticalLoader,
  .verticalLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}
export default verticalLoader
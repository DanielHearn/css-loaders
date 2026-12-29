const barLoader = {
  name: 'Bar',
  date: '2020-06-10',
  key: 'bar',
  link: 'https://codepen.io/danhearn/pen/aPmjWJ',
  color: '#e6653c',
  code: {
    html: `<div class="barLoader" role="status" aria-label="Loading">
  <div class="barLoader__bar"></div>
</div>`,
    css: `.barLoader {
  width: 10em;
}
.barLoader .barLoader__bar {
  width: 100%;
  opacity: 0;
  height: 1.5em;
  background: #fefefe;
  animation: barLoaderAnim 2.5s infinite cubic-bezier(0.61, 0.33, 0.39, 0.79);
  transform-origin: 0% 50%;
}
@keyframes barLoaderAnim {
  0% {
    transform: scaleX(0);
    opacity: 0;
  }
  5% {
    transform: scaleX(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  95% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .barLoader,
  .barLoader * {
    animation: none !important;
    transition: none !important;
  }
  .barLoader__bar { opacity: 1 !important; transform: scaleX(1) !important; }
}`,
      scss: `$barLoaderTiming: 2.5s;
$barLoaderHeight: 1.5em;
$barLoaderMaxWidth: 10em;
$barLoaderColor: #fefefe;

.barLoader {
  width: $barLoaderMaxWidth;
  &__bar {
    width: 100%;
    opacity: 0;
    height: $barLoaderHeight;
    background: $barLoaderColor;
    animation: barLoaderAnim $barLoaderTiming infinite cubic-bezier(0.61, 0.33, 0.39, 0.79);
    transform-origin: 0% 50%;
  }
}
@keyframes barLoaderAnim {
  0% {
    transform: scaleX(0);
    opacity: 0;
  }
  5% {
    transform: scaleX(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  95% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .barLoader,
  .barLoader * {
    animation: none !important;
    transition: none !important;
  }
  .barLoader__bar { opacity: 1 !important; transform: scaleX(1) !important; }
}`,
    sass: `$barLoaderTiming: 2.5s
$barLoaderHeight: 1.5em
$barLoaderMaxWidth: 10em
$barLoaderColor: #fefefe

.barLoader
  width: $barLoaderMaxWidth
  &__bar
    width: 100%
    opacity: 0
    height: $barLoaderHeight
    background: $barLoaderColor
    animation: barLoaderAnim $barLoaderTiming infinite cubic-bezier(0.61, 0.33, 0.39, 0.79)
    transform-origin: 0% 50%

@keyframes barLoaderAnim
  0%
    transform: scaleX(0)
    opacity: 0
  5%
    transform: scaleX(0)
    opacity: 0
  10%
    opacity: 1
  90%
    opacity: 1
  95%
    transform: scaleX(1)
  100%
    transform: scaleX(1)
    opacity: 0

@media (prefers-reduced-motion: reduce)
  .barLoader,
  .barLoader *
    animation: none !important
    transition: none !important
  .barLoader__bar
    opacity: 1 !important
    transform: scaleX(1) !important`,
    less: `@barLoaderTiming: 2.5s;
@barLoaderHeight: 1.5em;
@barLoaderMaxWidth: 10em;
@barLoaderColor: #fefefe;

.barLoader {
  width: @barLoaderMaxWidth;
  &__bar {
    width: 100%;
    opacity: 0;
    height: @barLoaderHeight;
    background: @barLoaderColor;
    animation: barLoaderAnim @barLoaderTiming infinite cubic-bezier(0.61, 0.33, 0.39, 0.79);
    transform-origin: 0% 50%;
  }
}

@keyframes barLoaderAnim {
  0% {
    transform: scaleX(0);
    opacity: 0;
  }
  5% {
    transform: scaleX(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  95% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .barLoader,
  .barLoader * {
    animation: none !important;
    transition: none !important;
  }
  .barLoader__bar {
    opacity: 1 !important;
    transform: scaleX(1) !important;
  }
}`
  }
}
export default barLoader
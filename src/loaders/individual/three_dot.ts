const threeDotLoader = {
  name: 'Three Dot',
  date: '2022-08-23',
  key: 'three_dot',
  link: 'https://codepen.io/danhearn/pen/VjPpZQ',
  color: '#34bd84',
  code: {
    html: `<div class="threeDotLoader" role="status" aria-label="Loading">
  <div class="threeDotLoader__dot"></div>
  <div class="threeDotLoader__dot"></div>
  <div class="threeDotLoader__dot"></div>
</div>`,
    css: `.threeDotLoader {
  margin: 0 auto;
  width: 5.6em;
}
.threeDotLoader .threeDotLoader__dot {
  width: 1.4em;
  height: 1.4em;
  border-radius: 1.4em;
  background-color: white;
  transform: scale(0);
  display: inline-block;
  animation: threedotloaderanim 1.6s infinite ease-in-out;
}
.threeDotLoader .threeDotLoader__dot:nth-child(1) {
  animation-delay: 0s;
}
.threeDotLoader .threeDotLoader__dot:nth-child(2) {
  animation-delay: 0.25s;
}
.threeDotLoader .threeDotLoader__dot:nth-child(3) {
  animation-delay: 0.5s;
}
.threeDotLoader .threeDotLoader__dot:nth-child(4) {
  animation-delay: 0.75s;
}

@keyframes threedotloaderanim {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1);
  }
  90% {
    transform: scale(0);
  }
  100% {
    transform: scale(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .threeDotLoader,
  .threeDotLoader * {
    animation: none !important;
    transition: none !important;
  }
  .threeDotLoader__dot { transform: scale(1) !important; }
}`,
      scss: `$threeDotLoaderSize: 1.4em;
$threeDotLoaderAnimDelay: 0.25s;

.threeDotLoader {
  margin: 0 auto;
  width: $threeDotLoaderSize * 4;
  &__dot {
    width: $threeDotLoaderSize;
    height: $threeDotLoaderSize;
    border-radius: $threeDotLoaderSize;
    background-color: white;
    transform: scale(0);
    display: inline-block;
    animation: threedotloaderanim 1.6s infinite ease-in-out;
    @for $i from 0 through 3 {
      &:nth-child(#{$i + 1}) {
        animation-delay: $threeDotLoaderAnimDelay * $i;
      }
    }
  }
}

@keyframes threedotloaderanim {
  0% { transform: scale(0); }
  50% { transform: scale(1); }
  90% { transform: scale(0); }
  100% { transform: scale(0); }
}

@media (prefers-reduced-motion: reduce) {
  .threeDotLoader,
  .threeDotLoader * {
    animation: none !important;
    transition: none !important;
  }
  .threeDotLoader__dot { transform: scale(1) !important; }
}`,
    sass: `$threeDotLoaderSize: 1.4em
$threeDotLoaderAnimDelay: 0.25s

.threeDotLoader
  margin: 0 auto
  width: $threeDotLoaderSize * 4
  &__dot
    width: $threeDotLoaderSize
    height: $threeDotLoaderSize
    border-radius: $threeDotLoaderSize
    background-color: white
    transform: scale(0)
    display: inline-block
    animation: threedotloaderanim 1.6s infinite ease-in-out
    @for $i from 0 through 3
      &:nth-child(#{$i + 1})
        animation-delay: $threeDotLoaderAnimDelay * $i

@keyframes threedotloaderanim
  0%
    transform: scale(0)
  50%
    transform: scale(1)
  90%
    transform: scale(0)
  100%
    transform: scale(0)

@media (prefers-reduced-motion: reduce)
  .threeDotLoader,
  .threeDotLoader *
    animation: none !important
    transition: none !important
  .threeDotLoader__dot
    transform: scale(1) !important`,
    less: `@threeDotLoaderSize: 1.4em;
@threeDotLoaderAnimDelay: 0.25s;

.threeDotLoader {
  margin: 0 auto;
  width: @threeDotLoaderSize * 4;
  &__dot {
    width: @threeDotLoaderSize;
    height: @threeDotLoaderSize;
    border-radius: @threeDotLoaderSize;
    background-color: white;
    transform: scale(0);
    display: inline-block;
    animation: threedotloaderanim 1.6s infinite ease-in-out;
    each(range(4), {
      &:nth-child(@{value}) {
        animation-delay: @threeDotLoaderAnimDelay * (@value - 1);
      }
    });
  }
}

@keyframes threedotloaderanim {
  0% { transform: scale(0); }
  50% { transform: scale(1); }
  90% { transform: scale(0); }
  100% { transform: scale(0); }
}

@media (prefers-reduced-motion: reduce) {
  .threeDotLoader,
  .threeDotLoader * {
    animation: none !important;
    transition: none !important;
  }
  .threeDotLoader__dot { transform: scale(1) !important; }
}`
  }
}
export default threeDotLoader
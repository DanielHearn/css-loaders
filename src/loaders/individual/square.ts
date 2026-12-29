const squareLoader = {
  name: 'Square',
  date: '2020-06-10',
  key: 'square',
  link: 'https://codepen.io/danhearn/pen/YWNGYR',
  color: '#d74b48',
  code: {
    html: `<div class="squareLoader" role="status" aria-label="Loading">
  <div class="squareLoader__square"></div>
  <div class="squareLoader__square"></div>
  <div class="squareLoader__square"></div>
  <div class="squareLoader__square"></div>
</div>`,
    css: `.squareLoader {
    max-width: 4em;
}
.squareLoader .squareLoader__square {
  height: 2em;
  width: 2em;
  background-color: white;
  float: right;
  animation: squareLoaderAnim 3s infinite;
}
.squareLoader .squareLoader__square:nth-child(1) {
  float: left;
}
.squareLoader .squareLoader__square:nth-child(1) {
  animation-delay: 0.3s;
}
.squareLoader .squareLoader__square:nth-child(2) {
  animation-delay: 0.6s;
}
.squareLoader .squareLoader__square:nth-child(3) {
  animation-delay: 0.9s;
}
.squareLoader .squareLoader__square:nth-child(4) {
  animation-delay: 1.2s;
}
  
@keyframes squareLoaderAnim {
  0% {
    opacity: 1;
  }
  40% {
    opacity: 0;
  }
  50% {
    opacity: 0;
  }
  90% {
    opacity: 1;
  }
  100% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .squareLoader,
  .squareLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    scss: `$squareTiming: 0.3s;
$squareSize: 4em;

.squareLoader {
  max-width: $squareSize;
  &__square {
    height: $squareSize/2;
    width: $squareSize/2;
    background-color: white;
    float: right;
    animation: squareLoaderAnim 3s infinite; 
    &:nth-child(1) {
      float: left; }
    @for $i from 1 to 5 {
      &:nth-child(#{$i}) {
        animation-delay: $squareTiming*$i;
      }
    }
  }
}
@keyframes squareLoaderAnim {
  0% {opacity: 1;}
  40% {opacity: 0;}
  50% {opacity: 0;}
  90% {opacity: 1;}
  100% {opacity: 1;}
}

@media (prefers-reduced-motion: reduce) {
  .squareLoader,
  .squareLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `@use "sass:math"

$squareTiming: 0.3s
$squareSize: 4em

.squareLoader
  max-width: $squareSize
  &__square
    height: math.div($squareSize, 2)
    width: math.div($squareSize, 2)
    background-color: white
    float: right
    animation: squareLoaderAnim 3s infinite
    &:nth-child(1)
      float: left
    @for $i from 1 through 4
      &:nth-child(#{$i})
        animation-delay: $squareTiming * $i

@keyframes squareLoaderAnim
  0%
    opacity: 1
  40%
    opacity: 0
  50%
    opacity: 0
  90%
    opacity: 1
  100%
    opacity: 1

@media (prefers-reduced-motion: reduce)
  .squareLoader,
  .squareLoader *
    animation: none !important
    transition: none !important`,
    less: `@squareTiming: 0.3s;
@squareSize: 4em;

.squareLoader {
  max-width: @squareSize;
  &__square {
    height: (@squareSize / 2);
    width: (@squareSize / 2);
    background-color: white;
    float: right;
    animation: squareLoaderAnim 3s infinite;
    &:nth-child(1) {
      float: left;
    }
    each(range(4), {
      &:nth-child(@{value}) {
        animation-delay: @squareTiming * @value;
      }
    });
  }
}

@keyframes squareLoaderAnim {
  0% {
    opacity: 1;
  }
  40% {
    opacity: 0;
  }
  50% {
    opacity: 0;
  }
  90% {
    opacity: 1;
  }
  100% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .squareLoader,
  .squareLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}

export default squareLoader
const dualOrbitLoader = {
  name: 'Dual Orbit',
  date: '2022-08-22',
  key: 'dual_orbit',
  link: 'https://codepen.io/danhearn/pen/ZExPMEV',
  color: '#b6599b',
  code: {
    html: `<div class="dualOrbitLoader" role="status" aria-label="Loading">
  <div class="dualOrbitLoader__circle"></div>
  <div class="dualOrbitLoader__orbit"></div>
  <div class="dualOrbitLoader__orbit2">
    <div class="dualOrbitLoader__orbit"></div>
  </div>
</div>`,
    css: `.dualOrbitLoader {
  position: relative;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.dualOrbitLoader__circle {
  width: 3em;
  height: 3em;
  background-color: #fefefe;
  border-radius: 3em;
}
.dualOrbitLoader__orbit {
  position: absolute;
  width: 1.5em;
  height: 1.5em;
  background-color: #fefefe;
  border-radius: 3em;
  animation: 2s dualOrbitLoaderanim infinite linear;
}
.dualOrbitLoader__orbit2 {
  position: absolute;
  width: 1.5em;
  height: 1.5em;
  transform: rotate(180deg);
}

@keyframes dualOrbitLoaderanim {
  from {
    transform: rotate(0deg) translate(-3em) rotate(0deg);
  }
  to {
    transform: rotate(360deg) translate(-3em) rotate(-360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dualOrbitLoader,
  .dualOrbitLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
      scss: `@use "sass:math";

$dualOrbitLoaderSize: 3em;
$dualOrbitLoaderColor: #fefefe;

.dualOrbitLoader {
  position: relative;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  &__circle {
    width: $dualOrbitLoaderSize;
    height: $dualOrbitLoaderSize;
    background-color: $dualOrbitLoaderColor;
    border-radius: $dualOrbitLoaderSize;
  }
  &__orbit {
    position: absolute;
    width: math.div($dualOrbitLoaderSize, 2);
    height: math.div($dualOrbitLoaderSize, 2);
    background-color: $dualOrbitLoaderColor;
    border-radius: $dualOrbitLoaderSize;
    animation: 2s dualOrbitLoaderanim infinite linear;
  }
  &__orbit2 {
    position: absolute;
    width: math.div($dualOrbitLoaderSize, 2);
    height: math.div($dualOrbitLoaderSize, 2);
    transform: rotate(180deg);
  }
}

@keyframes dualOrbitLoaderanim {
  from {
    transform: rotate(0deg) translate(-$dualOrbitLoaderSize) rotate(0deg);
  }
  to {
    transform: rotate(360deg) translate(-$dualOrbitLoaderSize) rotate(-360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dualOrbitLoader,
  .dualOrbitLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `@use "sass:math"

$dualOrbitLoaderSize: 3em
$dualOrbitLoaderColor: #fefefe

.dualOrbitLoader
  position: relative
  top: 0
  display: flex
  align-items: center
  justify-content: center
  &__circle
    width: $dualOrbitLoaderSize
    height: $dualOrbitLoaderSize
    background-color: $dualOrbitLoaderColor
    border-radius: $dualOrbitLoaderSize
  &__orbit
    position: absolute
    width: math.div($dualOrbitLoaderSize, 2)
    height: math.div($dualOrbitLoaderSize, 2)
    background-color: $dualOrbitLoaderColor
    border-radius: $dualOrbitLoaderSize
    animation: 2s dualOrbitLoaderanim infinite linear
  &__orbit2
    position: absolute
    width: math.div($dualOrbitLoaderSize, 2)
    height: math.div($dualOrbitLoaderSize, 2)
    transform: rotate(180deg)

@keyframes dualOrbitLoaderanim
  from
    transform: rotate(0deg) translate(-$dualOrbitLoaderSize) rotate(0deg)
  to
    transform: rotate(360deg) translate(-$dualOrbitLoaderSize) rotate(-360deg)

@media (prefers-reduced-motion: reduce)
  .dualOrbitLoader,
  .dualOrbitLoader *
    animation: none !important
    transition: none !important`,
    less: `@dualOrbitLoaderSize: 3em;
@dualOrbitLoaderColor: #fefefe;

.dualOrbitLoader {
  position: relative;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  &__circle {
    width: @dualOrbitLoaderSize;
    height: @dualOrbitLoaderSize;
    background-color: @dualOrbitLoaderColor;
    border-radius: @dualOrbitLoaderSize;
  }
  &__orbit {
    position: absolute;
    width: (@dualOrbitLoaderSize / 2);
    height: (@dualOrbitLoaderSize / 2);
    background-color: @dualOrbitLoaderColor;
    border-radius: @dualOrbitLoaderSize;
    animation: 2s dualOrbitLoaderanim infinite linear;
  }
  &__orbit2 {
    position: absolute;
    width: (@dualOrbitLoaderSize / 2);
    height: (@dualOrbitLoaderSize / 2);
    transform: rotate(180deg);
  }
}

@keyframes dualOrbitLoaderanim {
  from {
    transform: rotate(0deg) translate(-@dualOrbitLoaderSize) rotate(0deg);
  }
  to {
    transform: rotate(360deg) translate(-@dualOrbitLoaderSize) rotate(-360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dualOrbitLoader,
  .dualOrbitLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}
export default dualOrbitLoader
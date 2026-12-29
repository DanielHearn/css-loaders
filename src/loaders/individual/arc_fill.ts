const loader = {
  name: 'Arc Fill',
  date: '2023-09-03',
  key: 'arc_fill',
  color: '#4eaeaf',
  code: {
    html: `<div class="arcFillLoader" role="status" aria-label="Loading">
  <div class="arcFillLoader__arc"></div>
  <div class="arcFillLoader__background"></div>
  <div class="arcFillLoader__background arcFillLoader__background--2"></div>
</div>`,
    css: `.arcFillLoader {
  width: 60px;
  height: 60px;
  position: relative;
}
.arcFillLoader__arc {
  position: absolute;
  top: 0;
  left: 0;
  border: 6px solid white;
  border-bottom-color: transparent;
  border-left-color: transparent;
  display: inline-block;
  min-width: 15px;
  min-height: 15px;
  padding: 7.5px;
  border-radius: 100%;
  border-bottom-color: transparent;
  animation: arcFillLoaderAnim 1.6s linear infinite;
  z-index: 10;
}
.arcFillLoader__background {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0.4;
  border: 6px solid white;
  border-bottom-color: transparent;
  border-left-color: transparent;
  display: inline-block;
  min-width: 15px;
  min-height: 15px;
  padding: 7.5px;
  border-radius: 100%;
  border-bottom-color: transparent;
}
.arcFillLoader__background--2 {
  transform: rotate(180deg);
}

@keyframes arcFillLoaderAnim {
  100% {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .arcFillLoader,
  .arcFillLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    scss: `@use "sass:math";

$arcFillLoaderSize: 60px;

.arcFillLoader {
  width: $arcFillLoaderSize;
  height: $arcFillLoaderSize;
  position: relative;
  &__arc {
    position: absolute;
    top: 0;
    left: 0;
    border: math.div($arcFillLoaderSize, 10) solid white;
    border-bottom-color: transparent;
    border-left-color: transparent; 
    display: inline-block;
    min-width: math.div($arcFillLoaderSize, 4);
    min-height: math.div($arcFillLoaderSize, 4);
    padding: math.div($arcFillLoaderSize, 8);
    border-radius: 100%;
    border-bottom-color: transparent; 
    animation: arcFillLoaderAnim 1.6s linear infinite;
    z-index: 10;
  }
  &__background {
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0.4;
    border: math.div($arcFillLoaderSize, 10) solid white;
    border-bottom-color: transparent;
    border-left-color: transparent; 
    display: inline-block;
    min-width: math.div($arcFillLoaderSize, 4);
    min-height: math.div($arcFillLoaderSize, 4);
    padding: math.div($arcFillLoaderSize, 8);
    border-radius: 100%;
    border-bottom-color: transparent;
    &--2 {
      transform: rotate(180deg);
    }
  }
}

@keyframes arcFillLoaderAnim {
  100% {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .arcFillLoader,
  .arcFillLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `@use "sass:math"

$arcFillLoaderSize: 60px

.arcFillLoader
  width: $arcFillLoaderSize
  height: $arcFillLoaderSize
  position: relative
  &__arc
    position: absolute
    top: 0
    left: 0
    border: math.div($arcFillLoaderSize, 10) solid white
    border-bottom-color: transparent
    border-left-color: transparent
    display: inline-block
    min-width: math.div($arcFillLoaderSize, 4)
    min-height: math.div($arcFillLoaderSize, 4)
    padding: math.div($arcFillLoaderSize, 8)
    border-radius: 100%
    border-bottom-color: transparent
    animation: arcFillLoaderAnim 1.6s linear infinite
    z-index: 10
  &__background
    position: absolute
    top: 0
    left: 0
    opacity: 0.4
    border: math.div($arcFillLoaderSize, 10) solid white
    border-bottom-color: transparent
    border-left-color: transparent
    display: inline-block
    min-width: math.div($arcFillLoaderSize, 4)
    min-height: math.div($arcFillLoaderSize, 4)
    padding: math.div($arcFillLoaderSize, 8)
    border-radius: 100%
    border-bottom-color: transparent
    &--2
      transform: rotate(180deg)

@keyframes arcFillLoaderAnim
  100%
    transform: rotate(360deg)

@media (prefers-reduced-motion: reduce)
  .arcFillLoader,
  .arcFillLoader *
    animation: none !important
    transition: none !important`,
    less: `@arcFillLoaderSize: 60px;

.arcFillLoader {
  width: @arcFillLoaderSize;
  height: @arcFillLoaderSize;
  position: relative;
  &__arc {
    position: absolute;
    top: 0;
    left: 0;
    border: (@arcFillLoaderSize / 10) solid white;
    border-bottom-color: transparent;
    border-left-color: transparent;
    display: inline-block;
    min-width: (@arcFillLoaderSize / 4);
    min-height: (@arcFillLoaderSize / 4);
    padding: (@arcFillLoaderSize / 8);
    border-radius: 100%;
    border-bottom-color: transparent;
    animation: arcFillLoaderAnim 1.6s linear infinite;
    z-index: 10;
  }
  &__background {
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0.4;
    border: (@arcFillLoaderSize / 10) solid white;
    border-bottom-color: transparent;
    border-left-color: transparent;
    display: inline-block;
    min-width: (@arcFillLoaderSize / 4);
    min-height: (@arcFillLoaderSize / 4);
    padding: (@arcFillLoaderSize / 8);
    border-radius: 100%;
    border-bottom-color: transparent;
    &--2 {
      transform: rotate(180deg);
    }
  }
}

@keyframes arcFillLoaderAnim {
  100% {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .arcFillLoader,
  .arcFillLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  },
}
export default loader

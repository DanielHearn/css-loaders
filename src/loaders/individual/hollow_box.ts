const hollowBoxLoader = {
  name: 'Hollow Box',
  date: '2020-06-10',
  key: 'hollow_box',
  link: 'https://codepen.io/danhearn/pen/MvqgdM',
  color: '#22958b',
  code: {
    html: `<div class="hollowLoader" role="status" aria-label="Loading">
  <div class="hollowLoader__largeBox"></div>
  <div class="hollowLoader__smallBox"></div>
</div>`,
    css: `.hollowLoader {
  width: 3em;
  height: 3em;
  position: relative;
  animation: hollowBoxLoaderAnim 1.25s infinite ease-in-out;
  outline: 1px solid transparent;
}
.hollowLoader .hollowLoader__largeBox {
  height: 3em;
  width: 3em;
  background-color: #ECECEC;
  outline: 1px solid transparent;
  position: absolute;
}
.hollowLoader .hollowLoader__smallBox {
  height: 3em;
  width: 3em;
  background-color: #22958b; //Change to colour of background
  position: absolute;
  z-index: 1;
  outline: 1px solid transparent;
  animation: hollowBoxLoaderSmallBoxAnim 1.25s alternate infinite ease-in-out;
}
@keyframes hollowBoxLoaderSmallBoxAnim {
  0% {
    -webkit-transform: scale(0.2);
    transform: scale(0.2);
  }
  100% {
    -webkit-transform: scale(0.75);
    transform: scale(0.75);
  }
}
@keyframes hollowBoxLoaderAnim {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  100% {
    -webkit-transform: rotate(90deg);
    transform: rotate(90deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hollowLoader,
  .hollowLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
      scss: `$hollowBoxLoaderSize: 3em;
$hollowBoxLoaderLight: #ECECEC;
$hollowBoxLoaderDark: #22958b;
$hollowBoxLoaderTiming: 1.25s;

.hollowLoader {
  width: $hollowBoxLoaderSize;
  height: $hollowBoxLoaderSize;
  position: relative;
  animation: hollowBoxLoaderAnim $hollowBoxLoaderTiming infinite ease-in-out;
  outline: 1px solid transparent;
  &__largeBox {
    height: $hollowBoxLoaderSize;
    width: $hollowBoxLoaderSize;
    background-color: $hollowBoxLoaderLight;
    outline: 1px solid transparent;
    position: absolute;
  }
  &__smallBox {
    height: $hollowBoxLoaderSize;
    width: $hollowBoxLoaderSize;
    background-color: $hollowBoxLoaderDark;
    position: absolute;
    z-index: 1;
    outline: 1px solid transparent;
    animation: hollowBoxLoaderSmallBoxAnim $hollowBoxLoaderTiming alternate infinite ease-in-out;
  }
}
@keyframes hollowBoxLoaderSmallBoxAnim {
  0% { transform: scale(0.2); }
  100% { transform: scale(0.75); }
}
@keyframes hollowBoxLoaderAnim {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(90deg); }
}

@media (prefers-reduced-motion: reduce) {
  .hollowLoader,
  .hollowLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `$hollowBoxLoaderSize: 3em
$hollowBoxLoaderLight: #ECECEC
$hollowBoxLoaderDark: #22958b
$hollowBoxLoaderTiming: 1.25s

.hollowLoader
  width: $hollowBoxLoaderSize
  height: $hollowBoxLoaderSize
  position: relative
  animation: hollowBoxLoaderAnim $hollowBoxLoaderTiming infinite ease-in-out
  outline: 1px solid transparent
  &__largeBox
    height: $hollowBoxLoaderSize
    width: $hollowBoxLoaderSize
    background-color: $hollowBoxLoaderLight
    outline: 1px solid transparent
    position: absolute
  &__smallBox
    height: $hollowBoxLoaderSize
    width: $hollowBoxLoaderSize
    background-color: $hollowBoxLoaderDark
    position: absolute
    z-index: 1
    outline: 1px solid transparent
    animation: hollowBoxLoaderSmallBoxAnim $hollowBoxLoaderTiming alternate infinite ease-in-out

@keyframes hollowBoxLoaderSmallBoxAnim
  0%
    transform: scale(0.2)
  100%
    transform: scale(0.75)

@keyframes hollowBoxLoaderAnim
  0%
    transform: rotate(0deg)
  100%
    transform: rotate(90deg)

@media (prefers-reduced-motion: reduce)
  .hollowLoader,
  .hollowLoader *
    animation: none !important
    transition: none !important`,
    less: `@hollowBoxLoaderSize: 3em;
@hollowBoxLoaderLight: #ECECEC;
@hollowBoxLoaderDark: #22958b;
@hollowBoxLoaderTiming: 1.25s;

.hollowLoader {
  width: @hollowBoxLoaderSize;
  height: @hollowBoxLoaderSize;
  position: relative;
  animation: hollowBoxLoaderAnim @hollowBoxLoaderTiming infinite ease-in-out;
  outline: 1px solid transparent;
  &__largeBox {
    height: @hollowBoxLoaderSize;
    width: @hollowBoxLoaderSize;
    background-color: @hollowBoxLoaderLight;
    outline: 1px solid transparent;
    position: absolute;
  }
  &__smallBox {
    height: @hollowBoxLoaderSize;
    width: @hollowBoxLoaderSize;
    background-color: @hollowBoxLoaderDark;
    position: absolute;
    z-index: 1;
    outline: 1px solid transparent;
    animation: hollowBoxLoaderSmallBoxAnim @hollowBoxLoaderTiming alternate infinite ease-in-out;
  }
}

@keyframes hollowBoxLoaderSmallBoxAnim {
  0% { transform: scale(0.2); }
  100% { transform: scale(0.75); }
}

@keyframes hollowBoxLoaderAnim {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(90deg); }
}

@media (prefers-reduced-motion: reduce) {
  .hollowLoader,
  .hollowLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}

export default hollowBoxLoader
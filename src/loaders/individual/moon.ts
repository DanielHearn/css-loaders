const moonLoader = {
  name: 'Moon',
  date: '2026-12-30T12:00',
  key: 'moon',
  color: '#4c5ba6',
  code: {
    html: `<div class="moonLoader" role="status" aria-label="Loading">
  <div class="moonLoader__halves"></div>
  <div class="moonLoader__shadow"></div>
  <div class="moonLoader__craters"></div>
</div>`,
    css: `.moonLoader {
  position: relative;
  width: 4em;
  height: 4em;
  -webkit-mask: radial-gradient(circle closest-side, black calc(100% - 1px), transparent);
  mask: radial-gradient(circle closest-side, black calc(100% - 1px), transparent);
}
.moonLoader__halves {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, #2b3566 50%, white 50%);
  animation: moonFlip 4s step-end infinite;
}
.moonLoader__shadow {
  position: absolute;
  inset: -0.05em;
  border-radius: 50%;
  background-color: #2b3566;
  animation: moonShadow 4s infinite, moonShade 4s step-end infinite;
}
.moonLoader__craters {
  position: absolute;
  top: 0.9em;
  left: 1em;
  width: 0.8em;
  height: 0.8em;
  border-radius: 50%;
  color: rgba(0, 0, 0, 0.1);
  background-color: currentColor;
  box-shadow: 1.4em 1em 0 0.1em currentColor, 0.2em 1.6em 0 -0.15em currentColor, 1.3em -0.3em 0 -0.2em currentColor;
}

@keyframes moonFlip {
  0% {
    transform: rotate(0deg);
  }
  50%, 100% {
    transform: rotate(180deg);
  }
}

@keyframes moonShadow {
  0%, 50% {
    transform: scaleX(1);
    animation-timing-function: cubic-bezier(0.12, 0, 0.39, 0);
  }
  25%, 75% {
    transform: scaleX(0);
    animation-timing-function: cubic-bezier(0.61, 1, 0.88, 1);
  }
  100% {
    transform: scaleX(1);
  }
}

@keyframes moonShade {
  0%, 75%, 100% {
    background-color: #2b3566;
  }
  25% {
    background-color: white;
  }
}

@media (prefers-reduced-motion: reduce) {
  .moonLoader,
  .moonLoader * {
    animation: none !important;
    transition: none !important;
  }
  .moonLoader__shadow {
    transform: scaleX(0.5) !important;
  }
}`,
    scss: `$moonSize: 4em;
$moonTiming: 4s;
$moonLight: white;
$moonDark: #2b3566;

.moonLoader {
  position: relative;
  width: $moonSize;
  height: $moonSize;
  -webkit-mask: radial-gradient(circle closest-side, black calc(100% - 1px), transparent);
  mask: radial-gradient(circle closest-side, black calc(100% - 1px), transparent);

  &__halves {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, $moonDark 50%, $moonLight 50%);
    animation: moonFlip $moonTiming step-end infinite;
  }

  &__shadow {
    position: absolute;
    inset: -0.05em;
    border-radius: 50%;
    background-color: $moonDark;
    animation: moonShadow $moonTiming infinite, moonShade $moonTiming step-end infinite;
  }

  &__craters {
    position: absolute;
    top: 0.9em;
    left: 1em;
    width: 0.8em;
    height: 0.8em;
    border-radius: 50%;
    color: rgba(0, 0, 0, 0.1);
    background-color: currentColor;
    box-shadow: 1.4em 1em 0 0.1em currentColor, 0.2em 1.6em 0 -0.15em currentColor, 1.3em -0.3em 0 -0.2em currentColor;
  }
}

@keyframes moonFlip {
  0% {
    transform: rotate(0deg);
  }
  50%, 100% {
    transform: rotate(180deg);
  }
}

@keyframes moonShadow {
  0%, 50% {
    transform: scaleX(1);
    animation-timing-function: cubic-bezier(0.12, 0, 0.39, 0);
  }
  25%, 75% {
    transform: scaleX(0);
    animation-timing-function: cubic-bezier(0.61, 1, 0.88, 1);
  }
  100% {
    transform: scaleX(1);
  }
}

@keyframes moonShade {
  0%, 75%, 100% {
    background-color: $moonDark;
  }
  25% {
    background-color: $moonLight;
  }
}

@media (prefers-reduced-motion: reduce) {
  .moonLoader,
  .moonLoader * {
    animation: none !important;
    transition: none !important;
  }
  .moonLoader__shadow {
    transform: scaleX(0.5) !important;
  }
}`,
    sass: `$moonSize: 4em
$moonTiming: 4s
$moonLight: white
$moonDark: #2b3566

.moonLoader
  position: relative
  width: $moonSize
  height: $moonSize
  -webkit-mask: radial-gradient(circle closest-side, black calc(100% - 1px), transparent)
  mask: radial-gradient(circle closest-side, black calc(100% - 1px), transparent)

  &__halves
    position: absolute
    inset: 0
    background: linear-gradient(to right, $moonDark 50%, $moonLight 50%)
    animation: moonFlip $moonTiming step-end infinite

  &__shadow
    position: absolute
    inset: -0.05em
    border-radius: 50%
    background-color: $moonDark
    animation: moonShadow $moonTiming infinite, moonShade $moonTiming step-end infinite

  &__craters
    position: absolute
    top: 0.9em
    left: 1em
    width: 0.8em
    height: 0.8em
    border-radius: 50%
    color: rgba(0, 0, 0, 0.1)
    background-color: currentColor
    box-shadow: 1.4em 1em 0 0.1em currentColor, 0.2em 1.6em 0 -0.15em currentColor, 1.3em -0.3em 0 -0.2em currentColor

@keyframes moonFlip
  0%
    transform: rotate(0deg)
  50%, 100%
    transform: rotate(180deg)

@keyframes moonShadow
  0%, 50%
    transform: scaleX(1)
    animation-timing-function: cubic-bezier(0.12, 0, 0.39, 0)
  25%, 75%
    transform: scaleX(0)
    animation-timing-function: cubic-bezier(0.61, 1, 0.88, 1)
  100%
    transform: scaleX(1)

@keyframes moonShade
  0%, 75%, 100%
    background-color: $moonDark
  25%
    background-color: $moonLight

@media (prefers-reduced-motion: reduce)
  .moonLoader,
  .moonLoader *
    animation: none !important
    transition: none !important
  .moonLoader__shadow
    transform: scaleX(0.5) !important`,
    less: `@moonSize: 4em;
@moonTiming: 4s;
@moonLight: white;
@moonDark: #2b3566;

.moonLoader {
  position: relative;
  width: @moonSize;
  height: @moonSize;
  -webkit-mask: radial-gradient(circle closest-side, black calc(100% - 1px), transparent);
  mask: radial-gradient(circle closest-side, black calc(100% - 1px), transparent);

  &__halves {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, @moonDark 50%, @moonLight 50%);
    animation: moonFlip @moonTiming step-end infinite;
  }

  &__shadow {
    position: absolute;
    inset: -0.05em;
    border-radius: 50%;
    background-color: @moonDark;
    animation: moonShadow @moonTiming infinite, moonShade @moonTiming step-end infinite;
  }

  &__craters {
    position: absolute;
    top: 0.9em;
    left: 1em;
    width: 0.8em;
    height: 0.8em;
    border-radius: 50%;
    color: rgba(0, 0, 0, 0.1);
    background-color: currentColor;
    box-shadow: 1.4em 1em 0 0.1em currentColor, 0.2em 1.6em 0 -0.15em currentColor, 1.3em -0.3em 0 -0.2em currentColor;
  }
}

@keyframes moonFlip {
  0% {
    transform: rotate(0deg);
  }
  50%, 100% {
    transform: rotate(180deg);
  }
}

@keyframes moonShadow {
  0%, 50% {
    transform: scaleX(1);
    animation-timing-function: cubic-bezier(0.12, 0, 0.39, 0);
  }
  25%, 75% {
    transform: scaleX(0);
    animation-timing-function: cubic-bezier(0.61, 1, 0.88, 1);
  }
  100% {
    transform: scaleX(1);
  }
}

@keyframes moonShade {
  0%, 75%, 100% {
    background-color: @moonDark;
  }
  25% {
    background-color: @moonLight;
  }
}

@media (prefers-reduced-motion: reduce) {
  .moonLoader,
  .moonLoader * {
    animation: none !important;
    transition: none !important;
  }
  .moonLoader__shadow {
    transform: scaleX(0.5) !important;
  }
}`
  }
}

export default moonLoader

const liquidLoader = {
  name: 'Liquid',
  date: '2026-12-02',
  key: 'liquid',
  color: '#5d79c7',
  code: {
    html: `<div class="liquidGaugeLoader" role="status" aria-label="Loading">
  <div class="liquidGaugeLoader__liquid"></div>
  <div class="liquidGaugeLoader__bubble"></div>
  <div class="liquidGaugeLoader__bubble"></div>
  <div class="liquidGaugeLoader__bubble"></div>
</div>`,
    css: `.liquidGaugeLoader {
  width: 5em;
  height: 5em;
  position: relative;
  overflow: hidden;
  border: 0.18em solid white;
  border-radius: 50%;
}
.liquidGaugeLoader__liquid {
  width: 140%;
  height: 38%;
  position: absolute;
  left: -20%;
  bottom: -1%;
  background: white;
  will-change: height;
  animation: liquidGaugeLoaderLevel 6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}
.liquidGaugeLoader__liquid::before {
  content: '';
  width: 100%;
  height: 2em;
  position: absolute;
  left: 0;
  top: -1.15em;
  border-radius: 50%;
  background: white;
  will-change: transform;
  animation: liquidGaugeLoaderWave 3.6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}
.liquidGaugeLoader__bubble {
  width: 0.42em;
  height: 0.42em;
  position: absolute;
  bottom: 0.35em;
  left: 1.05em;
  border: 0.08em solid white;
  border-radius: 50%;
  opacity: 0;
  will-change: transform, opacity;
  animation: liquidGaugeLoaderBubble 3.6s cubic-bezier(0.33, 0.1, 0.67, 0.9) infinite;
}
.liquidGaugeLoader__bubble:nth-child(3) {
  left: 2.35em;
  animation-delay: 1.2s;
  animation-duration: 4s;
}
.liquidGaugeLoader__bubble:nth-child(4) {
  left: 3.65em;
  animation-delay: 2.4s;
  animation-duration: 3.4s;
}
@keyframes liquidGaugeLoaderLevel {
  0%,
  100% {
    height: 25%;
  }
  25% {
    height: 46%;
  }
  50% {
    height: 58%;
  }
  75% {
    height: 46%;
  }
}
@keyframes liquidGaugeLoaderWave {
  0% {
    transform: translate3d(-8%, 0, 0) scaleY(0.65);
  }
  50% {
    transform: translate3d(8%, 0, 0) scaleY(1);
  }
  100% {
    transform: translate3d(-8%, 0, 0) scaleY(0.65);
  }
}
@keyframes liquidGaugeLoaderBubble {
  0% {
    transform: translate3d(0, 0, 0) scale(0.6);
    opacity: 0;
  }
  20% {
    opacity: 0.65;
  }
  70% {
    opacity: 0.5;
  }
  100% {
    transform: translate3d(0, -3.2em, 0) scale(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .liquidGaugeLoader,
  .liquidGaugeLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    scss: `$liquidGaugeLoaderSize: 5em;
$liquidGaugeLoaderTiming: 5s;

.liquidGaugeLoader {
  width: $liquidGaugeLoaderSize;
  height: $liquidGaugeLoaderSize;
  position: relative;
  overflow: hidden;
  border: 0.18em solid white;
  border-radius: 50%;

  &__liquid {
    width: 140%;
    height: 38%;
    position: absolute;
    left: -20%;
    bottom: -1%;
    background: white;
    will-change: height;
    animation: liquidGaugeLoaderLevel 6s cubic-bezier(0.45, 0, 0.55, 1) infinite;

    &::before {
      content: '';
      width: 100%;
      height: 2em;
      position: absolute;
      left: 0;
      top: -1.15em;
      border-radius: 50%;
      background: white;
      will-change: transform;
      animation: liquidGaugeLoaderWave 3.6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
    }
  }

  &__bubble {
    width: 0.42em;
    height: 0.42em;
    position: absolute;
    bottom: 0.35em;
    left: 1.05em;
    border: 0.08em solid white;
    border-radius: 50%;
    opacity: 0;
    will-change: transform, opacity;
    animation: liquidGaugeLoaderBubble 3.6s cubic-bezier(0.33, 0.1, 0.67, 0.9) infinite;

    &:nth-child(3) {
      left: 2.35em;
      animation-delay: 1.2s;
      animation-duration: 4s;
    }

    &:nth-child(4) {
      left: 3.65em;
      animation-delay: 2.4s;
      animation-duration: 3.4s;
    }
  }
}

@keyframes liquidGaugeLoaderLevel {
  0%,
  100% {
    height: 25%;
  }
  25% {
    height: 46%;
  }
  50% {
    height: 58%;
  }
  75% {
    height: 46%;
  }
}

@keyframes liquidGaugeLoaderWave {
  0% {
    transform: translate3d(-8%, 0, 0) scaleY(0.65);
  }
  50% {
    transform: translate3d(8%, 0, 0) scaleY(1);
  }
  100% {
    transform: translate3d(-8%, 0, 0) scaleY(0.65);
  }
}

@keyframes liquidGaugeLoaderBubble {
  0% {
    transform: translate3d(0, 0, 0) scale(0.6);
    opacity: 0;
  }
  20% {
    opacity: 0.65;
  }
  70% {
    opacity: 0.5;
  }
  100% {
    transform: translate3d(0, -3.2em, 0) scale(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .liquidGaugeLoader,
  .liquidGaugeLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `$liquidGaugeLoaderSize: 5em
$liquidGaugeLoaderTiming: 5s

.liquidGaugeLoader
  width: $liquidGaugeLoaderSize
  height: $liquidGaugeLoaderSize
  position: relative
  overflow: hidden
  border: 0.18em solid white
  border-radius: 50%
  &__liquid
    width: 140%
    height: 38%
    position: absolute
    left: -20%
    bottom: -1%
    background: white
    will-change: height
    animation: liquidGaugeLoaderLevel 6s cubic-bezier(0.45, 0, 0.55, 1) infinite
    &::before
      content: ''
      width: 100%
      height: 2em
      position: absolute
      left: 0
      top: -1.15em
      border-radius: 50%
      background: white
      will-change: transform
      animation: liquidGaugeLoaderWave 3.6s cubic-bezier(0.45, 0, 0.55, 1) infinite
  &__bubble
    width: 0.42em
    height: 0.42em
    position: absolute
    bottom: 0.35em
    left: 1.05em
    border: 0.08em solid white
    border-radius: 50%
    opacity: 0
    will-change: transform, opacity
    animation: liquidGaugeLoaderBubble 3.6s cubic-bezier(0.33, 0.1, 0.67, 0.9) infinite
    &:nth-child(3)
      left: 2.35em
      animation-delay: 1.2s
      animation-duration: 4s
    &:nth-child(4)
      left: 3.65em
      animation-delay: 2.4s
      animation-duration: 3.4s

@keyframes liquidGaugeLoaderLevel
  0%, 100%
    height: 25%
  25%
    height: 46%
  50%
    height: 58%
  75%
    height: 46%

@keyframes liquidGaugeLoaderWave
  0%
    transform: translate3d(-8%, 0, 0) scaleY(0.65)
  50%
    transform: translate3d(8%, 0, 0) scaleY(1)
  100%
    transform: translate3d(-8%, 0, 0) scaleY(0.65)

@keyframes liquidGaugeLoaderBubble
  0%
    transform: translate3d(0, 0, 0) scale(0.6)
    opacity: 0
  20%
    opacity: 0.65
  70%
    opacity: 0.5
  100%
    transform: translate3d(0, -3.2em, 0) scale(1)
    opacity: 0

@media (prefers-reduced-motion: reduce)
  .liquidGaugeLoader,
  .liquidGaugeLoader *
    animation: none !important
    transition: none !important`,
    less: `@liquidGaugeLoaderSize: 5em;
@liquidGaugeLoaderTiming: 5s;

.liquidGaugeLoader {
  width: @liquidGaugeLoaderSize;
  height: @liquidGaugeLoaderSize;
  position: relative;
  overflow: hidden;
  border: 0.18em solid white;
  border-radius: 50%;
  &__liquid {
    width: 140%;
    height: 38%;
    position: absolute;
    left: -20%;
    bottom: -1%;
    background: white;
    will-change: height;
    animation: liquidGaugeLoaderLevel 6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
    &::before {
      content: '';
      width: 100%;
      height: 2em;
      position: absolute;
      left: 0;
      top: -1.15em;
      border-radius: 50%;
      background: white;
      will-change: transform;
      animation: liquidGaugeLoaderWave 3.6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
    }
  }
  &__bubble {
    width: 0.42em;
    height: 0.42em;
    position: absolute;
    bottom: 0.35em;
    left: 1.05em;
    border: 0.08em solid white;
    border-radius: 50%;
    opacity: 0;
    will-change: transform, opacity;
    animation: liquidGaugeLoaderBubble 3.6s cubic-bezier(0.33, 0.1, 0.67, 0.9) infinite;
    &:nth-child(3) {
      left: 2.35em;
      animation-delay: 1.2s;
      animation-duration: 4s;
    }
    &:nth-child(4) {
      left: 3.65em;
      animation-delay: 2.4s;
      animation-duration: 3.4s;
    }
  }
}

@keyframes liquidGaugeLoaderLevel {
  0%,
  100% {
    height: 25%;
  }
  25% {
    height: 46%;
  }
  50% {
    height: 58%;
  }
  75% {
    height: 46%;
  }
}

@keyframes liquidGaugeLoaderWave {
  0% {
    transform: translate3d(-8%, 0, 0) scaleY(0.65);
  }
  50% {
    transform: translate3d(8%, 0, 0) scaleY(1);
  }
  100% {
    transform: translate3d(-8%, 0, 0) scaleY(0.65);
  }
}

@keyframes liquidGaugeLoaderBubble {
  0% {
    transform: translate3d(0, 0, 0) scale(0.6);
    opacity: 0;
  }
  20% {
    opacity: 0.65;
  }
  70% {
    opacity: 0.5;
  }
  100% {
    transform: translate3d(0, -3.2em, 0) scale(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .liquidGaugeLoader,
  .liquidGaugeLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  },
}

export default liquidLoader

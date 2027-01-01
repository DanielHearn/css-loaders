const metronomeLoader = {
  name: 'Metronome',
  date: '2027-01-01T12:00',
  key: 'metronome',
  color: '#3a8fa3',
  code: {
    html: `<div class="metronomeLoader" role="status" aria-label="Loading">
  <div class="metronomeLoader__body"></div>
  <div class="metronomeLoader__base"></div>
  <div class="metronomeLoader__arm"></div>
</div>`,
    css: `.metronomeLoader {
  position: relative;
  width: 4.4em;
  height: 5em;
}
.metronomeLoader__body {
  position: absolute;
  bottom: 0.8em;
  left: 0.7em;
  width: 3em;
  height: 3.6em;
  background-color: white;
  clip-path: polygon(28% 0, 72% 0, 100% 100%, 0 100%);
}
.metronomeLoader__base {
  position: absolute;
  bottom: 0;
  left: 0.5em;
  width: 3.4em;
  height: 0.6em;
  border-radius: 0.15em;
  background-color: white;
}
.metronomeLoader__arm {
  position: absolute;
  bottom: 1.2em;
  left: 2.1em;
  width: 0.2em;
  height: 3.8em;
  border-radius: 0.1em;
  background-color: #173f4a;
  transform-origin: 50% 100%;
  animation: metronomeSwing 0.9s cubic-bezier(0.37, 0, 0.63, 1) infinite alternate;
}
.metronomeLoader__arm::before {
  content: '';
  position: absolute;
  top: 0.7em;
  left: -0.3em;
  width: 0.8em;
  height: 0.7em;
  border-radius: 0.15em;
  background-color: #173f4a;
}
.metronomeLoader__arm::after {
  content: '';
  position: absolute;
  bottom: -0.25em;
  left: -0.15em;
  width: 0.5em;
  height: 0.5em;
  border-radius: 50%;
  background-color: #173f4a;
}

@keyframes metronomeSwing {
  from {
    transform: rotate(-28deg);
  }
  to {
    transform: rotate(28deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .metronomeLoader,
  .metronomeLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    scss: `$metronomeWidth: 4.4em;
$metronomeHeight: 5em;
$metronomeTiming: 0.9s;
$metronomeAngle: 28deg;
$metronomeBody: white;
$metronomeArm: #173f4a;

.metronomeLoader {
  position: relative;
  width: $metronomeWidth;
  height: $metronomeHeight;

  &__body {
    position: absolute;
    bottom: 0.8em;
    left: 0.7em;
    width: 3em;
    height: 3.6em;
    background-color: $metronomeBody;
    clip-path: polygon(28% 0, 72% 0, 100% 100%, 0 100%);
  }

  &__base {
    position: absolute;
    bottom: 0;
    left: 0.5em;
    width: 3.4em;
    height: 0.6em;
    border-radius: 0.15em;
    background-color: $metronomeBody;
  }

  &__arm {
    position: absolute;
    bottom: 1.2em;
    left: 2.1em;
    width: 0.2em;
    height: 3.8em;
    border-radius: 0.1em;
    background-color: $metronomeArm;
    transform-origin: 50% 100%;
    animation: metronomeSwing $metronomeTiming cubic-bezier(0.37, 0, 0.63, 1) infinite alternate;

    &::before {
      content: '';
      position: absolute;
      top: 0.7em;
      left: -0.3em;
      width: 0.8em;
      height: 0.7em;
      border-radius: 0.15em;
      background-color: $metronomeArm;
    }

    &::after {
      content: '';
      position: absolute;
      bottom: -0.25em;
      left: -0.15em;
      width: 0.5em;
      height: 0.5em;
      border-radius: 50%;
      background-color: $metronomeArm;
    }
  }
}

@keyframes metronomeSwing {
  from {
    transform: rotate(-$metronomeAngle);
  }
  to {
    transform: rotate($metronomeAngle);
  }
}

@media (prefers-reduced-motion: reduce) {
  .metronomeLoader,
  .metronomeLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `$metronomeWidth: 4.4em
$metronomeHeight: 5em
$metronomeTiming: 0.9s
$metronomeAngle: 28deg
$metronomeBody: white
$metronomeArm: #173f4a

.metronomeLoader
  position: relative
  width: $metronomeWidth
  height: $metronomeHeight

  &__body
    position: absolute
    bottom: 0.8em
    left: 0.7em
    width: 3em
    height: 3.6em
    background-color: $metronomeBody
    clip-path: polygon(28% 0, 72% 0, 100% 100%, 0 100%)

  &__base
    position: absolute
    bottom: 0
    left: 0.5em
    width: 3.4em
    height: 0.6em
    border-radius: 0.15em
    background-color: $metronomeBody

  &__arm
    position: absolute
    bottom: 1.2em
    left: 2.1em
    width: 0.2em
    height: 3.8em
    border-radius: 0.1em
    background-color: $metronomeArm
    transform-origin: 50% 100%
    animation: metronomeSwing $metronomeTiming cubic-bezier(0.37, 0, 0.63, 1) infinite alternate

    &::before
      content: ''
      position: absolute
      top: 0.7em
      left: -0.3em
      width: 0.8em
      height: 0.7em
      border-radius: 0.15em
      background-color: $metronomeArm

    &::after
      content: ''
      position: absolute
      bottom: -0.25em
      left: -0.15em
      width: 0.5em
      height: 0.5em
      border-radius: 50%
      background-color: $metronomeArm

@keyframes metronomeSwing
  from
    transform: rotate(-$metronomeAngle)
  to
    transform: rotate($metronomeAngle)

@media (prefers-reduced-motion: reduce)
  .metronomeLoader,
  .metronomeLoader *
    animation: none !important
    transition: none !important`,
    less: `@metronomeWidth: 4.4em;
@metronomeHeight: 5em;
@metronomeTiming: 0.9s;
@metronomeAngle: 28deg;
@metronomeBody: white;
@metronomeArm: #173f4a;

.metronomeLoader {
  position: relative;
  width: @metronomeWidth;
  height: @metronomeHeight;

  &__body {
    position: absolute;
    bottom: 0.8em;
    left: 0.7em;
    width: 3em;
    height: 3.6em;
    background-color: @metronomeBody;
    clip-path: polygon(28% 0, 72% 0, 100% 100%, 0 100%);
  }

  &__base {
    position: absolute;
    bottom: 0;
    left: 0.5em;
    width: 3.4em;
    height: 0.6em;
    border-radius: 0.15em;
    background-color: @metronomeBody;
  }

  &__arm {
    position: absolute;
    bottom: 1.2em;
    left: 2.1em;
    width: 0.2em;
    height: 3.8em;
    border-radius: 0.1em;
    background-color: @metronomeArm;
    transform-origin: 50% 100%;
    animation: metronomeSwing @metronomeTiming cubic-bezier(0.37, 0, 0.63, 1) infinite alternate;

    &::before {
      content: '';
      position: absolute;
      top: 0.7em;
      left: -0.3em;
      width: 0.8em;
      height: 0.7em;
      border-radius: 0.15em;
      background-color: @metronomeArm;
    }

    &::after {
      content: '';
      position: absolute;
      bottom: -0.25em;
      left: -0.15em;
      width: 0.5em;
      height: 0.5em;
      border-radius: 50%;
      background-color: @metronomeArm;
    }
  }
}

@keyframes metronomeSwing {
  from {
    transform: rotate(-@metronomeAngle);
  }
  to {
    transform: rotate(@metronomeAngle);
  }
}

@media (prefers-reduced-motion: reduce) {
  .metronomeLoader,
  .metronomeLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}

export default metronomeLoader

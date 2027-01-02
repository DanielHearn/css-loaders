const eyesLoader = {
  name: 'Eyes',
  date: '2027-01-02T12:00',
  key: 'eyes',
  color: '#6b8e3d',
  code: {
    html: `<div class="eyesLoader" role="status" aria-label="Loading">
  <div class="eyesLoader__eye">
    <div class="eyesLoader__ball"></div>
  </div>
  <div class="eyesLoader__eye">
    <div class="eyesLoader__ball"></div>
  </div>
</div>`,
    css: `.eyesLoader {
  display: flex;
  justify-content: space-between;
  width: 5.3em;
  height: 3.2em;
}
.eyesLoader__eye {
  position: relative;
  width: 2.4em;
  height: 3.2em;
}
.eyesLoader__eye::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0.1em;
  right: 0.1em;
  height: 0.24em;
  margin-top: -0.12em;
  border-radius: 0.12em;
  background-color: white;
}
.eyesLoader__ball {
  position: absolute;
  inset: 0;
  background-color: white;
  clip-path: ellipse(49% 49% at 50% 50%);
  animation: eyesBlink 4s ease-in-out infinite;
}
.eyesLoader__ball::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 1.1em;
  height: 1.3em;
  margin: -0.65em 0 0 -0.55em;
  border-radius: 50%;
  background-color: #26331a;
  animation: eyesLook 4s ease-in-out infinite;
}

@keyframes eyesBlink {
  0%, 41%, 49%, 88%, 96%, 100% {
    clip-path: ellipse(49% 49% at 50% 50%);
  }
  45%, 92% {
    clip-path: ellipse(49% 0% at 50% 50%);
  }
}

@keyframes eyesLook {
  0%, 10%, 96%, 100% {
    transform: translate(0, 0);
  }
  17%, 41% {
    transform: translate(-0.5em, 0.15em);
  }
  49%, 66% {
    transform: translate(0.5em, 0.15em);
  }
  73%, 88% {
    transform: translate(0.25em, -0.6em);
  }
}

@media (prefers-reduced-motion: reduce) {
  .eyesLoader,
  .eyesLoader *,
  .eyesLoader *::after {
    animation: none !important;
    transition: none !important;
  }
}`,
    scss: `$eyesWidth: 2.4em;
$eyesHeight: 3.2em;
$eyesGap: 0.5em;
$eyesTiming: 4s;
$eyesWhite: white;
$eyesPupil: #26331a;

.eyesLoader {
  display: flex;
  justify-content: space-between;
  width: $eyesWidth * 2 + $eyesGap;
  height: $eyesHeight;

  &__eye {
    position: relative;
    width: $eyesWidth;
    height: $eyesHeight;

    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0.1em;
      right: 0.1em;
      height: 0.24em;
      margin-top: -0.12em;
      border-radius: 0.12em;
      background-color: $eyesWhite;
    }
  }

  &__ball {
    position: absolute;
    inset: 0;
    background-color: $eyesWhite;
    clip-path: ellipse(49% 49% at 50% 50%);
    animation: eyesBlink $eyesTiming ease-in-out infinite;

    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 1.1em;
      height: 1.3em;
      margin: -0.65em 0 0 -0.55em;
      border-radius: 50%;
      background-color: $eyesPupil;
      animation: eyesLook $eyesTiming ease-in-out infinite;
    }
  }
}

@keyframes eyesBlink {
  0%, 41%, 49%, 88%, 96%, 100% {
    clip-path: ellipse(49% 49% at 50% 50%);
  }
  45%, 92% {
    clip-path: ellipse(49% 0% at 50% 50%);
  }
}

@keyframes eyesLook {
  0%, 10%, 96%, 100% {
    transform: translate(0, 0);
  }
  17%, 41% {
    transform: translate(-0.5em, 0.15em);
  }
  49%, 66% {
    transform: translate(0.5em, 0.15em);
  }
  73%, 88% {
    transform: translate(0.25em, -0.6em);
  }
}

@media (prefers-reduced-motion: reduce) {
  .eyesLoader,
  .eyesLoader *,
  .eyesLoader *::after {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `$eyesWidth: 2.4em
$eyesHeight: 3.2em
$eyesGap: 0.5em
$eyesTiming: 4s
$eyesWhite: white
$eyesPupil: #26331a

.eyesLoader
  display: flex
  justify-content: space-between
  width: $eyesWidth * 2 + $eyesGap
  height: $eyesHeight

  &__eye
    position: relative
    width: $eyesWidth
    height: $eyesHeight

    &::before
      content: ''
      position: absolute
      top: 50%
      left: 0.1em
      right: 0.1em
      height: 0.24em
      margin-top: -0.12em
      border-radius: 0.12em
      background-color: $eyesWhite

  &__ball
    position: absolute
    inset: 0
    background-color: $eyesWhite
    clip-path: ellipse(49% 49% at 50% 50%)
    animation: eyesBlink $eyesTiming ease-in-out infinite

    &::after
      content: ''
      position: absolute
      top: 50%
      left: 50%
      width: 1.1em
      height: 1.3em
      margin: -0.65em 0 0 -0.55em
      border-radius: 50%
      background-color: $eyesPupil
      animation: eyesLook $eyesTiming ease-in-out infinite

@keyframes eyesBlink
  0%, 41%, 49%, 88%, 96%, 100%
    clip-path: ellipse(49% 49% at 50% 50%)
  45%, 92%
    clip-path: ellipse(49% 0% at 50% 50%)

@keyframes eyesLook
  0%, 10%, 96%, 100%
    transform: translate(0, 0)
  17%, 41%
    transform: translate(-0.5em, 0.15em)
  49%, 66%
    transform: translate(0.5em, 0.15em)
  73%, 88%
    transform: translate(0.25em, -0.6em)

@media (prefers-reduced-motion: reduce)
  .eyesLoader,
  .eyesLoader *,
  .eyesLoader *::after
    animation: none !important
    transition: none !important`,
    less: `@eyesWidth: 2.4em;
@eyesHeight: 3.2em;
@eyesGap: 0.5em;
@eyesTiming: 4s;
@eyesWhite: white;
@eyesPupil: #26331a;

.eyesLoader {
  display: flex;
  justify-content: space-between;
  width: (@eyesWidth * 2 + @eyesGap);
  height: @eyesHeight;

  &__eye {
    position: relative;
    width: @eyesWidth;
    height: @eyesHeight;

    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0.1em;
      right: 0.1em;
      height: 0.24em;
      margin-top: -0.12em;
      border-radius: 0.12em;
      background-color: @eyesWhite;
    }
  }

  &__ball {
    position: absolute;
    inset: 0;
    background-color: @eyesWhite;
    clip-path: ellipse(49% 49% at 50% 50%);
    animation: eyesBlink @eyesTiming ease-in-out infinite;

    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 1.1em;
      height: 1.3em;
      margin: -0.65em 0 0 -0.55em;
      border-radius: 50%;
      background-color: @eyesPupil;
      animation: eyesLook @eyesTiming ease-in-out infinite;
    }
  }
}

@keyframes eyesBlink {
  0%, 41%, 49%, 88%, 96%, 100% {
    clip-path: ellipse(49% 49% at 50% 50%);
  }
  45%, 92% {
    clip-path: ellipse(49% 0% at 50% 50%);
  }
}

@keyframes eyesLook {
  0%, 10%, 96%, 100% {
    transform: translate(0, 0);
  }
  17%, 41% {
    transform: translate(-0.5em, 0.15em);
  }
  49%, 66% {
    transform: translate(0.5em, 0.15em);
  }
  73%, 88% {
    transform: translate(0.25em, -0.6em);
  }
}

@media (prefers-reduced-motion: reduce) {
  .eyesLoader,
  .eyesLoader *,
  .eyesLoader *::after {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}

export default eyesLoader

const bounceLoader = {
  name: 'Bounce',
  date: '2026-12-29',
  key: 'bounce',
  color: '#e8a33d',
  code: {
    html: `<div class="bounceLoader" role="status" aria-label="Loading">
  <span class="bounceLoader__dot" aria-hidden="true"></span>
  <span class="bounceLoader__dot" aria-hidden="true"></span>
  <span class="bounceLoader__dot" aria-hidden="true"></span>
  <span class="bounceLoader__dot" aria-hidden="true"></span>
</div>`,
    css: `.bounceLoader {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  width: 5.6em;
  height: 3em;
  margin: 0 auto;
}
.bounceLoader__dot {
  width: 1.1em;
  height: 1.1em;
  border-radius: 50%;
  background-color: white;
  transform-origin: 50% 100%;
  animation: bounceAnim 1.2s infinite;
}
.bounceLoader__dot:nth-child(1) {
  animation-delay: 0s;
}
.bounceLoader__dot:nth-child(2) {
  animation-delay: 0.12s;
}
.bounceLoader__dot:nth-child(3) {
  animation-delay: 0.24s;
}
.bounceLoader__dot:nth-child(4) {
  animation-delay: 0.36s;
}
@keyframes bounceAnim {
  0% {
    transform: translateY(0) scale(1, 1);
  }
  12% {
    transform: translateY(0) scale(1.15, 0.85);
  }
  35% {
    transform: translateY(-2.2em) scale(0.93, 1.07);
  }
  55% {
    transform: translateY(0) scale(1.1, 0.9);
  }
  68% {
    transform: translateY(-0.6em) scale(1, 1);
  }
  80% {
    transform: translateY(0) scale(1.03, 0.97);
  }
  88%, 100% {
    transform: translateY(0) scale(1, 1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bounceLoader,
  .bounceLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    scss: `$bounceDotSize: 1.1em;
$bounceLift: 2.2em;

.bounceLoader {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  width: 5.6em;
  height: 3em;
  margin: 0 auto;

  &__dot {
    width: $bounceDotSize;
    height: $bounceDotSize;
    border-radius: 50%;
    background-color: white;
    transform-origin: 50% 100%;
    animation: bounceAnim 1.2s infinite;
    @for $i from 0 through 3 {
      &:nth-child(#{$i + 1}) {
        animation-delay: 0.12s * $i;
      }
    }
  }
}

@keyframes bounceAnim {
  0% { transform: translateY(0) scale(1, 1); }
  12% { transform: translateY(0) scale(1.15, 0.85); }
  35% { transform: translateY(-$bounceLift) scale(0.93, 1.07); }
  55% { transform: translateY(0) scale(1.1, 0.9); }
  68% { transform: translateY(-0.6em) scale(1, 1); }
  80% { transform: translateY(0) scale(1.03, 0.97); }
  88%, 100% { transform: translateY(0) scale(1, 1); }
}

@media (prefers-reduced-motion: reduce) {
  .bounceLoader,
  .bounceLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `$bounceDotSize: 1.1em
$bounceLift: 2.2em

.bounceLoader
  display: flex
  align-items: flex-end
  justify-content: space-between
  width: 5.6em
  height: 3em
  margin: 0 auto
  &__dot
    width: $bounceDotSize
    height: $bounceDotSize
    border-radius: 50%
    background-color: white
    transform-origin: 50% 100%
    animation: bounceAnim 1.2s infinite
    @for $i from 0 through 3
      &:nth-child(#{$i + 1})
        animation-delay: 0.12s * $i

@keyframes bounceAnim
  0%
    transform: translateY(0) scale(1, 1)
  12%
    transform: translateY(0) scale(1.15, 0.85)
  35%
    transform: translateY(-$bounceLift) scale(0.93, 1.07)
  55%
    transform: translateY(0) scale(1.1, 0.9)
  68%
    transform: translateY(-0.6em) scale(1, 1)
  80%
    transform: translateY(0) scale(1.03, 0.97)
  88%, 100%
    transform: translateY(0) scale(1, 1)

@media (prefers-reduced-motion: reduce)
  .bounceLoader,
  .bounceLoader *
    animation: none !important
    transition: none !important`,
    less: `@bounceDotSize: 1.1em;
@bounceLift: 2.2em;

.bounceLoader {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  width: 5.6em;
  height: 3em;
  margin: 0 auto;
  &__dot {
    width: @bounceDotSize;
    height: @bounceDotSize;
    border-radius: 50%;
    background-color: white;
    transform-origin: 50% 100%;
    animation: bounceAnim 1.2s infinite;
    each(range(4), {
      &:nth-child(@{value}) {
        animation-delay: 0.12s * (@value - 1);
      }
    });
  }
}

@keyframes bounceAnim {
  0% { transform: translateY(0) scale(1, 1); }
  12% { transform: translateY(0) scale(1.15, 0.85); }
  35% { transform: translateY(-@bounceLift) scale(0.93, 1.07); }
  55% { transform: translateY(0) scale(1.1, 0.9); }
  68% { transform: translateY(-0.6em) scale(1, 1); }
  80% { transform: translateY(0) scale(1.03, 0.97); }
  88%, 100% { transform: translateY(0) scale(1, 1); }
}

@media (prefers-reduced-motion: reduce) {
  .bounceLoader,
  .bounceLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}
export default bounceLoader

const bookLoader = {
  name: 'Book',
  date: '2026-12-31T12:00',
  key: 'book',
  color: '#b5654a',
  code: {
    html: `<div class="bookLoader" role="status" aria-label="Loading">
  <div class="bookLoader__page"></div>
  <div class="bookLoader__page"></div>
  <div class="bookLoader__page"></div>
  <div class="bookLoader__page"></div>
  <div class="bookLoader__page"></div>
</div>`,
    css: `.bookLoader {
  position: relative;
  width: 5.7em;
  height: 3.8em;
  border-radius: 0.3em;
  box-shadow: 0 0 0 0.25em #4a2a1e;
  perspective: 13.3em;
  transform-style: preserve-3d;
}
.bookLoader__page {
  position: absolute;
  top: 0;
  left: 50%;
  width: 50%;
  height: 100%;
  border-radius: 0 0.3em 0.3em 0;
  background-color: white;
  background-image: linear-gradient(to right, rgba(0, 0, 0, 0.18), transparent 18%), repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.12) 0, rgba(0, 0, 0, 0.12) 0.2em, transparent 0.2em, transparent 0.5em);
  background-size: 100% 100%, 60% 2.7em;
  background-position: 0 0, center;
  background-repeat: no-repeat;
  transform-origin: left center;
}
.bookLoader__page:nth-child(1) {
  transform: rotateY(-180deg);
}
.bookLoader__page:nth-child(n+3) {
  animation: bookTurn 2.4s ease-in-out infinite;
}
.bookLoader__page:nth-child(4) {
  animation-delay: 0.8s;
}
.bookLoader__page:nth-child(5) {
  animation-delay: 1.6s;
}

@keyframes bookTurn {
  0% {
    transform: rotateY(0deg);
    opacity: 1;
    background-color: white;
  }
  30% {
    background-color: #c4bcb8;
  }
  60%, 90% {
    transform: rotateY(-180deg);
    opacity: 1;
    background-color: white;
  }
  100% {
    transform: rotateY(-180deg);
    opacity: 0;
    background-color: white;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bookLoader,
  .bookLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    scss: `$bookWidth: 5.7em;
$bookHeight: 3.8em;
$bookTiming: 2.4s;
$bookPaper: white;
$bookShade: #c4bcb8;
$bookInk: rgba(0, 0, 0, 0.12);

.bookLoader {
  position: relative;
  width: $bookWidth;
  height: $bookHeight;
  border-radius: 0.3em;
  box-shadow: 0 0 0 0.25em #4a2a1e;
  perspective: 13.3em;
  transform-style: preserve-3d;

  &__page {
    position: absolute;
    top: 0;
    left: 50%;
    width: 50%;
    height: 100%;
    border-radius: 0 0.3em 0.3em 0;
    background-color: $bookPaper;
    background-image: linear-gradient(to right, rgba(0, 0, 0, 0.18), transparent 18%), repeating-linear-gradient(to bottom, $bookInk 0, $bookInk 0.2em, transparent 0.2em, transparent 0.5em);
    background-size: 100% 100%, 60% 2.7em;
    background-position: 0 0, center;
    background-repeat: no-repeat;
    transform-origin: left center;

    &:nth-child(1) {
      transform: rotateY(-180deg);
    }

    &:nth-child(n+3) {
      animation: bookTurn $bookTiming ease-in-out infinite;
    }

    &:nth-child(4) {
      animation-delay: 0.8s;
    }

    &:nth-child(5) {
      animation-delay: 1.6s;
    }
  }
}

@keyframes bookTurn {
  0% {
    transform: rotateY(0deg);
    opacity: 1;
    background-color: $bookPaper;
  }
  30% {
    background-color: $bookShade;
  }
  60%, 90% {
    transform: rotateY(-180deg);
    opacity: 1;
    background-color: $bookPaper;
  }
  100% {
    transform: rotateY(-180deg);
    opacity: 0;
    background-color: $bookPaper;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bookLoader,
  .bookLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `$bookWidth: 5.7em
$bookHeight: 3.8em
$bookTiming: 2.4s
$bookPaper: white
$bookShade: #c4bcb8
$bookInk: rgba(0, 0, 0, 0.12)

.bookLoader
  position: relative
  width: $bookWidth
  height: $bookHeight
  border-radius: 0.3em
  box-shadow: 0 0 0 0.25em #4a2a1e
  perspective: 13.3em
  transform-style: preserve-3d

  &__page
    position: absolute
    top: 0
    left: 50%
    width: 50%
    height: 100%
    border-radius: 0 0.3em 0.3em 0
    background-color: $bookPaper
    background-image: linear-gradient(to right, rgba(0, 0, 0, 0.18), transparent 18%), repeating-linear-gradient(to bottom, $bookInk 0, $bookInk 0.2em, transparent 0.2em, transparent 0.5em)
    background-size: 100% 100%, 60% 2.7em
    background-position: 0 0, center
    background-repeat: no-repeat
    transform-origin: left center

    &:nth-child(1)
      transform: rotateY(-180deg)

    &:nth-child(n+3)
      animation: bookTurn $bookTiming ease-in-out infinite

    &:nth-child(4)
      animation-delay: 0.8s

    &:nth-child(5)
      animation-delay: 1.6s

@keyframes bookTurn
  0%
    transform: rotateY(0deg)
    opacity: 1
    background-color: $bookPaper
  30%
    background-color: $bookShade
  60%, 90%
    transform: rotateY(-180deg)
    opacity: 1
    background-color: $bookPaper
  100%
    transform: rotateY(-180deg)
    opacity: 0
    background-color: $bookPaper

@media (prefers-reduced-motion: reduce)
  .bookLoader,
  .bookLoader *
    animation: none !important
    transition: none !important`,
    less: `@bookWidth: 5.7em;
@bookHeight: 3.8em;
@bookTiming: 2.4s;
@bookPaper: white;
@bookShade: #c4bcb8;
@bookInk: rgba(0, 0, 0, 0.12);

.bookLoader {
  position: relative;
  width: @bookWidth;
  height: @bookHeight;
  border-radius: 0.3em;
  box-shadow: 0 0 0 0.25em #4a2a1e;
  perspective: 13.3em;
  transform-style: preserve-3d;

  &__page {
    position: absolute;
    top: 0;
    left: 50%;
    width: 50%;
    height: 100%;
    border-radius: 0 0.3em 0.3em 0;
    background-color: @bookPaper;
    background-image: linear-gradient(to right, rgba(0, 0, 0, 0.18), transparent 18%), repeating-linear-gradient(to bottom, @bookInk 0, @bookInk 0.2em, transparent 0.2em, transparent 0.5em);
    background-size: 100% 100%, 60% 2.7em;
    background-position: 0 0, center;
    background-repeat: no-repeat;
    transform-origin: left center;

    &:nth-child(1) {
      transform: rotateY(-180deg);
    }

    &:nth-child(n+3) {
      animation: bookTurn @bookTiming ease-in-out infinite;
    }

    &:nth-child(4) {
      animation-delay: 0.8s;
    }

    &:nth-child(5) {
      animation-delay: 1.6s;
    }
  }
}

@keyframes bookTurn {
  0% {
    transform: rotateY(0deg);
    opacity: 1;
    background-color: @bookPaper;
  }
  30% {
    background-color: @bookShade;
  }
  60%, 90% {
    transform: rotateY(-180deg);
    opacity: 1;
    background-color: @bookPaper;
  }
  100% {
    transform: rotateY(-180deg);
    opacity: 0;
    background-color: @bookPaper;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bookLoader,
  .bookLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}

export default bookLoader

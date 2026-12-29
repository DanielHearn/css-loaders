const pixelDissolveLoader = {
  name: 'Pixel Dissolve',
  date: '2026-12-02',
  key: 'pixel_dissolve',
  color: '#b94f87',
  code: {
    html: `<div class="pixelDissolveLoader" role="status" aria-label="Loading">
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
  <span aria-hidden="true"></span>
</div>`,
    css: `.pixelDissolveLoader {
  width: 4.5em;
  height: 4.5em;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(5, 1fr);
  gap: 0.12em;
}
.pixelDissolveLoader span {
  background: white;
  border-radius: 0.08em;
  will-change: transform, opacity;
  animation: pixelDissolveRipple 2.88s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
.pixelDissolveLoader span:nth-child(8),
.pixelDissolveLoader span:nth-child(12),
.pixelDissolveLoader span:nth-child(14),
.pixelDissolveLoader span:nth-child(18) {
  animation-delay: 0.144s;
}
.pixelDissolveLoader span:nth-child(7),
.pixelDissolveLoader span:nth-child(9),
.pixelDissolveLoader span:nth-child(17),
.pixelDissolveLoader span:nth-child(19) {
  animation-delay: 0.216s;
}
.pixelDissolveLoader span:nth-child(3),
.pixelDissolveLoader span:nth-child(11),
.pixelDissolveLoader span:nth-child(15),
.pixelDissolveLoader span:nth-child(23) {
  animation-delay: 0.288s;
}
.pixelDissolveLoader span:nth-child(2),
.pixelDissolveLoader span:nth-child(4),
.pixelDissolveLoader span:nth-child(6),
.pixelDissolveLoader span:nth-child(10),
.pixelDissolveLoader span:nth-child(16),
.pixelDissolveLoader span:nth-child(20),
.pixelDissolveLoader span:nth-child(22),
.pixelDissolveLoader span:nth-child(24) {
  animation-delay: 0.36s;
}
.pixelDissolveLoader span:nth-child(1),
.pixelDissolveLoader span:nth-child(5),
.pixelDissolveLoader span:nth-child(21),
.pixelDissolveLoader span:nth-child(25) {
  animation-delay: 0.432s;
}
@keyframes pixelDissolveRipple {
  0%, 15%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  40%, 65% {
    transform: scale(0.2);
    opacity: 0.12;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pixelDissolveLoader span {
    animation: none;
  }
}`,
    scss: `$pixelDissolveLoaderSize: 4.5em;
$pixelDissolveLoaderGap: 0.12em;
$pixelDissolveLoaderTiming: 2.88s;

.pixelDissolveLoader {
  width: $pixelDissolveLoaderSize;
  height: $pixelDissolveLoaderSize;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(5, 1fr);
  gap: $pixelDissolveLoaderGap;

  span {
    background: white;
    border-radius: 0.08em;
    will-change: transform, opacity;
    animation: pixelDissolveRipple $pixelDissolveLoaderTiming cubic-bezier(0.65, 0, 0.35, 1) infinite;

    &:nth-child(8),
    &:nth-child(12),
    &:nth-child(14),
    &:nth-child(18) {
      animation-delay: 0.144s;
    }

    &:nth-child(7),
    &:nth-child(9),
    &:nth-child(17),
    &:nth-child(19) {
      animation-delay: 0.216s;
    }

    &:nth-child(3),
    &:nth-child(11),
    &:nth-child(15),
    &:nth-child(23) {
      animation-delay: 0.288s;
    }

    &:nth-child(2),
    &:nth-child(4),
    &:nth-child(6),
    &:nth-child(10),
    &:nth-child(16),
    &:nth-child(20),
    &:nth-child(22),
    &:nth-child(24) {
      animation-delay: 0.36s;
    }

    &:nth-child(1),
    &:nth-child(5),
    &:nth-child(21),
    &:nth-child(25) {
      animation-delay: 0.432s;
    }
  }
}

@keyframes pixelDissolveRipple {
  0%, 15%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  40%, 65% {
    transform: scale(0.2);
    opacity: 0.12;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pixelDissolveLoader span {
    animation: none;
  }
}`,
    sass: `$pixelDissolveLoaderSize: 4.5em
$pixelDissolveLoaderGap: 0.12em
$pixelDissolveLoaderTiming: 2.88s

.pixelDissolveLoader
  width: $pixelDissolveLoaderSize
  height: $pixelDissolveLoaderSize
  display: grid
  grid-template-columns: repeat(5, 1fr)
  grid-template-rows: repeat(5, 1fr)
  gap: $pixelDissolveLoaderGap
  span
    background: white
    border-radius: 0.08em
    will-change: transform, opacity
    animation: pixelDissolveRipple $pixelDissolveLoaderTiming cubic-bezier(0.65, 0, 0.35, 1) infinite
    &:nth-child(8),
    &:nth-child(12),
    &:nth-child(14),
    &:nth-child(18)
      animation-delay: 0.144s
    &:nth-child(7),
    &:nth-child(9),
    &:nth-child(17),
    &:nth-child(19)
      animation-delay: 0.216s
    &:nth-child(3),
    &:nth-child(11),
    &:nth-child(15),
    &:nth-child(23)
      animation-delay: 0.288s
    &:nth-child(2),
    &:nth-child(4),
    &:nth-child(6),
    &:nth-child(10),
    &:nth-child(16),
    &:nth-child(20),
    &:nth-child(22),
    &:nth-child(24)
      animation-delay: 0.36s
    &:nth-child(1),
    &:nth-child(5),
    &:nth-child(21),
    &:nth-child(25)
      animation-delay: 0.432s

@keyframes pixelDissolveRipple
  0%, 15%, 100%
    transform: scale(1)
    opacity: 1
  40%, 65%
    transform: scale(0.2)
    opacity: 0.12

@media (prefers-reduced-motion: reduce)
  .pixelDissolveLoader span
    animation: none`,
    less: `@pixelDissolveLoaderSize: 4.5em;
@pixelDissolveLoaderGap: 0.12em;
@pixelDissolveLoaderTiming: 2.88s;

.pixelDissolveLoader {
  width: @pixelDissolveLoaderSize;
  height: @pixelDissolveLoaderSize;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(5, 1fr);
  gap: @pixelDissolveLoaderGap;
  span {
    background: white;
    border-radius: 0.08em;
    will-change: transform, opacity;
    animation: pixelDissolveRipple @pixelDissolveLoaderTiming cubic-bezier(0.65, 0, 0.35, 1) infinite;
    &:nth-child(8),
    &:nth-child(12),
    &:nth-child(14),
    &:nth-child(18) {
      animation-delay: 0.144s;
    }
    &:nth-child(7),
    &:nth-child(9),
    &:nth-child(17),
    &:nth-child(19) {
      animation-delay: 0.216s;
    }
    &:nth-child(3),
    &:nth-child(11),
    &:nth-child(15),
    &:nth-child(23) {
      animation-delay: 0.288s;
    }
    &:nth-child(2),
    &:nth-child(4),
    &:nth-child(6),
    &:nth-child(10),
    &:nth-child(16),
    &:nth-child(20),
    &:nth-child(22),
    &:nth-child(24) {
      animation-delay: 0.36s;
    }
    &:nth-child(1),
    &:nth-child(5),
    &:nth-child(21),
    &:nth-child(25) {
      animation-delay: 0.432s;
    }
  }
}

@keyframes pixelDissolveRipple {
  0%, 15%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  40%, 65% {
    transform: scale(0.2);
    opacity: 0.12;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pixelDissolveLoader span {
    animation: none;
  }
}`
  },
}

export default pixelDissolveLoader

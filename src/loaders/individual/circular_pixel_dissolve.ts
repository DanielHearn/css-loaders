const circularPixelDissolveLoader = {
  name: 'Circular Pixel Dissolve',
  date: '2026-12-06',
  key: 'circular_pixel_dissolve',
  color: '#b94f87',
  code: {
    html: `<div class="circularPixelDissolveLoader" role="status" aria-label="Loading">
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
    css: `.circularPixelDissolveLoader {
  width: 5em;
  height: 5em;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(7, 1fr);
  gap: 0.1em;
}
.circularPixelDissolveLoader span {
  background: white;
  border-radius: 0.08em;
  animation: circularPixelDissolveRipple 2.4s ease-in-out infinite;
}
.circularPixelDissolveLoader span:nth-child(1),
.circularPixelDissolveLoader span:nth-child(2),
.circularPixelDissolveLoader span:nth-child(6),
.circularPixelDissolveLoader span:nth-child(7),
.circularPixelDissolveLoader span:nth-child(8),
.circularPixelDissolveLoader span:nth-child(14),
.circularPixelDissolveLoader span:nth-child(36),
.circularPixelDissolveLoader span:nth-child(42),
.circularPixelDissolveLoader span:nth-child(43),
.circularPixelDissolveLoader span:nth-child(44),
.circularPixelDissolveLoader span:nth-child(48),
.circularPixelDissolveLoader span:nth-child(49) {
  visibility: hidden;
}
.circularPixelDissolveLoader span:nth-child(25) {
  animation-delay: 0s;
}
.circularPixelDissolveLoader span:nth-child(17),
.circularPixelDissolveLoader span:nth-child(18),
.circularPixelDissolveLoader span:nth-child(19),
.circularPixelDissolveLoader span:nth-child(24),
.circularPixelDissolveLoader span:nth-child(26),
.circularPixelDissolveLoader span:nth-child(31),
.circularPixelDissolveLoader span:nth-child(32),
.circularPixelDissolveLoader span:nth-child(33) {
  animation-delay: 0.12s;
}
.circularPixelDissolveLoader span:nth-child(9),
.circularPixelDissolveLoader span:nth-child(10),
.circularPixelDissolveLoader span:nth-child(11),
.circularPixelDissolveLoader span:nth-child(12),
.circularPixelDissolveLoader span:nth-child(13),
.circularPixelDissolveLoader span:nth-child(16),
.circularPixelDissolveLoader span:nth-child(20),
.circularPixelDissolveLoader span:nth-child(23),
.circularPixelDissolveLoader span:nth-child(27),
.circularPixelDissolveLoader span:nth-child(30),
.circularPixelDissolveLoader span:nth-child(34),
.circularPixelDissolveLoader span:nth-child(37),
.circularPixelDissolveLoader span:nth-child(38),
.circularPixelDissolveLoader span:nth-child(39),
.circularPixelDissolveLoader span:nth-child(40),
.circularPixelDissolveLoader span:nth-child(41) {
  animation-delay: 0.24s;
}
.circularPixelDissolveLoader span:nth-child(3),
.circularPixelDissolveLoader span:nth-child(4),
.circularPixelDissolveLoader span:nth-child(5),
.circularPixelDissolveLoader span:nth-child(15),
.circularPixelDissolveLoader span:nth-child(21),
.circularPixelDissolveLoader span:nth-child(22),
.circularPixelDissolveLoader span:nth-child(28),
.circularPixelDissolveLoader span:nth-child(29),
.circularPixelDissolveLoader span:nth-child(35),
.circularPixelDissolveLoader span:nth-child(45),
.circularPixelDissolveLoader span:nth-child(46),
.circularPixelDissolveLoader span:nth-child(47) {
  animation-delay: 0.36s;
}
@keyframes circularPixelDissolveRipple {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(0.2);
    opacity: 0.12;
  }
}
@media (prefers-reduced-motion: reduce) {
  .circularPixelDissolveLoader span {
    animation: none;
  }
}`,
    scss: `$circularPixelDissolveLoaderSize: 5em;
$circularPixelDissolveLoaderGap: 0.1em;
$circularPixelDissolveLoaderTiming: 2.4s;

.circularPixelDissolveLoader {
  width: $circularPixelDissolveLoaderSize;
  height: $circularPixelDissolveLoaderSize;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(7, 1fr);
  gap: $circularPixelDissolveLoaderGap;

  span {
    background: white;
    border-radius: 0.08em;
    animation: circularPixelDissolveRipple $circularPixelDissolveLoaderTiming ease-in-out infinite;

    &:nth-child(1),
    &:nth-child(2),
    &:nth-child(6),
    &:nth-child(7),
    &:nth-child(8),
    &:nth-child(14),
    &:nth-child(36),
    &:nth-child(42),
    &:nth-child(43),
    &:nth-child(44),
    &:nth-child(48),
    &:nth-child(49) {
      visibility: hidden;
    }

    &:nth-child(25) { animation-delay: 0s; }

    &:nth-child(17),
    &:nth-child(18),
    &:nth-child(19),
    &:nth-child(24),
    &:nth-child(26),
    &:nth-child(31),
    &:nth-child(32),
    &:nth-child(33) {
      animation-delay: 0.12s;
    }

    &:nth-child(9),
    &:nth-child(10),
    &:nth-child(11),
    &:nth-child(12),
    &:nth-child(13),
    &:nth-child(16),
    &:nth-child(20),
    &:nth-child(23),
    &:nth-child(27),
    &:nth-child(30),
    &:nth-child(34),
    &:nth-child(37),
    &:nth-child(38),
    &:nth-child(39),
    &:nth-child(40),
    &:nth-child(41) {
      animation-delay: 0.24s;
    }

    &:nth-child(3),
    &:nth-child(4),
    &:nth-child(5),
    &:nth-child(15),
    &:nth-child(21),
    &:nth-child(22),
    &:nth-child(28),
    &:nth-child(29),
    &:nth-child(35),
    &:nth-child(45),
    &:nth-child(46),
    &:nth-child(47) {
      animation-delay: 0.36s;
    }
  }
}

@keyframes circularPixelDissolveRipple {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(0.2);
    opacity: 0.12;
  }
}

@media (prefers-reduced-motion: reduce) {
  .circularPixelDissolveLoader span {
    animation: none;
  }
}`,
    sass: `$circularPixelDissolveLoaderSize: 5em
$circularPixelDissolveLoaderGap: 0.1em
$circularPixelDissolveLoaderTiming: 2.4s

.circularPixelDissolveLoader
  width: $circularPixelDissolveLoaderSize
  height: $circularPixelDissolveLoaderSize
  display: grid
  grid-template-columns: repeat(7, 1fr)
  grid-template-rows: repeat(7, 1fr)
  gap: $circularPixelDissolveLoaderGap
  span
    background: white
    border-radius: 0.08em
    animation: circularPixelDissolveRipple $circularPixelDissolveLoaderTiming ease-in-out infinite
    &:nth-child(1),
    &:nth-child(2),
    &:nth-child(6),
    &:nth-child(7),
    &:nth-child(8),
    &:nth-child(14),
    &:nth-child(36),
    &:nth-child(42),
    &:nth-child(43),
    &:nth-child(44),
    &:nth-child(48),
    &:nth-child(49)
      visibility: hidden
    &:nth-child(25)
      animation-delay: 0s
    &:nth-child(17),
    &:nth-child(18),
    &:nth-child(19),
    &:nth-child(24),
    &:nth-child(26),
    &:nth-child(31),
    &:nth-child(32),
    &:nth-child(33)
      animation-delay: 0.12s
    &:nth-child(9),
    &:nth-child(10),
    &:nth-child(11),
    &:nth-child(12),
    &:nth-child(13),
    &:nth-child(16),
    &:nth-child(20),
    &:nth-child(23),
    &:nth-child(27),
    &:nth-child(30),
    &:nth-child(34),
    &:nth-child(37),
    &:nth-child(38),
    &:nth-child(39),
    &:nth-child(40),
    &:nth-child(41)
      animation-delay: 0.24s
    &:nth-child(3),
    &:nth-child(4),
    &:nth-child(5),
    &:nth-child(15),
    &:nth-child(21),
    &:nth-child(22),
    &:nth-child(28),
    &:nth-child(29),
    &:nth-child(35),
    &:nth-child(45),
    &:nth-child(46),
    &:nth-child(47)
      animation-delay: 0.36s

@keyframes circularPixelDissolveRipple
  0%, 100%
    transform: scale(1)
    opacity: 1
  50%
    transform: scale(0.2)
    opacity: 0.12

@media (prefers-reduced-motion: reduce)
  .circularPixelDissolveLoader span
    animation: none`,
    less: `@circularPixelDissolveLoaderSize: 5em;
@circularPixelDissolveLoaderGap: 0.1em;
@circularPixelDissolveLoaderTiming: 2.4s;

.circularPixelDissolveLoader {
  width: @circularPixelDissolveLoaderSize;
  height: @circularPixelDissolveLoaderSize;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-template-rows: repeat(7, 1fr);
  gap: @circularPixelDissolveLoaderGap;
  span {
    background: white;
    border-radius: 0.08em;
    animation: circularPixelDissolveRipple @circularPixelDissolveLoaderTiming ease-in-out infinite;
    &:nth-child(1),
    &:nth-child(2),
    &:nth-child(6),
    &:nth-child(7),
    &:nth-child(8),
    &:nth-child(14),
    &:nth-child(36),
    &:nth-child(42),
    &:nth-child(43),
    &:nth-child(44),
    &:nth-child(48),
    &:nth-child(49) {
      visibility: hidden;
    }
    &:nth-child(25) {
      animation-delay: 0s;
    }
    &:nth-child(17),
    &:nth-child(18),
    &:nth-child(19),
    &:nth-child(24),
    &:nth-child(26),
    &:nth-child(31),
    &:nth-child(32),
    &:nth-child(33) {
      animation-delay: 0.12s;
    }
    &:nth-child(9),
    &:nth-child(10),
    &:nth-child(11),
    &:nth-child(12),
    &:nth-child(13),
    &:nth-child(16),
    &:nth-child(20),
    &:nth-child(23),
    &:nth-child(27),
    &:nth-child(30),
    &:nth-child(34),
    &:nth-child(37),
    &:nth-child(38),
    &:nth-child(39),
    &:nth-child(40),
    &:nth-child(41) {
      animation-delay: 0.24s;
    }
    &:nth-child(3),
    &:nth-child(4),
    &:nth-child(5),
    &:nth-child(15),
    &:nth-child(21),
    &:nth-child(22),
    &:nth-child(28),
    &:nth-child(29),
    &:nth-child(35),
    &:nth-child(45),
    &:nth-child(46),
    &:nth-child(47) {
      animation-delay: 0.36s;
    }
  }
}

@keyframes circularPixelDissolveRipple {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(0.2);
    opacity: 0.12;
  }
}

@media (prefers-reduced-motion: reduce) {
  .circularPixelDissolveLoader span {
    animation: none;
  }
}`
  },
}

export default circularPixelDissolveLoader

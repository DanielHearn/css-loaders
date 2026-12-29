const infiniteMazeLoader = {
  name: 'Infinite Maze',
  date: '2026-12-02',
  key: 'infinite_maze',
  color: '#4787ae',
  code: {
    html: `<div class="infiniteMazeLoader" role="status" aria-label="Loading">
  <svg class="infiniteMazeLoader__svg" viewBox="0 0 100 100" aria-hidden="true">
    <path
      class="infiniteMazeLoader__track"
      d="M 14 14 H 32 V 32 H 14 V 50 H 32 V 68 H 50 V 50 H 68 V 32 H 86 V 68 H 68 V 86 H 86"
    />
    <path
      class="infiniteMazeLoader__trace"
      pathLength="100"
      d="M 14 14 H 32 V 32 H 14 V 50 H 32 V 68 H 50 V 50 H 68 V 32 H 86 V 68 H 68 V 86 H 86"
    />
  </svg>
</div>`,
    css: `.infiniteMazeLoader {
  width: 5.5em;
  height: 5.5em;
}
.infiniteMazeLoader__svg {
  width: 100%;
  height: 100%;
}
.infiniteMazeLoader__track,
.infiniteMazeLoader__trace {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 4;
}
.infiniteMazeLoader__track {
  stroke: rgba(255, 255, 255, 0.25);
}
.infiniteMazeLoader__trace {
  stroke: white;
  stroke-dasharray: 12 88;
  stroke-dashoffset: 100;
  animation: infiniteMazeLoaderTrace 3.2s linear infinite;
}
@keyframes infiniteMazeLoaderTrace {
  to {
    stroke-dashoffset: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .infiniteMazeLoader,
  .infiniteMazeLoader * {
    animation: none !important;
    transition: none !important;
  }
  .infiniteMazeLoader__trace {
    stroke-dasharray: none;
    stroke-dashoffset: 0;
  }
}`,
    scss: `$infiniteMazeLoaderSize: 5.5em;
$infiniteMazeLoaderTiming: 3.2s;

.infiniteMazeLoader {
  width: $infiniteMazeLoaderSize;
  height: $infiniteMazeLoaderSize;

  &__svg {
    width: 100%;
    height: 100%;
  }

  &__track,
  &__trace {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 4;
  }

  &__track {
    stroke: rgba(255, 255, 255, 0.25);
  }

  &__trace {
    stroke: white;
    stroke-dasharray: 12 88;
    stroke-dashoffset: 100;
    animation: infiniteMazeLoaderTrace $infiniteMazeLoaderTiming linear infinite;
  }
}

@keyframes infiniteMazeLoaderTrace {
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .infiniteMazeLoader,
  .infiniteMazeLoader * {
    animation: none !important;
    transition: none !important;
  }

  .infiniteMazeLoader__trace {
    stroke-dasharray: none;
    stroke-dashoffset: 0;
  }
}`,
    sass: `$infiniteMazeLoaderSize: 5.5em
$infiniteMazeLoaderTiming: 3.2s

.infiniteMazeLoader
  width: $infiniteMazeLoaderSize
  height: $infiniteMazeLoaderSize
  &__svg
    width: 100%
    height: 100%
  &__track,
  &__trace
    fill: none
    stroke-linecap: round
    stroke-linejoin: round
    stroke-width: 4
  &__track
    stroke: rgba(255, 255, 255, 0.25)
  &__trace
    stroke: white
    stroke-dasharray: 12 88
    stroke-dashoffset: 100
    animation: infiniteMazeLoaderTrace $infiniteMazeLoaderTiming linear infinite

@keyframes infiniteMazeLoaderTrace
  to
    stroke-dashoffset: 0

@media (prefers-reduced-motion: reduce)
  .infiniteMazeLoader,
  .infiniteMazeLoader *
    animation: none !important
    transition: none !important
  .infiniteMazeLoader__trace
    stroke-dasharray: none
    stroke-dashoffset: 0`,
    less: `@infiniteMazeLoaderSize: 5.5em;
@infiniteMazeLoaderTiming: 3.2s;

.infiniteMazeLoader {
  width: @infiniteMazeLoaderSize;
  height: @infiniteMazeLoaderSize;
  &__svg {
    width: 100%;
    height: 100%;
  }
  &__track,
  &__trace {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 4;
  }
  &__track {
    stroke: rgba(255, 255, 255, 0.25);
  }
  &__trace {
    stroke: white;
    stroke-dasharray: 12 88;
    stroke-dashoffset: 100;
    animation: infiniteMazeLoaderTrace @infiniteMazeLoaderTiming linear infinite;
  }
}

@keyframes infiniteMazeLoaderTrace {
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .infiniteMazeLoader,
  .infiniteMazeLoader * {
    animation: none !important;
    transition: none !important;
  }
  .infiniteMazeLoader__trace {
    stroke-dasharray: none;
    stroke-dashoffset: 0;
  }
}`
  },
}

export default infiniteMazeLoader

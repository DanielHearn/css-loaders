const infiniteMazeLoader = {
  name: 'Maze',
  date: '2026-12-02',
  key: 'infinite_maze',
  color: '#4787ae',
  code: {
    html: `<div class="infiniteMazeLoader" role="status" aria-label="Loading">
  <svg class="infiniteMazeLoader__svg" viewBox="0 0 100 100" aria-hidden="true">
    <path
      class="infiniteMazeLoader__track"
      d="M 22 8 H 92 M 8 22 H 36 M 50 22 H 78 M 8 36 H 22 M 22 64 H 78 M 22 78 H 50 M 64 78 H 78 M 8 92 H 78 M 8 8 V 92 M 22 50 V 64 M 36 22 V 64 M 50 8 V 50 M 50 78 V 92 M 64 36 V 64 M 78 22 V 50 M 78 64 V 78 M 92 8 V 92"
    />
    <path
      class="infiniteMazeLoader__trace"
      pathLength="100"
      d="M 15 8 L 15 15 L 29 15 L 43 15 L 43 29 L 43 43 L 43 57 L 57 57 L 57 43 L 57 29 L 71 29 L 71 43 L 71 57 L 85 57 L 85 71 L 85 85 L 85 92"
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
  stroke-width: 3;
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
    stroke-width: 3;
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
    stroke-width: 3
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
    stroke-width: 3;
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

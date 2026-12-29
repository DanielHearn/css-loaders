const heartbeatLoader = {
  name: 'Heartbeat',
  date: '2020-06-10',
  key: 'heartbeat',
  link: 'https://codepen.io/danhearn/pen/xLJvam',
  color: '#9a40a9',
  code: {
    html: `<div class="heartbeatLoader" role="status" aria-label="Loading">
  <div class="heartbeatLoader__pulse"></div>
  <div class="heartbeatLoader__pulse"></div>
</div>`,
    css: `.heartbeatLoader {
  width: 4em;
  height: 4em;
  position: relative;
}
.heartbeatLoader .heartbeatLoader__pulse {
  width: 4em;
  height: 4em;
  border-radius: 50%;
  position: absolute;
  background-color: white;
  animation: heartbeatLoaderAnim 1.2s ease-in-out infinite;
  transform: scale(0);
  outline: 1px solid transparent;
}
.heartbeatLoader .heartbeatLoader__pulse:nth-child(2) {
  animation-delay: 0.22s;
}
@keyframes heartbeatLoaderAnim {
  0% {
    transform: scale(0);
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .heartbeatLoader,
  .heartbeatLoader * {
    animation: none !important;
    transition: none !important;
  }
  .heartbeatLoader__pulse { transform: scale(1) !important; opacity: 1 !important; }
}`,
    scss: `$heartbeatLoaderSize: 4em;
$heartbeatLoaderTiming: 1.2s;

.heartbeatLoader {
  width: $heartbeatLoaderSize;
  height: $heartbeatLoaderSize;
  position: relative;
  &__pulse {
    width: $heartbeatLoaderSize;
    height: $heartbeatLoaderSize;
    border-radius: 50%;
    position: absolute;
    background-color: white;
    animation: heartbeatLoaderAnim $heartbeatLoaderTiming ease-in-out infinite;
    transform: scale(0);
    outline: 1px solid transparent;
    &:nth-child(2) {
      animation-delay: 0.22s;
    }
  }
}
@keyframes heartbeatLoaderAnim {
  0% {
    transform: scale(0);
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .heartbeatLoader,
  .heartbeatLoader * {
    animation: none !important;
    transition: none !important;
  }
  .heartbeatLoader__pulse { transform: scale(1) !important; opacity: 1 !important; }
}`,
    sass: `$heartbeatLoaderSize: 4em
$heartbeatLoaderTiming: 1.2s

.heartbeatLoader
  width: $heartbeatLoaderSize
  height: $heartbeatLoaderSize
  position: relative
  &__pulse
    width: $heartbeatLoaderSize
    height: $heartbeatLoaderSize
    border-radius: 50%
    position: absolute
    background-color: white
    animation: heartbeatLoaderAnim $heartbeatLoaderTiming ease-in-out infinite
    transform: scale(0)
    outline: 1px solid transparent
    &:nth-child(2)
      animation-delay: 0.22s

@keyframes heartbeatLoaderAnim
  0%
    transform: scale(0)
  100%
    transform: scale(1)
    opacity: 0

@media (prefers-reduced-motion: reduce)
  .heartbeatLoader,
  .heartbeatLoader *
    animation: none !important
    transition: none !important
  .heartbeatLoader__pulse
    transform: scale(1) !important
    opacity: 1 !important`,
    less: `@heartbeatLoaderSize: 4em;
@heartbeatLoaderTiming: 1.2s;

.heartbeatLoader {
  width: @heartbeatLoaderSize;
  height: @heartbeatLoaderSize;
  position: relative;
  &__pulse {
    width: @heartbeatLoaderSize;
    height: @heartbeatLoaderSize;
    border-radius: 50%;
    position: absolute;
    background-color: white;
    animation: heartbeatLoaderAnim @heartbeatLoaderTiming ease-in-out infinite;
    transform: scale(0);
    outline: 1px solid transparent;
    &:nth-child(2) {
      animation-delay: 0.22s;
    }
  }
}

@keyframes heartbeatLoaderAnim {
  0% {
    transform: scale(0);
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .heartbeatLoader,
  .heartbeatLoader * {
    animation: none !important;
    transition: none !important;
  }
  .heartbeatLoader__pulse {
    transform: scale(1) !important;
    opacity: 1 !important;
  }
}`
  }
}

export default heartbeatLoader
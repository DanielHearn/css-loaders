const retroTunnelLoader = {
  name: 'Retro Tunnel',
  date: '2026-12-06',
  key: 'retro_tunnel',
  color: '#4969b1',
  code: {
    html: `<div class="retroTunnelLoader" role="status" aria-label="Loading">
  <span class="retroTunnelLoader__ring" aria-hidden="true"></span>
  <span class="retroTunnelLoader__ring" aria-hidden="true"></span>
  <span class="retroTunnelLoader__ring" aria-hidden="true"></span>
  <span class="retroTunnelLoader__ring" aria-hidden="true"></span>
  <span class="retroTunnelLoader__ring" aria-hidden="true"></span>
  <span class="retroTunnelLoader__core" aria-hidden="true"></span>
</div>`,
    css: `.retroTunnelLoader {
  width: 5.5em;
  height: 5.5em;
  position: relative;
}
.retroTunnelLoader__ring {
  position: absolute;
  border: 0.12em solid white;
  border-radius: 0.4em;
  animation: retroTunnelPulse 1.8s ease-in-out infinite;
}
.retroTunnelLoader__ring:nth-child(1) {
  inset: 0;
}
.retroTunnelLoader__ring:nth-child(2) {
  inset: 10%;
  animation-delay: 0.14s;
}
.retroTunnelLoader__ring:nth-child(3) {
  inset: 20%;
  animation-delay: 0.28s;
}
.retroTunnelLoader__ring:nth-child(4) {
  inset: 30%;
  animation-delay: 0.42s;
}
.retroTunnelLoader__ring:nth-child(5) {
  inset: 40%;
  animation-delay: 0.56s;
}
.retroTunnelLoader__core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0.42em;
  height: 0.42em;
  border-radius: 50%;
  background: white;
  transform: translate(-50%, -50%);
  animation: retroTunnelCorePulse 1.8s ease-in-out 0.7s infinite;
}
@keyframes retroTunnelPulse {
  0%, 100% {
    opacity: 0.35;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(0.78);
  }
}
@keyframes retroTunnelCorePulse {
  0%, 100% {
    opacity: 0.35;
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(0.78);
  }
}
@media (prefers-reduced-motion: reduce) {
  .retroTunnelLoader,
  .retroTunnelLoader * {
    animation: none !important;
    transition: none !important;
  }
  .retroTunnelLoader__ring,
  .retroTunnelLoader__core {
    opacity: 1;
    animation: none;
  }
  .retroTunnelLoader__core {
    transform: translate(-50%, -50%);
  }
}`,
    scss: `$retroTunnelLoaderSize: 5.5em;
$retroTunnelLoaderTiming: 1.8s;
$retroTunnelLoaderStagger: 0.14s;

.retroTunnelLoader {
  width: $retroTunnelLoaderSize;
  height: $retroTunnelLoaderSize;
  position: relative;

  &__ring {
    position: absolute;
    border: 0.12em solid white;
    border-radius: 0.4em;
    animation: retroTunnelPulse $retroTunnelLoaderTiming ease-in-out infinite;

    &:nth-child(1) { inset: 0; }
    &:nth-child(2) { inset: 10%; animation-delay: $retroTunnelLoaderStagger; }
    &:nth-child(3) { inset: 20%; animation-delay: $retroTunnelLoaderStagger * 2; }
    &:nth-child(4) { inset: 30%; animation-delay: $retroTunnelLoaderStagger * 3; }
    &:nth-child(5) { inset: 40%; animation-delay: $retroTunnelLoaderStagger * 4; }
  }

  &__core {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0.42em;
    height: 0.42em;
    border-radius: 50%;
    background: white;
    transform: translate(-50%, -50%);
    animation: retroTunnelCorePulse $retroTunnelLoaderTiming ease-in-out ($retroTunnelLoaderStagger * 5) infinite;
  }
}

@keyframes retroTunnelPulse {
  0%, 100% {
    opacity: 0.35;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(0.78);
  }
}

@keyframes retroTunnelCorePulse {
  0%, 100% {
    opacity: 0.35;
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(0.78);
  }
}

@media (prefers-reduced-motion: reduce) {
  .retroTunnelLoader,
  .retroTunnelLoader * {
    animation: none !important;
    transition: none !important;
  }

  .retroTunnelLoader__ring,
  .retroTunnelLoader__core {
    opacity: 1;
    animation: none;
  }

  .retroTunnelLoader__core {
    transform: translate(-50%, -50%);
  }
}`,
    sass: `$retroTunnelLoaderSize: 5.5em
$retroTunnelLoaderTiming: 1.8s
$retroTunnelLoaderStagger: 0.14s

.retroTunnelLoader
  width: $retroTunnelLoaderSize
  height: $retroTunnelLoaderSize
  position: relative
  &__ring
    position: absolute
    border: 0.12em solid white
    border-radius: 0.4em
    animation: retroTunnelPulse $retroTunnelLoaderTiming ease-in-out infinite
    &:nth-child(1)
      inset: 0
    &:nth-child(2)
      inset: 10%
      animation-delay: $retroTunnelLoaderStagger
    &:nth-child(3)
      inset: 20%
      animation-delay: $retroTunnelLoaderStagger * 2
    &:nth-child(4)
      inset: 30%
      animation-delay: $retroTunnelLoaderStagger * 3
    &:nth-child(5)
      inset: 40%
      animation-delay: $retroTunnelLoaderStagger * 4
  &__core
    position: absolute
    top: 50%
    left: 50%
    width: 0.42em
    height: 0.42em
    border-radius: 50%
    background: white
    transform: translate(-50%, -50%)
    animation: retroTunnelCorePulse $retroTunnelLoaderTiming ease-in-out ($retroTunnelLoaderStagger * 5) infinite

@keyframes retroTunnelPulse
  0%, 100%
    opacity: 0.35
    transform: scale(1)
  50%
    opacity: 1
    transform: scale(0.78)

@keyframes retroTunnelCorePulse
  0%, 100%
    opacity: 0.35
    transform: translate(-50%, -50%) scale(1)
  50%
    opacity: 1
    transform: translate(-50%, -50%) scale(0.78)

@media (prefers-reduced-motion: reduce)
  .retroTunnelLoader,
  .retroTunnelLoader *
    animation: none !important
    transition: none !important
  .retroTunnelLoader__ring,
  .retroTunnelLoader__core
    opacity: 1
    animation: none
  .retroTunnelLoader__core
    transform: translate(-50%, -50%)`,
    less: `@retroTunnelLoaderSize: 5.5em;
@retroTunnelLoaderTiming: 1.8s;
@retroTunnelLoaderStagger: 0.14s;

.retroTunnelLoader {
  width: @retroTunnelLoaderSize;
  height: @retroTunnelLoaderSize;
  position: relative;
  &__ring {
    position: absolute;
    border: 0.12em solid white;
    border-radius: 0.4em;
    animation: retroTunnelPulse @retroTunnelLoaderTiming ease-in-out infinite;
    &:nth-child(1) {
      inset: 0;
    }
    &:nth-child(2) {
      inset: 10%;
      animation-delay: @retroTunnelLoaderStagger;
    }
    &:nth-child(3) {
      inset: 20%;
      animation-delay: @retroTunnelLoaderStagger * 2;
    }
    &:nth-child(4) {
      inset: 30%;
      animation-delay: @retroTunnelLoaderStagger * 3;
    }
    &:nth-child(5) {
      inset: 40%;
      animation-delay: @retroTunnelLoaderStagger * 4;
    }
  }
  &__core {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0.42em;
    height: 0.42em;
    border-radius: 50%;
    background: white;
    transform: translate(-50%, -50%);
    animation: retroTunnelCorePulse @retroTunnelLoaderTiming ease-in-out (@retroTunnelLoaderStagger * 5) infinite;
  }
}

@keyframes retroTunnelPulse {
  0%, 100% {
    opacity: 0.35;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(0.78);
  }
}

@keyframes retroTunnelCorePulse {
  0%, 100% {
    opacity: 0.35;
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(0.78);
  }
}

@media (prefers-reduced-motion: reduce) {
  .retroTunnelLoader,
  .retroTunnelLoader * {
    animation: none !important;
    transition: none !important;
  }
  .retroTunnelLoader__ring,
  .retroTunnelLoader__core {
    opacity: 1;
    animation: none;
  }
  .retroTunnelLoader__core {
    transform: translate(-50%, -50%);
  }
}`
  },
}

export default retroTunnelLoader

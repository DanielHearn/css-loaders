const cubeToCircleLoader = {
  name: 'Circle Rotate',
  date: '2023-01-11',
  key: 'circle_rotate',
  link: 'https://codepen.io/danhearn/pen/OJwmjwz',
  color: '#9f3755',
  code: {
    html: `<div class="circleRotateLoader" role="status" aria-label="Loading">
  <div class="circleRotateLoader__cube"></div>
  <div class="circleRotateLoader__cube"></div>
  <div class="circleRotateLoader__cube"></div>
  <div class="circleRotateLoader__cube"></div>
</div>`,
    css: `.circleRotateLoader {
  width: 100px;
  height: 100px;
  transform: rotate(0deg);
  animation: circleRotateLoaderAnim 1.5s infinite;
}
.circleRotateLoader__cube {
  height: 20px;
  width: 20px;
  margin: 15px;
  background-color: #ECECEC;
  float: right;
  border-radius: 50%;
}

@keyframes circleRotateLoaderAnim {
  0% {
    transform: rotate(0deg);
  }
  80% {
    transform: rotate(90deg);
  }
  100% {
    transform: rotate(90deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .circleRotateLoader,
  .circleRotateLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
      scss: `$circleRotateLoaderCubeSize: 20px;

.circleRotateLoader {
  width: 100px;
  height: 100px;
  transform: rotate(0deg);
  animation: circleRotateLoaderAnim 1.5s infinite;
  &__cube {
    height: $circleRotateLoaderCubeSize;
    width: $circleRotateLoaderCubeSize;
    margin: 15px;
    background-color: #ECECEC;
    float: right;
    border-radius: 50%;
  }
}

@keyframes circleRotateLoaderAnim {
  0% { transform: rotate(0deg); }
  80% { transform: rotate(90deg); }
  100% { transform: rotate(90deg); }
}

@media (prefers-reduced-motion: reduce) {
  .circleRotateLoader,
  .circleRotateLoader * {
    animation: none !important;
    transition: none !important;
  }
}`,
    sass: `$circleRotateLoaderCubeSize: 20px

.circleRotateLoader
  width: 100px
  height: 100px
  transform: rotate(0deg)
  animation: circleRotateLoaderAnim 1.5s infinite
  &__cube
    height: $circleRotateLoaderCubeSize
    width: $circleRotateLoaderCubeSize
    margin: 15px
    background-color: #ECECEC
    float: right
    border-radius: 50%

@keyframes circleRotateLoaderAnim
  0%
    transform: rotate(0deg)
  80%
    transform: rotate(90deg)
  100%
    transform: rotate(90deg)

@media (prefers-reduced-motion: reduce)
  .circleRotateLoader,
  .circleRotateLoader *
    animation: none !important
    transition: none !important`,
    less: `@circleRotateLoaderCubeSize: 20px;

.circleRotateLoader {
  width: 100px;
  height: 100px;
  transform: rotate(0deg);
  animation: circleRotateLoaderAnim 1.5s infinite;
  &__cube {
    height: @circleRotateLoaderCubeSize;
    width: @circleRotateLoaderCubeSize;
    margin: 15px;
    background-color: #ECECEC;
    float: right;
    border-radius: 50%;
  }
}

@keyframes circleRotateLoaderAnim {
  0% { transform: rotate(0deg); }
  80% { transform: rotate(90deg); }
  100% { transform: rotate(90deg); }
}

@media (prefers-reduced-motion: reduce) {
  .circleRotateLoader,
  .circleRotateLoader * {
    animation: none !important;
    transition: none !important;
  }
}`
  }
}
export default cubeToCircleLoader
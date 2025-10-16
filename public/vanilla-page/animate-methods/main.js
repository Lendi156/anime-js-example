import { animate, utils } from 'https://esm.sh/animejs';

const [$value] = utils.$('#value');

let loops = 0;

const firstTarget = '.orange-ball';
const firstParameters = {
  // animatable properties
  translateX: 1000,
  // tween parameters
  ease: 'inOut(3)',
  // playback settings
  autoplay: true,
  loop: true,
  alternate: true,
  // callback
  onLoop: () => $value.textContent = ++loops
}

animate(firstTarget, firstParameters);


const [$loopCount2] = utils.$('#loop-count-2');
const [$status] = utils.$('#status');


let secondLoops = 0;

const secondTarget = '.red-ball';
const secondParameters = {
  // animatable properties
  x: [0, 500, 1000],
  y: [0, 300, 200],
  // tween parameters
  ease: 'inOut(3)',
  // playback settings
  autoplay: false,
  loop: 2,
  alternate: true,
  // callback
  onLoop: () => $loopCount2.textContent = ++secondLoops,
  onBegin: () => $status.textContent = 'Playing',
  onPause: (animation) => {
    if (!animation.completed) {
      $status.textContent = 'Paused';
    }
  },
  onComplete: () => $status.textContent = 'Stoped'
}

const playButton = document.getElementById('play-button');
const pauseButton = document.getElementById('pause-button');
const resumeButton = document.getElementById('resume-button');
const stopButton = document.getElementById('stop-button');

const redBallAnimation = animate(secondTarget, secondParameters);

playButton.addEventListener('click', () => {
  redBallAnimation.play();
});

pauseButton.addEventListener('click', () => {
  redBallAnimation.pause();
});

resumeButton.addEventListener('click', () => {
  redBallAnimation.resume();
  $status.textContent = 'Playing';
});

stopButton.addEventListener('click', () => {
  redBallAnimation.complete();
})
import { utils, createAnimatable, spring } from 'https://esm.sh/animejs';


// Example 1
const [$container] = utils.$('#container');

const animatableSquare = createAnimatable('#first-example', {
  // Animatable Properties
  x: 200,
  y: 200, 
  // Tween Parameter
  ease: spring({
        bounce: 0.65,
        duration: 400
    })
});

let bounds = $container.getBoundingClientRect();
const onMouseMove = e => {
  const { width, height, left, top } = bounds;
  const hw = width / 2;
  const hh = height / 2;
  const x = utils.clamp(e.clientX - left - hw, -hw, hw);
  const y = utils.clamp(e.clientY - top - hh, -hh, hh);

  animatableSquare.x(x); // Animate the x value in 500ms
  animatableSquare.y(y); // Animate the y value in 500ms
}

$container.addEventListener('mousemove', onMouseMove);

// Example 2
const [$scrollTextContiner] = utils.$('#text-container');
const scrollTextContinerRect = $scrollTextContiner.getBoundingClientRect();

const animatableScroll = createAnimatable('#scroll-indicator', {
    // Animatable Properties
    x: { duration: 200, unit: 'px'},
    width: { duration: 200, unit: 'px'},
    borderRadius: { duration: 200, unit: 'px' },
    // Tween Parameter
    ease: 'outBounce'
});

$scrollTextContiner.addEventListener("scroll", () => {
    const maxScroll = $scrollTextContiner.scrollHeight - scrollTextContinerRect.height;   
    const progress = $scrollTextContiner.scrollTop / maxScroll;
    const xValue = parseInt(progress > 0.9 ? ((progress * scrollTextContinerRect.width) - 8) : (progress * scrollTextContinerRect.width));
    const widthValue = 32 - parseInt(progress * 24);
    const borderRadiusValue = parseInt(progress * 8);
    animatableScroll.x(xValue).width(widthValue).borderRadius(borderRadiusValue);
})

const [ $x ] = utils.$('.coords');

animatableScroll.animations.x.onRender = () => {
  $x.innerHTML = `${utils.roundPad((animatableScroll.x() / 372) * 100, 0)}%`;
};

import { createAnimatable, createScope, spring, utils } from 'animejs';
import { useEffect, useRef, useState } from 'react'

function Index() {
  const rootAnimation = useRef();
  const scope = useRef();
  // Example 1
  const containerRef = useRef();
  // Example 2
  const textContainer = useRef();
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {    
    scope.current = createScope({
      root: rootAnimation.current
    }).add((self) => {
      // Example 1
      const animatableSquare = createAnimatable('#first-example', {
        // Animatable Properties
        x: 200, // Define the x duration to be 500ms
        y: 200, // Define the y duration to be 500ms
        // Tween Parameter
        ease: spring({
            bounce: 0.65,
            duration: 400
          })
      });

      const bounds = containerRef.current.getBoundingClientRect();
      const onMouseMove = e => {
        const { width, height, left, top } = bounds;
        const hw = width / 2;
        const hh = height / 2;
        const x = utils.clamp(e.clientX - left - hw, -hw, hw);
        const y = utils.clamp(e.clientY - top - hh, -hh, hh);
      
        animatableSquare.x(x); // Animate the x value in 500ms
        animatableSquare.y(y); // Animate the y value in 500ms
      }
      
      self.add('onMouseMove', (e) => {
        onMouseMove(e)
      });

      // Example 2
      const scrollTextContinerRect = textContainer.current.getBoundingClientRect();

      const animatableScroll = createAnimatable('#scroll-indicator', {
        // Animatable Properties
        x: { duration: 200, unit: 'px'},
        width: { duration: 200, unit: 'px'},
        borderRadius: { duration: 200, unit: 'px' },
        // Tween Parameter
        ease: 'outBounce'
      });

      self.add('onScroll', () => {
        const maxScroll = textContainer.current.scrollHeight - scrollTextContinerRect.height;   
        const progress = textContainer.current.scrollTop / maxScroll;
        const xValue = parseInt(progress > 0.9 ? ((progress * scrollTextContinerRect.width) - 8) : (progress * scrollTextContinerRect.width));
        const widthValue = 32 - parseInt(progress * 24);
        const borderRadiusValue = parseInt(progress * 8);
        animatableScroll.x(xValue).width(widthValue).borderRadius(borderRadiusValue);
      });
      
      animatableScroll.animations.x.onRender = () => setScrollPercentage(utils.roundPad((animatableScroll.x() / 372) * 100, 0))
    })
  
    return () => scope.current.revert();
  }, [])
  
  return (
    <div ref={rootAnimation} className="p-3 bg-gray-800 text-white border-2 border-white h-full overflow-auto">
      <h2 className="mb-2 text-xl font-bold">Simple Animatable Animation Execute When Mouse Moving</h2>
      <div ref={containerRef} onMouseMove={(e) => scope.current.methods.onMouseMove(e)} className="relative flex items-center justify-center w-96 h-52 border-2 border-yellow-900 rounded overflow-hidden">
        <div className="absolute left-1/2 top-1/2 w-10 h-10 -translate-x-1/2 -translate-y-1/2 bg-blue-500 opacity-20 rounded-full"></div>
        <div id="first-example" className="w-10 h-10 bg-blue-500 rounded-full"></div>
      </div>
      
      <h2 className="mb-2 text-xl font-bold mt-24">Simple Animatable Animation Execute When Scrolling</h2>
      <div className="relative flex flex-col gap-2 w-96 h-52 border-2 border-yellow-900 rounded">
        <div id="text-container" ref={textContainer} onScroll={() => scope.current.methods.onScroll()} className="grow overflow-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eleifend sed mi et sagittis. In hac habitasse platea dictumst. Nam sollicitudin porta sem, nec facilisis lorem suscipit ac. Sed pellentesque dapibus bibendum. Ut risus neque, posuere sed mauris fringilla, aliquam pulvinar turpis. Donec consequat massa eu velit eleifend venenatis. Vestibulum bibendum velit eget erat aliquam ultricies. Fusce semper, nisi non pellentesque egestas, libero purus semper urna, in placerat elit leo sed mauris. Ut imperdiet fringilla massa, vel aliquet massa tempus quis. Proin lectus libero, eleifend sit amet accumsan sit amet, pretium lobortis magna. Phasellus iaculis, odio sed vulputate molestie, ante nisi cursus ex, eget consequat urna ante nec est. Curabitur eros ligula, dictum at nisl rhoncus, euismod dictum lectus. Aenean sapien massa, euismod ac volutpat ornare, ornare vestibulum dolor. Nulla pulvinar tortor nunc, at hendrerit nibh pharetra non. Nam et tellus finibus, viverra neque at, elementum magna. Sed fermentum euismod libero sit amet ultricies.
          Ut vel est sed ex maximus rutrum tincidunt id diam. Phasellus gravida urna dui, at egestas nisi dapibus ac. Donec non rutrum tellus, ut fringilla odio. Vestibulum facilisis dui eget felis fringilla laoreet. Pellentesque mollis tincidunt dictum. Praesent porttitor ipsum scelerisque dui posuere fringilla. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Praesent hendrerit condimentum luctus. Ut ac leo cursus arcu pharetra tincidunt. Curabitur rhoncus felis eu nisi pulvinar, nec feugiat massa feugiat. Maecenas sapien nisl, venenatis id lacus non, interdum egestas quam.
        </div>
        <div id="scroll-container" className="w-full">
          <div id="scroll-indicator" className="w-8 h-2 bg-white"></div>
        </div>
      </div>
      <div className="mt-4">
        <span>Scroll percentage </span>
        <span className="coords w-16 bg-green-600 text-white inline-block p-1 rounded-md text-center">{scrollPercentage}%</span>
      </div>
    </div>
  )
}

export default Index
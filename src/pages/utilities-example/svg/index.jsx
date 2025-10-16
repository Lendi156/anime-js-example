import { animate, createScope, svg } from 'animejs';
import { useEffect, useRef } from 'react'

function Index() {
  const rootAnimation = useRef();
  const scope = useRef();
  const firstPath = useRef();
  const seconPath = useRef();
  const drawable = useRef();


  useEffect(() => {
    scope.current = createScope({
      root: rootAnimation.current
    }).add(() => {
      const parameter = {
        points: "50 0, 100 50, 50 100, 0 50",
        duration: 2000,
        delay: 500,
        endDelay: 500,
        alternate: true,
        loop: true,
        direction: 'alternate',
        easing: 'inOutCirc'
      }
      animate(firstPath.current, parameter); 

      animate(seconPath.current, {
        d: "m157.67,248.67c-60,-87 128,-233 156.33,-140.67c28.33,92.33 76.67,19.67 96,38c19.33,18.33 0.67,50.67 -5,66c-5.67,15.33 -42.33,46.67 -110,45c-67.67,-1.67 -77.33,78.67 -137.33,-8.33z",
        ease: 'inOutQuad',
        duration: 500,
        loop: true,
        alternate: true
      });

      
      animate('#car', {
        ease: 'linear',
        duration: 2000,
        loop: true,
        ...svg.createMotionPath(drawable.current)
      });
      animate(svg.createDrawable(drawable.current), {
        draw: '0 1',
        ease: 'inOutQuad',
        duration: 2000,
        loop: true
      });
    });
    
    return () => scope.current.revert();
  }, []);
  return (
    <div ref={rootAnimation} className='p-3 bg-gray-800 text-white border-2 border-white h-min'>
      <h2 className="mb-2 text-xl font-bold">SVG Animation</h2>
      <svg viewBox="0 0 100 100" width="150" height="150">
        <polygon ref={firstPath} className="poly" points="50 0, 100 100, 0 100, 0 100" fill="#ffffff"></polygon>
      </svg>

      <svg width="640" height="480">
        <g className="layer">
          <path ref={seconPath} d="m113.67,164.67c100,-47 127,-103 155.33,-10.67c28.33,92.33 38.67,21.67 103,21c64.33,-0.67 38.67,21.67 33,37c-5.67,15.33 -86.33,169.67 -154,168c-67.67,-1.67 -237.33,-168.33 -137.33,-215.33z" fill="#000000" fillOpacity="0" id="svg_9" stroke="#ffffff" strokeWidth="5" transform="matrix(1 0 0 1 0 0)"/>
        </g>
      </svg>

      <div className='relative'>
        <div id='car' style={{left: '14px'}} className='w-8 h-4 bg-green-600 rounded-md absolute'/>
        <svg width="640" height="480">
          <g className="layer">
            <path ref={drawable} d="m122.33,56.67c76,-16 119,12 126.67,35.33c7.67,23.33 -3.67,93.67 69,146c72.67,52.33 39.33,-18.33 80.33,-22.33c41,-4 92,31 129.67,73.33c37.67,42.33 -121.67,176.67 -234,163c-112.33,-13.67 -204.67,-224.33 -217.67,-263.33c-13,-39 -30,-116 46,-132z" fill="#000000" fillOpacity="0" id="svg_1" stroke="#ffffff" strokeWidth="5" transform="matrix(1 0 0 1 0 0)"/>
          </g>
        </svg>
      </div>

    </div>
  )
}


export default Index
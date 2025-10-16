import { animate, createScope, createTimer, onScroll } from 'animejs';
import { useEffect, useRef, useState } from 'react'

const debug = true;

function Index() {
  const rootAnimation = useRef();
  const scope = useRef();
  const timer = useRef();
  const [time, setTime] = useState(0);
  
  useEffect(() => {
    scope.current = createScope({
      root: rootAnimation.current
    }).add(() => {
       animate('.orange-ball', {
            // animatable properties
            x: [0, 500, 1000],
            // tween parameters
            ease: 'inOut(3)',
            // playback settings
         autoplay: onScroll({
            container: rootAnimation.current,
            axis: 'y',
            debug,
            enter: 'bottom top',
            leave: 'top bottom',
         }),
            loop: true,
            alternate: true,
       })
      
        createTimer({
        duration: 50000,
        loop: true,
        frameRate: 30,
        autoplay: onScroll({
          container: rootAnimation.current,
          target: timer.current,
          axis: 'y',
          debug,
          enter: 'bottom top',
          leave: 'top bottom',
         }),
        onUpdate: self => setTime((self.currentTime/1000).toFixed(2)),
        });
    });
    
    return () => scope.current.revert();
  }, [])
  
  return (
    <div ref={rootAnimation} className='p-3 bg-gray-800 text-white border-2 border-white h-96 overflow-auto'>
      <div className='w-full' style={{ height: '1000px'}}>
        <h2 className="mb-2 text-xl font-bold">On Scroll Event</h2>
        <div className='h-96' />
        <div className='h-96'/>
        <div className="orange-ball component-1 w-20 h-20 bg-orange-600 rounded-sm" />
        <div className='h-96'/>
        <div className='h-96' />
        <span ref={timer} className='p-2 bg-orange-800 rounded-sm me-2'>{time}</span>
         <div className='h-96'/>
        <div className='h-96' />
      </div>
    </div>
  )
}

export default Index
import { animate, createScope } from 'animejs';
import React, { useRef, useState } from 'react'
import { useEffect } from 'react'

function Index() {
  const rootAnimation = useRef(null);
  const scope = useRef(null);

  const [animationStatus, setAnimationStatus] = useState('idle');
  const [firstLoop, setFirstLoop] = useState(0);
  const [secondLoop, setSecondLoop] = useState(0);

  useEffect(() => {
    scope.current = createScope({
      root: rootAnimation.current,
      mediaQueries: {
        isSmall: '(max-width: 640px)',
        isMedium: '(min-width: 641px) and (max-width: 768px)',
        isLarge: '(min-width: 769px) and (max-width: 1024px)',
        isExtraLarge: '(min-width: 1024px)'
      }
     }).add((self) => {
    
       const { isSmall } = self.matches;
       
          // Animate
          const firstTarget = '.orange-ball';
          const firstParameters = {
            // animatable properties
            translateX: isSmall ? 0 : 1000,
            translateY: isSmall ? 1000 : 0,
            // tween parameters
            ease: 'inOut(3)',
            // playback settings
            autoplay: true,
            loop: true,
            alternate: true,
            // callback
            onLoop: () => {
              setFirstLoop((prev) => ++prev);
            }
    
          }
          animate(firstTarget, firstParameters);
    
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
            onLoop: () => setSecondLoop((prev) => ++prev),
            onBegin: () => setAnimationStatus('Playing'),
            onPause: (animation) => {
              if (!animation.completed) {
                setAnimationStatus('Paused');
              }
            },
            onComplete: () => setAnimationStatus('Stopped')
          }
          
          const redBallAnimation = animate(secondTarget, secondParameters);
          
          self.add('play', () => {
            redBallAnimation.play();
          });
          self.add('pause', () => {
            redBallAnimation.pause();
          });
          self.add('resume', () => {
            redBallAnimation.resume();
            setAnimationStatus('Playing');
          });
          self.add('complete', () => {
            redBallAnimation.complete();
          });
          
        });
        return () => scope.current.revert();
  }, [])
  
  return (
    <div ref={rootAnimation} className='p-3 bg-gray-800 text-white border-2 border-white h-full overflow-auto resize-x'>
      <h2 className="mb-2 text-xl font-bold">Simple Animation</h2>
      <div className="orange-ball component-1 w-20 h-20 bg-orange-600 rounded-full" />
      <p>Looping count: {firstLoop}</p>

      <h2 className="mb-2 mt-24 text-xl font-bold">Animation With Playback Control</h2>
      <div className="red-ball component-1 w-20 h-20 bg-red-600 rounded-full"></div>
      <div className="mt-80">
          <p>Status: {animationStatus}</p>      
          <p>Looping count: <span id="loop-count-2">{secondLoop}</span></p>      
          <button id="play-button" onClick={() => scope.current.methods.play()} className="py-1 px-3 bg-blue-500 text-white rounded border-0 me-1">Play</button>
          <button id="pause-button" onClick={() => scope.current.methods.pause()} className="py-1 px-3 bg-gray-700 text-white rounded border-0 me-1">Pause</button>
          <button id="resume-button" onClick={() => scope.current.methods.resume()} className="py-1 px-3 bg-gray-700 text-white rounded border-0 me-1">Resume</button>
          <button id="stop-button" onClick={() => scope.current.methods.complete()} className="py-1 px-3 bg-red-500 text-white rounded border-0">Stop</button>
      </div>
    </div>
  )
}

export default Index
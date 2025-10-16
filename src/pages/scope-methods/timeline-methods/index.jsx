import { animate, createScope, createTimeline } from 'animejs';
import React, { useEffect, useRef, useState } from 'react'

function Index() {
  const rootAnimation = useRef();
  const scope = useRef();
  const [firstLoopingCount, setFirstLoopingCount] = useState(0);
  const [secondLoopingCount, setSecondLoopingCount] = useState(0);
  const [showBubble, setShowBubble] = useState({
    a: false,
    b: false,
    c: false
  });

  const [showSpark, setShowSpark] = useState({
    a: false,
    b: false,
    c: false
  });

    function functionA() {
    setShowBubble((prev) => ({ ...prev, a: true }));
    setShowSpark((prev) => ({ ...prev, a: true }));
  
    setTimeout(() => {
      setShowSpark((prev) => ({ ...prev, a: false }));
    }, [500]);
  }
  
  function functionB() {
    setShowBubble((prev) => ({ ...prev, b: true }));
    setShowSpark((prev) => ({ ...prev, b: true }));
    setTimeout(() => {
      setShowSpark((prev) => ({ ...prev, b: false }));
    }, [500]);
  }
  
  function functionC() {
    setShowBubble((prev) => ({ ...prev, c: true }));
    setShowSpark((prev) => ({...prev, c: true}))

    setTimeout(() => {
      setShowSpark((prev) => ({ ...prev, c: false }));
    }, [500]);
  }
    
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

      const whiteParameters = {
        // animatable properties
        x: 130
      };

      const redParameters = {
        // animatable properties
        x: 20
      };

      const purpleParameters = {
        // animatable properties
        x: 120
      };

      // first timeline
      const firstTarget = '.white-ball';
      const secondTarget = '.red-ball';
      const thirdTarget = '.purple-ball';
        
      const timelineOneParameter = {
        default: {
          // tween parameters
          ease: 'out(1)',
          // playback settings
          duration: 300
        },
        // playback settings
        autoplay: true,
        alternate: true,
        loop: 3,
        // callback
        onLoop: () => setFirstLoopingCount((prev) => ++prev)
      }
        
        
      createTimeline(timelineOneParameter)
        .add(firstTarget, whiteParameters)
        .add(secondTarget, redParameters)
        .add(thirdTarget, purpleParameters);
      
      // second timeline
      const firstTargetTwo = '.white-ball-2';
      const secondTargetTwo = '.red-ball-2';
      const thirdTargetTwo = '.purple-ball-2';
      
      const timelineTwoParameter = {
          default: {
               // tween parameters
              ease: 'out(1)',
              // playback settings
              duration: 300
          },
          // playback settings
          autoplay: true,
          alternate: true,
          loop: 3,
          delay: 1000,
          // callback
          onLoop: () => setSecondLoopingCount(prev => ++prev)
      }
      const firstAnimations = animate(firstTargetTwo, whiteParameters);
      const secondAnimations = animate(secondTargetTwo, redParameters);
      const thirdAnimations = animate(thirdTargetTwo, purpleParameters);
      createTimeline(timelineTwoParameter).sync(firstAnimations).sync(secondAnimations).sync(thirdAnimations);

    // third timeline
    const firstTargetSquare = '.first-square';
    const secondTargetSquare = '.second-square';
    const thirdTargetSquare = '.third-square';
    const fallingTimelineParameter = {
        default: {
            // tween parameters
            ease: 'out(1)',
            // playback settings
            duration: 1000
        },
        // playback settings
        autoplay: false
    };
    
    const firstSquareParameters = {
        // animatable properties
        y: 166
    };
    
    const secondSquareParameters = {
        // animatable properties
        y: 166
    };
    
    const thirdSquareParameters = {
        // animatable properties
        y: 166
    };
        
    const fallingTimeLine = createTimeline(fallingTimelineParameter)
        .add(firstTargetSquare, firstSquareParameters, 0)
        .call(functionA, '<')
        .add(secondTargetSquare, secondSquareParameters, 1000)
        .call(functionB, '<+=250')
        .call(functionC, '+=1000')
        .add(thirdTargetSquare, thirdSquareParameters, 2000);
 
    self.add('play', () => fallingTimeLine.play());
    });
    return () => scope.current.revert();
  }, [])
  

  return (
    <div ref={rootAnimation} className="p-3 bg-gray-800 text-white border-2 border-white h-full overflow-auto">
      <h2 className="mb-2 text-xl font-bold">Simple Timeline With Animation Creation</h2>
      <div className="relative w-96 h-52 border-2 border-yellow-900 rounded">
        <div className="white-ball absolute left-0 top-20 w-10 h-10 bg-white rounded-full"></div>
        <div className="red-ball absolute right-44 top-20 w-10 h-10 bg-red-600 rounded-full"></div>
        <div className="purple-ball absolute right-32 top-20 w-10 h-10 bg-purple-600 rounded-full"></div>
      </div>
      <p>Looping count: {firstLoopingCount}</p>

      <h2 className="mb-2 text-xl font-bold mt-24">Simple Timeline With Animation Synchronization</h2>
      <div className="relative w-96 h-52 border-2 border-yellow-900 rounded">
        <div className="white-ball-2 absolute left-0 top-20 w-10 h-10 bg-white rounded-full"></div>
        <div className="red-ball-2 absolute right-44 top-20 w-10 h-10 bg-red-600 rounded-full"></div>
        <div className="purple-ball-2 absolute right-32 top-20 w-10 h-10 bg-purple-600 rounded-full"></div>
      </div>
      <p>Looping count: {secondLoopingCount}</p>

      <h2 className="mb-2 text-xl font-bold mt-24">Simple Timeline With Playback Control and Time Postion</h2>
      <button id="play-button" onClick={() => scope.current.methods.play()} className="py-1 px-3 bg-blue-500 text-white rounded border-0 mb-2">Play</button>
      <div className="relative w-96 h-52 border-2 border-yellow-900 rounded">
        <div className="first-square absolute left-0 top-0 w-10 h-10 bg-white rounded"></div>
        <div className="second-square absolute right-44 top-0 w-10 h-10 bg-red-600 rounded"></div>
        <div className="third-square absolute right-0 top-0 w-10 h-10 bg-purple-600 rounded"></div>

        {showBubble?.a &&
          (<div id="bubble-white" className="absolute left-0 bottom-24 w-max h-6 bg-white rounded-md text-black text-xs p-1 flex justify-center items-center">
              Function A called
        </div>)}
        {showSpark.a && (<div id="spark-white" className="absolute bottom-2 left-12">
          <div className="relative">
            <div className="w-4 bottom-0 left-0 absolute origin-bottom-left -rotate-90 border-b-2 border-white"></div>
            <div className="w-4 bottom-0 left-0 absolute origin-bottom-left -rotate-45 border-b-2 border-white"></div>
            <div className="w-4 bottom-0 left-0 absolute origin-bottom-left border-b-2 border-white"></div>
          </div>
        </div>)}

        {showBubble.b && (<div id="bubble-red" className="absolute right-36 bottom-24 w-max h-6 bg-white rounded-md text-black text-xs p-1 flex justify-center items-center">
          Function B called
        </div>)}
        {showSpark.b && (<div id="spark-red" className="absolute bottom-2 right-40">
          <div className="relative">
              <div className="absolute bottom-0 left-0 w-4 origin-bottom-left -rotate-45 border-b-2 border-red-600"></div>
              <div className="absolute bottom-0 left-0 w-4 origin-bottom-left -rotate-90 border-b-2 border-red-600"></div>
              <div className="absolute bottom-0 left-0 w-4 origin-bottom-left border-b-2 border-red-600"></div>
          </div>
        </div>)}

        {showBubble.c && (<div id="bubble-purple" className="absolute right-0 bottom-24 w-max h-6 bg-white rounded-md text-black text-xs p-1 flex justify-center items-center">
          Function C called
        </div>)}
        {showSpark.c && (<div id="spark-purple" className="absolute bottom-2 right-16">
          <div className="relative">
            <div className="absolute bottom-0 left-0 w-4 origin-bottom-right rotate-45 border-b-2 border-purple-600"></div>
            <div className="absolute bottom-0 left-0 w-4 origin-bottom-right rotate-90 border-b-2 border-purple-600"></div>
            <div className="absolute bottom-0 left-0 w-4 origin-bottom-right border-b-2 border-purple-600"></div>
          </div>
        </div>)}
        
      </div>
    </div>
  )
}

export default Index
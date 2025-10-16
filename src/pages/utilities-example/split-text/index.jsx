import { animate, createScope, createTimeline, splitText, stagger } from 'animejs';
import React, { useEffect, useRef } from 'react'

function Index() {
  const rootAnimation = useRef(null);
  const scope = useRef(null);

  useEffect(() => {
    scope.current = createScope({
      root: rootAnimation.current
    }).add(() => {
      //first animation
      const { words } = splitText('#first', {
        words: { wrap: 'clip' },
      });

      const parameters = {
        ease: 'inOut(3)',
        duration: 650,
        y: [($el => +$el.dataset.line % 2 ? '100%' : '-100%'), '0%'],
        rotate: 360,
        loop: true,
        alternate: true,
        delay: stagger(125),
      }
      animate(words, parameters);

      // Second Animation
      const { words: secondWords, chars: secondChars } = splitText('#second', {
        words: { wrap: 'clip' },
        chars: true
      });

      const timelineParameter = {
        default: {
          // tween parameters
          ease: 'inOut(3)',
          // playback settings
          duration: 650
        },
        // playback settings
        loop: true,
      };
      const wordsParameter = {
        y: ['-100%', '0%']
      };
      const charParameter = {
        y: '-100%'
      }
      createTimeline(timelineParameter)
        .add(secondWords, wordsParameter, stagger(150))
        .add(secondChars, charParameter, stagger(50, { from: 'random' }));
    });
  
    return () => scope.current.revert();
  }, [])
  
  return (
    <div ref={rootAnimation} className='p-3 bg-gray-800 text-white border-2 border-white h-min overflow-auto'>
      <h2 className="mb-2 text-xl font-bold">Text Animation</h2>
      <p id='first'>All for one <br /> One for all </p>
      <p id='second' className='mt-4'>Lorem ipsum dolor sit amet</p>
    </div>
  )
}

export default Index
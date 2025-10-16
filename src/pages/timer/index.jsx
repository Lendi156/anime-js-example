import { createScope, createTimer } from 'animejs';
import React, { useEffect, useRef, useState } from 'react'

function Index() {
	const rootAnimation = useRef();
	const scope = useRef();
	const [time, setTime] = useState(0);
	const [loop, setLoop] = useState(0);

	useEffect(() => {
		scope.current = createScope({
			root: rootAnimation.current
		}).add((self) => {
			 const timer = createTimer({
				duration: 1000,
				loop: true,
				frameRate: 30,
				autoplay: false,
				onUpdate: self => setTime((self.currentTime/1000).toFixed(2)),
				onLoop: self => setLoop(self._currentIteration)
			 });
			
			self.add('play', () => {
				timer.play();
			});
			self.add('pause', () => {
				timer.pause();
			});
			self.add('resume', () => {
				timer.resume();
			});
			self.add('restart', () => {
				timer.restart();
				setLoop(0);
			});
		});
		
		return () => scope.current.revert();
	}, [])
	
  return (
		<div ref={rootAnimation} className='p-3 bg-gray-800 text-white border-2 border-white h-min'>
      <h2 className="mb-2 text-xl font-bold">Timer</h2>
			
			<span className='p-2 bg-orange-800 rounded-sm me-2'>{time}</span>
			<span className='p-2 bg-orange-800 rounded-sm'>{loop}</span>
			<div className='mt-4'>
				<button id="play-button" onClick={() => scope.current.methods.play()} className="py-1 px-3 bg-blue-500 text-white rounded border-0 me-1">Play</button>
				<button id="pause-button" onClick={() => scope.current.methods.pause()} className="py-1 px-3 bg-gray-700 text-white rounded border-0 me-1">Pause</button>
				<button id="resume-button" onClick={() => scope.current.methods.resume()} className="py-1 px-3 bg-gray-700 text-white rounded border-0 me-1">Resume</button>
				<button id="stop-button" onClick={() => scope.current.methods.restart()} className="py-1 px-3 bg-orange-500 text-white rounded border-0">Restart</button>
			</div>
		</div>
  )
}

export default Index
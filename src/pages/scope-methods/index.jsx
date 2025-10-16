// import { animate, createScope } from 'animejs'
// import { useEffect, useRef, useState } from 'react'
import { useState } from 'react';
import AnimateMethods from './animate-methods'
import AnimatableMethods from './animatable-methods'
import TimelineMethods from './timeline-methods'


function Index() {
  const [selectedTab, setSelctedTab] = useState('timeline'); // animate || animatable || timeline
  
  return (
    <div>
      <div className='flex gap-2'>
        <button id="play-button" onClick={() => setSelctedTab('animate')} className={`right-0 py-1 px-3 ${selectedTab === 'animate' ? 'bg-blue-500 text-white' : 'bg-white text-black'} rounded border-0 mb-2`}>Animate</button>
        <button id="play-button" onClick={() => setSelctedTab('animatable')} className={`right-0 py-1 px-3 ${selectedTab === 'animatable' ? 'bg-blue-500 text-white' : 'bg-white text-black'} rounded border-0 mb-2`}>Animatable</button>
        <button id="play-button" onClick={() => setSelctedTab('timeline')} className={`right-0 py-1 px-3 ${selectedTab === 'timeline' ? 'bg-blue-500 text-white' : 'bg-white text-black'} rounded border-0 mb-2`}>Timeline</button>
      </div>
      {selectedTab === 'animate' && <AnimateMethods />}
      {selectedTab === 'animatable' && <AnimatableMethods />}
      {selectedTab === 'timeline' && <TimelineMethods />}
    </div>
    
  )
}

export default Index
import { createDraggable, createScope } from 'animejs';
import React, { useEffect, useRef, useState } from 'react'

function Index() {
  const rootAnimation = useRef();
  const scope = useRef();
  const [coordinates, setCoordinaates] = useState({ x: 0, y: 0 })
  const [snapCoordinates, setSnapCoordinaates] = useState({x: 0, y: 0})
  
  
  useEffect(() => {
    scope.current = createScope({
      root: rootAnimation.current
    }).add(() => {
      createDraggable('#first', {
        container: '#first-container',
        containerFriction: 1,
        onUpdate: (self) => setCoordinaates({x: self.x, y: self.y})
      });
      createDraggable('#second', {
        container: '#second-container',
        snap: 56, // Global to both x and y
        releaseStiffness: 10000,
        x: { snap: [0, 112, 224, 336] }, // Specific to x 
        onSettle: (self) => setSnapCoordinaates({x: self.x, y: self.y})
      });
    });
    
    return () => scope.current.revert();
  }, []);
  return (
    <div className='p-3 bg-gray-800 text-white border-2 border-white h-min'>
      <h2 className="mb-2 text-xl font-bold">Simple Draggable</h2>
      <div id='first-container' className="relative w-96 h-52 border-2 border-yellow-900 rounded mb-4">
        <div id='first' className="red-ball absolute right-44 top-20 w-10 h-10 bg-red-600 rounded-full"></div>
      </div>
      <h3>x: {coordinates.x} y: {coordinates.y}</h3>

      <h2 className="mb-2 mt-10 text-xl font-bold">Snap Draggable</h2>
      <div id='second-container' className="relative border-2 border-yellow-900 rounded mb-4 grid-line grid-area" style={{width: '394px', height: '226px'}}>
        <div id='second' className="red-ball absolute left-0 top-0 bg-red-600 rounded-full" style={{ width: '56px', height: '56px' }}></div>
        <div className='h-full bg-gray-400 opacity-40 absolute' style={{ width: '56px', left: '56px' }} />
        <div className='h-full bg-gray-400 opacity-40 absolute' style={{ width: '56px', left: '168px' }} />
        <div className='h-full bg-gray-400 opacity-40 absolute' style={{ width: '56px', left: '280px' }} />
      </div>
      <h3>x: {snapCoordinates.x} y: {snapCoordinates.y}</h3>

    </div>
  )
}

export default Index
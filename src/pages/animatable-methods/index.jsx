import React, { useRef } from 'react'

function Index() {
  const iframeRef = useRef(null);

  const handleRefresh = () => {
    if (iframeRef.current) {
      iframeRef.current.contentWindow.location.reload();
    }
  };

  return (
    <div className='grow flex flex-col'>
      <div className='flex justify-end'>
        <button id="play-button" className="right-0 py-1 px-3 bg-blue-500 text-white rounded border-0 mb-2" onClick={handleRefresh}>Refresh</button>
      </div>
      <iframe
        ref={iframeRef}
        src="/vanilla-page/animatable-methods/index.html"
        style={{ width: "100%", flexGrow: 1, border: "none" }}
        title="Vanilla Page"
      />
    </div>
  )
}

export default Index
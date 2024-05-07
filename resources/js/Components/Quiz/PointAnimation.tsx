import React, { useState, useEffect } from 'react';

function PointAnimation({ isVisible, current_question }: { isVisible: boolean, current_question: number }) {
  const [show, setShow] = useState(isVisible);

  useEffect(() => {
    // If isVisible is true, show the component and set a timeout to hide it after 5 seconds
    if (isVisible) {
      setShow(true); // Set show to true immediately
      const timer = setTimeout(() => {
        setShow(false); // Set show to false after 5 seconds
      }, 2000);

      // Clear the timeout when the component unmounts or when isVisible becomes false
      return () => clearTimeout(timer);
    } else {
      setShow(false); // Hide the component if isVisible becomes false immediately
    }
  }, [isVisible, current_question]);

  // Return null if show is false, else return the component with fade-in animation
  return show ? (
    <div className='z-[99999] fixed top-0 bottom-56 left-0 right-0 mx-auto pointer-events-none flex justify-center items-center'>
      <div className="fade-in px-8 py-3 ">
        {/* Content to be faded in */}
        <h2 className='text-7xl secondary-font text-white'>+5</h2>
      </div>
    </div>
  ) : null;
}

export default PointAnimation;
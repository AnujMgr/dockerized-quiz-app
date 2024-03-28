import React, { useState, useEffect } from 'react';

function PointAnimation({ isVisible }: { isVisible: boolean }) {
  const [show, setShow] = useState(isVisible);
  console.log(isVisible)

  useEffect(() => {
    // If isVisible is true, show the component and set a timeout to hide it after 5 seconds
    if (isVisible) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
      }, 5000);

      // Clear the timeout when the component unmounts or when isVisible becomes false
      return () => clearTimeout(timer);
    }
  }, [show]);

  // Return null if show is false, else return the component with fade-in animation
  return isVisible ? (
    <div className="fade-in">
      {/* Content to be faded in */}
      <h1>Hello, World!</h1>
    </div>
  ) : null;
}

export default PointAnimation;
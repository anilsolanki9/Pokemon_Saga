import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import Lottie from 'lottie-react';
import fireAnimation from '../assets/fire.json';

const Fire2 = forwardRef(({ speed = 1 }, ref) => {
  const lottieRef = useRef();

  useImperativeHandle(ref, () => ({
    play: () => lottieRef.current?.play(),
    reset: () => {
      lottieRef.current?.stop();
      lottieRef.current?.goToAndStop(0, true);
    },
    setSpeed: s => lottieRef.current?.setSpeed(s),
  }));

  return (
    <Lottie
      lottieRef={lottieRef}
      animationData={fireAnimation}
      loop={false}
      autoplay={false}
      speed={speed}
      style={{ width: '100%', height: '100%' }}
    />
  );
});

export default Fire2;

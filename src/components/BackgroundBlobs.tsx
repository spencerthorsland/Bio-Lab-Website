import React from 'react';

const BackgroundBlobs: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-bio-mint/30">
      <div className="absolute top-[-10%] left-[-10%] h-[50%] w-[50%] animate-pulse rounded-full bg-bio-teal/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[60%] w-[60%] animate-pulse rounded-full bg-bio-green/20 blur-[150px] delay-700" />
      <div className="absolute top-[20%] right-[10%] h-[30%] w-[30%] animate-pulse rounded-full bg-blue-200/20 blur-[100px] delay-1000" />
    </div>
  );
};

export default BackgroundBlobs;

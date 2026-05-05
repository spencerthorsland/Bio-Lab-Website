const BackgroundBlobs = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(94,140,255,0.12),transparent_32%),linear-gradient(180deg,rgba(129,199,132,0.12),transparent_42%),linear-gradient(0deg,rgba(17,24,39,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(17,24,39,0.04)_1px,transparent_1px)] bg-[size:100%_100%,100%_100%,44px_44px,44px_44px] dark:bg-[linear-gradient(135deg,rgba(94,140,255,0.18),transparent_32%),linear-gradient(180deg,rgba(129,199,132,0.12),transparent_42%),linear-gradient(0deg,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)]" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white/80 to-transparent dark:from-slate-950/80" />
    </div>
  );
};

export default BackgroundBlobs;

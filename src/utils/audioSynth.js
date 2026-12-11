let masterMuted = false;

export const setMasterMute = (muted) => {
  masterMuted = muted;
};

export const playClickSound = (type = 'light') => {
  if (masterMuted) return;
  console.log(`[Audio] Click sound: ${type}`);
};

export const playBootSound = () => {
  if (masterMuted) return;
  console.log('[Audio] PS1 Boot sound played');
};

export const playLaserSeekSound = () => {
  if (masterMuted) return;
  console.log('[Audio] Laser seek sound played');
};

export const playMenuBeep = () => {
  if (masterMuted) return;
  console.log('[Audio] Menu beep played');
};
// Leave empty to use the shared CUT image in all four slots.
// For the exhibition, list four image URLs in collection order: arch, flower, puzzle, star.
const exhibitionTargets = [];
const sharedTarget = './assets/cut-target.jpg';
const scanTargetImages = exhibitionTargets.length === 4 ? exhibitionTargets : [sharedTarget];
const isSharedTarget = scanTargetImages.length === 1;
const compiledTargetFile = isSharedTarget ? 'cut-demo.mind' : 'targets.mind';

export const defaultPopup = {
  id: 'popup-default',
  title: 'Welcome!',
  description: 'Edit Panel üzerinden metinleri ve öğeleri özelleştirebilirsin.',
  image: {
    desktop: 'https://picsum.photos/seed/related/960/540',
    mobile: 'https://picsum.photos/seed/related/420/300'
  },
  elements: [
    { id: 'title', type: 'text', value: 'Hoş geldin' },
    { id: 'cta', type: 'button', label: 'Shop Now', href: '/' },
    { id: 'timer', type: 'countdown', endsAt: Date.now() + 2*24*60*60*1000 }
  ],
  triggers: { openOnLoad: true, onScrollPercent: null, exitIntent: false, minCartTotal: 0 }
};

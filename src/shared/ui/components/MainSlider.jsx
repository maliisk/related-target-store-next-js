'use client';
import { useEffect, useRef } from 'react';

export default function MainSlider() {
  const ref = useRef(null);
  useEffect(() => { /* gerçek sliderı sonra bağlarız */ }, []);
  return (
    <div ref={ref} style={{height:200, display:'grid', placeItems:'center', background:'#e5e7eb'}}>
      <div>MAIN SLIDER (placeholder)</div>
    </div>
  );
}

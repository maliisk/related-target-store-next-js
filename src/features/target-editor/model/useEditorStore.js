'use client';
import { create } from 'zustand';

export const useEditorStore = create((set, get) => ({
  activeTarget: null,
  selectedElementId: null,
  setActiveTarget: (cfg) => set({ activeTarget: cfg }),
  selectElement: (id) => set({ selectedElementId: id }),
  updateElement: (id, patch) => {
    const s = get();
    if (!s.activeTarget) return;
    set({
      activeTarget: {
        ...s.activeTarget,
        elements: s.activeTarget.elements.map(el => el.id === id ? { ...el, ...patch } : el)
      }
    });
  }
}));

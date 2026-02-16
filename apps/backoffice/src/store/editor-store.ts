import { create } from "zustand";
import type { Component } from "@sdui/schema";

interface EditorState {
  screenId: string;
  screenName: string;
  components: Component[];
  selectedComponentId: string | null;

  // Actions
  setScreenId: (id: string) => void;
  setScreenName: (name: string) => void;
  addComponent: (component: Component) => void;
  updateComponent: (id: string, updates: Partial<Component>) => void;
  removeComponent: (id: string) => void;
  reorderComponents: (components: Component[]) => void;
  setSelectedComponent: (id: string | null) => void;
  loadScreen: (screenId: string, name: string, components: Component[]) => void;
  clearScreen: () => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  screenId: "home",
  screenName: "Home Screen",
  components: [],
  selectedComponentId: null,

  setScreenId: (id) => set({ screenId: id }),
  setScreenName: (name) => set({ screenName: name }),

  addComponent: (component) =>
    set((state) => ({
      components: [...state.components, component],
    })),

  updateComponent: (id, updates) =>
    set((state) => ({
      components: state.components.map((comp) =>
        comp.id === id ? { ...comp, ...updates } : comp
      ),
    })),

  removeComponent: (id) =>
    set((state) => ({
      components: state.components.filter((comp) => comp.id !== id),
      selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId,
    })),

  reorderComponents: (components) => set({ components }),

  setSelectedComponent: (id) => set({ selectedComponentId: id }),

  loadScreen: (screenId, name, components) =>
    set({
      screenId,
      screenName: name,
      components,
      selectedComponentId: null,
    }),

  clearScreen: () =>
    set({
      screenId: "new-screen",
      screenName: "New Screen",
      components: [],
      selectedComponentId: null,
    }),
}));

import { create } from 'zustand'

type CounterStore = {
    count: number;
    inc: () => void;
    dec: () => void;
}

const useCounterStore = create<CounterStore>((set) => ({
    count: 1, 
    inc: () => set((state) => ({ count: state.count + 1 })), // increment function
    dec: () => set((state) => ({ count: state.count - 1 })), // decrement function
}))

export default useCounterStore;

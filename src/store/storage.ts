import Storage from 'expo-sqlite/kv-store';
import { createJSONStorage, type StateStorage } from 'zustand/middleware';

let lastWrite: Promise<unknown> = Promise.resolve();

// Native async queries run in parallel, so an older state could be written last
const queueWrite = (write: () => Promise<unknown>) => {
  lastWrite = lastWrite.then(
    () => write(),
    () => write(),
  );
  return lastWrite;
};

const kvStorage: StateStorage = {
  getItem: (name) => Storage.getItemSync(name),
  setItem: (name, value) => queueWrite(() => Storage.setItem(name, value)),
  removeItem: (name) => queueWrite(() => Storage.removeItem(name)),
};

export const persistStorage = createJSONStorage(() => kvStorage);

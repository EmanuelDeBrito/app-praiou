import RNAsyncStorage from "@react-native-async-storage/async-storage";
import { IStorage } from "../IStorage";

const getItem = async (key: string) => {
  const item = await RNAsyncStorage.getItem(key);

  if (item) {
    return JSON.parse(item);
  }

  return null;
};

const setItem = async (key: string, value: any) => {
  await RNAsyncStorage.setItem(key, JSON.stringify(value));
};

const removeItem = async (key: string) => {
  await RNAsyncStorage.removeItem(key);
};

export const AsyncStorage: IStorage = {
  getItem: getItem,
  setItem: setItem,
  removeItem: removeItem,
};

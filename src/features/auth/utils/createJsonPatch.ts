import { compare, type Operation } from 'fast-json-patch';

export const createJsonPatch = <T extends object>(originalData: T, updatedData: T): Operation[] => {
  return compare(originalData, updatedData);
};

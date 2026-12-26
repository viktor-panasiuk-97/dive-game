import * as Device from 'expo-device';

const BYTES_PER_GIB = 1024 ** 3;

/** Reported RAM in GiB, below the nominal size (a 4 GB device reports ~3.5–3.7); null when unknown. */
export const DEVICE_MEMORY =
  Device.totalMemory === null ? null : Device.totalMemory / BYTES_PER_GIB;

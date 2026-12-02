import { LocalMediaStorageAdapter } from "./local-adapter";
import { R2MediaStorageAdapter } from "./r2-adapter";
import type { MediaStorageProvider, StorageProviderKind } from "./types";

export type {
  MediaStorageProvider,
  StorageProviderKind,
  StoredMediaObject,
  UploadMediaInput,
} from "./types";

export function resolveStorageProviderKind(): StorageProviderKind {
  const raw = process.env.MEDIA_STORAGE_PROVIDER?.toLowerCase();
  if (raw === "r2") {
    return "r2";
  }
  return "local";
}

/**
 * Returns the configured media storage adapter ("local" for dev, "r2" for production).
 */
export function getMediaStorage(): MediaStorageProvider {
  const kind = resolveStorageProviderKind();
  if (kind === "r2") {
    return new R2MediaStorageAdapter();
  }
  return new LocalMediaStorageAdapter();
}

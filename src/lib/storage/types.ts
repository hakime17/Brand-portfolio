export type StorageProviderKind = "local" | "r2";

export interface UploadMediaInput {
  key: string;
  body: Buffer;
  contentType: string;
}

export interface StoredMediaObject {
  key: string;
  url: string;
  provider: StorageProviderKind;
}

/**
 * Provider-agnostic media storage contract.
 * Keeps public/admin code decoupled from local dev storage vs. Cloudflare R2 in production.
 */
export interface MediaStorageProvider {
  readonly provider: StorageProviderKind;
  isConfigured(): boolean;
  getPublicUrl(key: string): string;
  putObject(input: UploadMediaInput): Promise<StoredMediaObject>;
  deleteObject(key: string): Promise<void>;
}

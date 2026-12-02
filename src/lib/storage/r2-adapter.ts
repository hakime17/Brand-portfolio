import type { MediaStorageProvider, StoredMediaObject } from "./types";

export interface R2StorageConfig {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  publicUrl: string;
}

export function readR2Config(): R2StorageConfig {
  return {
    accountId: process.env.R2_ACCOUNT_ID ?? "",
    accessKeyId: process.env.R2_ACCESS_KEY_ID ?? "",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY ?? "",
    bucketName: process.env.R2_BUCKET_NAME ?? "",
    publicUrl: process.env.R2_PUBLIC_URL ?? "",
  };
}

/**
 * Cloudflare R2 (S3-compatible) storage adapter structure for Vercel production.
 * Actual S3 client upload/delete calls will be wired in Stage 6 (Media Library).
 */
export class R2MediaStorageAdapter implements MediaStorageProvider {
  readonly provider = "r2" as const;
  private readonly config: R2StorageConfig;

  constructor(config: R2StorageConfig = readR2Config()) {
    this.config = config;
  }

  isConfigured(): boolean {
    return Boolean(
      this.config.accountId &&
        this.config.accessKeyId &&
        this.config.secretAccessKey &&
        this.config.bucketName &&
        this.config.publicUrl
    );
  }

  getEndpointUrl(): string {
    return `https://${this.config.accountId}.r2.cloudflarestorage.com`;
  }

  getPublicUrl(key: string): string {
    const base = this.config.publicUrl.replace(/\/+$/, "");
    const normalized = key.replace(/^\/+/, "");
    return base ? `${base}/${normalized}` : `/${normalized}`;
  }

  async putObject(): Promise<StoredMediaObject> {
    throw new Error(
      "Cloudflare R2 upload execution is deferred to Stage 6 (Admin Media Library)."
    );
  }

  async deleteObject(): Promise<void> {
    throw new Error(
      "Cloudflare R2 delete execution is deferred to Stage 6 (Admin Media Library)."
    );
  }
}

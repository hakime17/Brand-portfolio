import path from "node:path";
import type { MediaStorageProvider, StoredMediaObject } from "./types";

/**
 * Local filesystem media storage adapter for temporary development use.
 * Not suitable for ephemeral serverless filesystems (e.g., Vercel production).
 */
export class LocalMediaStorageAdapter implements MediaStorageProvider {
  readonly provider = "local" as const;
  private readonly baseDir: string;

  constructor(baseDir = process.env.LOCAL_MEDIA_DIR || "public/uploads") {
    this.baseDir = baseDir;
  }

  isConfigured(): boolean {
    return Boolean(this.baseDir);
  }

  getPublicUrl(key: string): string {
    const normalized = key.replace(/^\/+/, "");
    return `/uploads/${normalized}`;
  }

  getDiskPath(key: string): string {
    const normalized = key.replace(/^\/+/, "");
    // Dev-only adapter: opt out of whole-project file tracing (Vercel bundle size).
    return path.resolve(
      /*turbopackIgnore: true*/ process.cwd(),
      this.baseDir,
      normalized
    );
  }

  async putObject(): Promise<StoredMediaObject> {
    throw new Error(
      "Media upload execution is deferred to Stage 6 (Admin Media Library)."
    );
  }

  async deleteObject(): Promise<void> {
    throw new Error(
      "Media deletion execution is deferred to Stage 6 (Admin Media Library)."
    );
  }
}

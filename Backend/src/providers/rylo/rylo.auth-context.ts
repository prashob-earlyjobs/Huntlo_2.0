import { AsyncLocalStorage } from 'node:async_hooks';

/** Per-request outbound voice API credentials (org integration override). */
export type RyloCredentialOverride = {
  clientId: string;
  clientSecret: string;
};

const store = new AsyncLocalStorage<RyloCredentialOverride>();

export function getRyloCredentialOverride(): RyloCredentialOverride | undefined {
  return store.getStore();
}

export function runWithRyloCredentials<T>(
  credentials: RyloCredentialOverride,
  fn: () => Promise<T>
): Promise<T> {
  return store.run(credentials, fn);
}

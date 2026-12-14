// The sandbox build of the ABHA app, offered in the top bar, on the HIE-CM home
// page and on the P1 milestone page. The file sits at a fixed address that is
// overwritten when a new build ships, so no version is stated here: it would go
// stale silently.
export const phrSandboxApp = {
  url: 'https://cdn.nha.ohc.network/abha-phr-sbx.apk',
} as const;

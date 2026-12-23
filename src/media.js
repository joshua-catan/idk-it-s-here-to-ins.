// The single-file edition supplies its images and soundtrack as local blobs.
export function media(name) {
  return globalThis.paxMedia?.[name] ?? './' + name
}

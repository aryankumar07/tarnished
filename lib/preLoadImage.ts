
const cache = new Map<string, Promise<HTMLImageElement>>()

export const PreLoadImage = (src: string): Promise<HTMLImageElement> => {

  const exisitng = cache.get(src)
  if (exisitng) {
    return exisitng;
  }

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async"
    img.src = src;
    img.decode().then(
      () => resolve(img),
      () => {
        cache.delete(src)
        reject(new Error(`Failed to preload image: ${src}`))
      }
    )
  })
  cache.set(src, promise);
  return promise;
}

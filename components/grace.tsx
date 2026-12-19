import { graces } from "../constants/data"
import { useEffect } from "react"
import LinkPremative from "./link-premative"
import { HoverImageItem, HoverImageList } from "./hover-image-list"
import { PreLoadImage } from "../lib/preLoadImage"

export const Grace = () => {

  useEffect(() => {
    graces.forEach(({ image }) => {
      if (!image) return
      PreLoadImage(image).catch((e: Error) => {
        console.error(e.message)
      })
    })
  }, [])


  return (
    <div className="flex flex-col justify-start items-start gap-4 select-none w-full">
      <h1 className="text-foreground/50">Previous Grace</h1>
      <HoverImageList className="w-full flex flex-col">
        {graces.map((grace) => (
          <HoverImageItem key={grace.title} image={grace.image} alt={grace.title}>
            <LinkPremative
              href={grace.liveLink}
              external={/^https?:\/\//.test(grace.liveLink)}
              className="group block w-full border-b border-foreground/20 py-3"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="underline decoration-orange group-hover:text-orange">{grace.title}</h2>
                  {grace.description && (
                    <p className="text-sm text-foreground/60">{grace.description}</p>
                  )}
                </div>
                <div className="bg-orange shrink-0 mt-1 text-black">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
                </div>
              </div>
            </LinkPremative>
          </HoverImageItem>
        ))}
      </HoverImageList>
    </div>
  )
}

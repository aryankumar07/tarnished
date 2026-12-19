'use client'

import { ProjectInfo } from "../constants/data"
import LinkPremative from "./link-premative"
import SoundComponent from "./soundComponent"
import { HoverImageItem, HoverImageList } from "./hover-image-list"
import { useEffect } from "react"
import { PreLoadImage } from "../lib/preLoadImage"


const Projects = () => {

  // Preload from the same data the hover list renders, so the URLs always match
  useEffect(() => {
    ProjectInfo.forEach(({ image }) => {
      if (!image) return
      PreLoadImage(image).catch((e: Error) => {
        console.error(e.message)
      })
    })
  }, [])


  return (
    <div className="flex flex-col gap-4 justify-start items-start select-none">
      <h1 className="text-foreground/50">Projects</h1>
      <HoverImageList className="flex flex-col gap-6 justify-start items-start">
        {
          ProjectInfo.map((info) => {
            // Open the live site, or fall back to GitHub if there is no live link
            const href = info.LiveLink || info.GithubLink

            const content = (
              <p>
                <span className="underline decoration-orange group-hover:text-black group-hover:bg-orange">{info.title}:</span>
                {" "}{info.Content}
              </p>
            )

            return (
              <HoverImageItem key={info.title} image={info.image} alt={info.title}>
                {href ? (
                  <SoundComponent
                    href="/sounds/hover.mp3"
                    render={(handlePlay) => (
                      <LinkPremative
                        href={href}
                        external
                        className="group block cursor-pointer"
                      >
                        <div onMouseEnter={handlePlay}>{content}</div>
                      </LinkPremative>
                    )}
                  />
                ) : (
                  <div className="group">{content}</div>
                )}
              </HoverImageItem>
            )
          })
        }
      </HoverImageList>
    </div>
  )
}

export default Projects

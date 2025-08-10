import type { FC } from "react"
import type { IPhoto } from "./PhotoList"

const Photo: FC<{picture: IPhoto}> = ({ picture }) => {
  return (
    <div>{picture.title}</div>
  )
}

export default Photo
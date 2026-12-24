import {useBoardStates} from '@store'
import {displayUserName, formatPostDate} from '@util'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'

import '../_style/PostHeaderPart.scss'

type PostHeaderPartProps = DivCommonProps & {}

export const PostHeaderPart: FC<PostHeaderPartProps> = ({className, style, ...props}) => {
  const {selectedPost} = useBoardStates()

  if (!selectedPost) return null

  return (
    <div className={`PostHeader_Part ${className || ''}`} style={style} {...props}>
      <p className="_title_post">{selectedPost.title}</p>
      <p className="_meta_post">
        {displayUserName(selectedPost.authorUserName, selectedPost.authorUserId)} {formatPostDate(selectedPost.updatedAt)}
      </p>
    </div>
  )
}

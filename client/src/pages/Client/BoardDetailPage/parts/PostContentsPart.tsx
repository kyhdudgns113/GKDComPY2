import {useBoardStates} from '@store'
import {renderPostMarkdown} from '@util'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'

import '../_style/PostContentsPart.scss'

type PostContentsPartProps = DivCommonProps & {}

export const PostContentsPart: FC<PostContentsPartProps> = ({className, style, ...props}) => {
  const {selectedPost} = useBoardStates()

  if (!selectedPost) return null

  return (
    <div className={`PostContents_Part ${className || ''}`} style={style} {...props}>
      {selectedPost.contents.trim() ? (
        <div className="_contents_post" dangerouslySetInnerHTML={{__html: renderPostMarkdown(selectedPost.contents)}} />
      ) : (
        <p className="_empty_post">{'<비었음>'}</p>
      )}
    </div>
  )
}

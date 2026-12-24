import {useCallback} from 'react'
import {useNavigate} from 'react-router-dom'

import {displayUserName, formatPostDate, renderListPreviewMarkdown} from '@util'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'
import type {PostType} from '@shareType'

import '../_style/BoardPostObject.scss'

type BoardPostObjectProps = DivCommonProps & {
  post: PostType
}

export const BoardPostObject: FC<BoardPostObjectProps> = ({post, className, style, ...props}) => {
  const navigate = useNavigate()

  const onClickPost = useCallback(() => {
    if (post.clubOId) {
      navigate(`/client/club/discuss/${post.clubOId}/post/${post.postOId}`)
    } // ::
    else {
      navigate(`/client/commonDoc/post/${post.postOId}`)
    }
  }, [navigate, post.clubOId, post.postOId])

  return (
    <div className={`BoardPost_Object ${className || ''}`} style={style} onClick={onClickPost} {...props}>
      <div className="_row_title">
        <p className="_title_post">{post.title}</p>
        <p className="_meta_post">
          {formatPostDate(post.updatedAt)} {displayUserName(post.authorUserName, post.authorUserId)}
        </p>
      </div>
      {post.contents.trim() ? (
        <div className="_preview_post" dangerouslySetInnerHTML={{__html: renderListPreviewMarkdown(post.contents)}} />
      ) : (
        <p className="_empty_post">{'<비었음>'}</p>
      )}
    </div>
  )
}

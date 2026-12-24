import {useCallback} from 'react'
import {useParams} from 'react-router-dom'

import {useAuthStatesContext, useDocumentCallbacksContext} from '@context'
import {AUTH_GOLD} from '@secret'
import {displayUserName, formatCommentDate} from '@util'

import {CommentEditModule} from '../modules'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'
import type {CommentType} from '@shareType'

import '../_style/CommentObject.scss'

type CommentObjectProps = DivCommonProps & {
  comment: CommentType
  isEditing: boolean
  onStartEdit: (commentOId: string) => void
  onEndEdit: () => void
}

export const CommentObject: FC<CommentObjectProps> = ({comment, isEditing, onStartEdit, onEndEdit, className, style, ...props}) => {
  const {postOId} = useParams()
  const {commAuth, userOId} = useAuthStatesContext()
  const {loadPost, deleteComment} = useDocumentCallbacksContext()

  const isMine = comment.authorUserOId === userOId
  const canDeleteComment = isMine || commAuth >= AUTH_GOLD

  const onClickEdit = useCallback(() => {
    onStartEdit(comment.commentOId)
  }, [comment.commentOId, onStartEdit])

  const onClickDelete = useCallback(() => {
    if (!confirm('댓글을 삭제하시겠습니까?')) return
    deleteComment(comment.commentOId).then(ok => {
      if (ok && postOId) loadPost(postOId)
    })
  }, [comment.commentOId, deleteComment, loadPost, postOId])

  return (
    <div className={`Comment_Object ${className || ''}`} style={style} {...props}>
      <div className="_comment_wrapper">
        <p className="_author_comment">{displayUserName(comment.authorUserName, comment.authorUserId)}</p>

        {isEditing ? (
          <CommentEditModule comment={comment} onSaved={onEndEdit} />
        ) : (
          <p className="_contents_comment">{comment.contents}</p>
        )}

        <p className="_date_comment">
          {formatCommentDate(comment.createdAt)}
          {comment.isEdited ? ' (수정됨)' : ''}
        </p>

        <div className="_row_buttons">
          {isMine && (
            <button type="button" onClick={onClickEdit}>
              수정
            </button>
          )}
          {canDeleteComment && (
            <button type="button" onClick={onClickDelete}>
              삭제
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

import {useCallback} from 'react'
import {useNavigate, useParams} from 'react-router-dom'

import {useAuthStatesContext, useDocumentCallbacksContext} from '@context'
import {AUTH_GOLD, AUTH_SILVER} from '@secret'
import {useBoardStates} from '@store'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'

import '../_style/PostButtonPart.scss'

type PostButtonPartProps = DivCommonProps & {}

export const PostButtonPart: FC<PostButtonPartProps> = ({className, style, ...props}) => {
  const {clubOId, postOId} = useParams()
  const {commAuth, userOId} = useAuthStatesContext()
  const {selectedPost} = useBoardStates()
  const {deletePost} = useDocumentCallbacksContext()
  const navigate = useNavigate()

  const listPath = clubOId ? `/client/club/discuss/${clubOId}` : '/client/commonDoc'
  const editPath = clubOId ? `/client/club/discuss/${clubOId}/post/${postOId}/edit` : `/client/commonDoc/post/${postOId}/edit`

  const canEditPost = commAuth >= AUTH_SILVER
  const canDeletePost =
    Boolean(selectedPost) &&
    ((selectedPost?.authorUserOId === userOId && commAuth >= AUTH_SILVER) || commAuth >= AUTH_GOLD)

  const onClickDeletePost = useCallback(() => {
    if (!postOId || !selectedPost) return
    if (!confirm(`${selectedPost.title} 게시글을 삭제하시겠습니까?`)) return
    deletePost(postOId).then(ok => {
      if (ok) navigate(listPath)
    })
  }, [deletePost, listPath, navigate, postOId, selectedPost])

  return (
    <div className={`PostButton_Part ${className || ''}`} style={style} {...props}>
      {canEditPost && (
        <button type="button" onClick={() => navigate(editPath)}>
          수정
        </button>
      )}
      {canDeletePost && (
        <button type="button" onClick={onClickDeletePost}>
          삭제
        </button>
      )}
      <button type="button" onClick={() => navigate(listPath)}>
        목록
      </button>
    </div>
  )
}

import {useCallback, useEffect, useState} from 'react'
import {useNavigate, useParams} from 'react-router-dom'

import {useAuthStatesContext, useDocumentCallbacksContext} from '@context'
import {AUTH_GOLD, AUTH_SILVER} from '@secret'
import {useBoardStates} from '@store'
import {displayUserName, formatCommentDate, formatPostDate, renderPostMarkdown} from '@util'

import type {FC, FormEvent} from 'react'

import './Board.scss'

export const BoardDetailPage: FC = () => {
  const {clubOId, postOId} = useParams()
  const {commAuth, userOId} = useAuthStatesContext()
  const {selectedPost, commentArr} = useBoardStates()
  const {loadPost, deletePost, createComment, modifyComment, deleteComment} = useDocumentCallbacksContext()
  const navigate = useNavigate()

  const [commentContents, setCommentContents] = useState('')
  const [editingCommentOId, setEditingCommentOId] = useState('')
  const [editingContents, setEditingContents] = useState('')

  const listPath = clubOId ? `/client/club/discuss/${clubOId}` : '/client/commonDoc'
  const editPath = clubOId ? `/client/club/discuss/${clubOId}/post/${postOId}/edit` : `/client/commonDoc/post/${postOId}/edit`

  useEffect(() => {
    if (!postOId) return
    loadPost(postOId)
  }, [loadPost, postOId])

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

  const onSubmitComment = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      if (!postOId) return
      if (commentContents.length > 200) {
        alert('댓글은 200자까지 가능해요')
        return
      }
      createComment(postOId, commentContents).then(comment => {
        if (!comment) return
        setCommentContents('')
        loadPost(postOId)
      })
    },
    [commentContents, createComment, loadPost, postOId]
  )

  if (!selectedPost) {
    return <div className="Board_DetailPage ClientPages">게시글을 불러오는 중입니다.</div>
  }

  return (
    <div className="Board_DetailPage ClientPages">
      <div className="_container_detail">
        <div className="_header_detail">
          <p className="_title_post">{selectedPost.title}</p>
          <p className="_meta_post">
            {formatPostDate(selectedPost.updatedAt)} {displayUserName(selectedPost.authorUserName, selectedPost.authorUserId)}
          </p>
        </div>

        {selectedPost.contents.trim() ? (
          <div className="_contents_post" dangerouslySetInnerHTML={{__html: renderPostMarkdown(selectedPost.contents)}} />
        ) : (
          <p className="_empty_post">{'<비었음>'}</p>
        )}

        <div className="_row_buttons">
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

        <div className="_list_comment">
          {commentArr.map(comment => {
            const isMine = comment.authorUserOId === userOId
            const canDeleteComment = isMine || commAuth >= AUTH_GOLD
            return (
              <div key={comment.commentOId} className="_block_comment">
                <p className="_meta_comment">
                  {displayUserName(comment.authorUserName, comment.authorUserId)} {formatCommentDate(comment.createdAt)}
                  {comment.isEdited ? ' (수정됨)' : ''}
                </p>
                {editingCommentOId === comment.commentOId ? (
                  <div className="_edit_comment">
                    <textarea
                      maxLength={200}
                      onChange={e => setEditingContents(e.currentTarget.value)}
                      value={editingContents}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        modifyComment(comment.commentOId, editingContents).then(next => {
                          if (!next || !postOId) return
                          setEditingCommentOId('')
                          loadPost(postOId)
                        })
                      }}
                    >
                      저장
                    </button>
                  </div>
                ) : (
                  <p className="_contents_comment">{comment.contents}</p>
                )}
                <div className="_row_buttons">
                  {isMine && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCommentOId(comment.commentOId)
                        setEditingContents(comment.contents)
                      }}
                    >
                      수정
                    </button>
                  )}
                  {canDeleteComment && (
                    <button
                      type="button"
                      onClick={() => {
                        if (!confirm('댓글을 삭제하시겠습니까?')) return
                        deleteComment(comment.commentOId).then(ok => {
                          if (ok && postOId) loadPost(postOId)
                        })
                      }}
                    >
                      삭제
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <form className="_form_comment" onSubmit={onSubmitComment}>
          <textarea
            maxLength={200}
            onChange={e => setCommentContents(e.currentTarget.value)}
            placeholder="댓글"
            value={commentContents}
          />
          <button type="submit">댓글 작성</button>
        </form>
      </div>
    </div>
  )
}

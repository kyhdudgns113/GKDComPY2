import {useCallback, useEffect, useState} from 'react'
import {useNavigate, useParams} from 'react-router-dom'

import {useAuthStatesContext, useDocumentCallbacksContext} from '@context'
import {AUTH_SILVER} from '@secret'
import {useBoardStates} from '@store'

import type {FC, FormEvent} from 'react'
import type {DivCommonProps} from '@prop'

import './BoardEditPage.scss'

type BoardEditPageProps = DivCommonProps & {}

export const BoardEditPage: FC<BoardEditPageProps> = ({className, style, ...props}) => {
  const {clubOId, postOId} = useParams()
  const {commAuth} = useAuthStatesContext()
  const {selectedPost} = useBoardStates()
  const {loadPost, modifyPost} = useDocumentCallbacksContext()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [contents, setContents] = useState('')

  const readPath = clubOId ? `/client/club/discuss/${clubOId}/post/${postOId}` : `/client/commonDoc/post/${postOId}`

  useEffect(() => {
    if (commAuth < AUTH_SILVER) {
      alert('권한이 없습니다.')
      navigate(readPath)
    }
  }, [commAuth, navigate, readPath])

  useEffect(() => {
    if (!postOId) return
    loadPost(postOId)
  }, [loadPost, postOId])

  useEffect(() => {
    if (!selectedPost) return
    setTitle(selectedPost.title)
    setContents(selectedPost.contents)
  }, [selectedPost])

  const onSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      if (!postOId) return
      if (commAuth < AUTH_SILVER) {
        alert('권한이 없습니다.')
        return
      }
      if (!title.trim()) {
        alert('제목이 비었어요')
        return
      }
      if (title.trim().length > 32) {
        alert('제목은 32자까지 가능해요')
        return
      }

      modifyPost(postOId, title, contents).then(post => {
        if (!post) return
        if (clubOId) {
          navigate(`/client/club/discuss/${clubOId}/post/${post.postOId}`)
        } // ::
        else {
          navigate(`/client/commonDoc/post/${post.postOId}`)
        }
      })
    },
    [clubOId, commAuth, contents, modifyPost, navigate, postOId, title]
  )

  return (
    <div className={`Board_EditPage ClientPages ${className || ''}`} style={style} {...props}>
      <form className="_form_board" onSubmit={onSubmit}>
        <p className="_title_board">글 수정</p>
        <input
          className="_input_title"
          maxLength={32}
          onChange={e => setTitle(e.currentTarget.value)}
          placeholder="제목"
          value={title}
        />
        <textarea
          className="_textarea_contents"
          onChange={e => setContents(e.currentTarget.value)}
          placeholder="본문"
          value={contents}
        />
        <div className="_row_buttons">
          <button type="submit">수정</button>
          <button type="button" onClick={() => navigate(readPath)}>
            취소
          </button>
        </div>
      </form>
    </div>
  )
}

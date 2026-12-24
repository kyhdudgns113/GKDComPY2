import {useCallback, useState} from 'react'
import {useNavigate, useParams} from 'react-router-dom'

import {useAuthStatesContext, useDocumentCallbacksContext} from '@context'
import {AUTH_SILVER} from '@secret'
import {useCommunityStates} from '@store'

import type {FC, FormEvent} from 'react'
import type {DivCommonProps} from '@prop'

import './BoardWritePage.scss'

type BoardWritePageProps = DivCommonProps & {}

export const BoardWritePage: FC<BoardWritePageProps> = ({className, style, ...props}) => {
  const {clubOId} = useParams()
  const {commAuth} = useAuthStatesContext()
  const {community} = useCommunityStates()
  const {createCommPost, createClubPost} = useDocumentCallbacksContext()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [contents, setContents] = useState('')

  const isClubBoard = Boolean(clubOId)
  const listPath = isClubBoard ? `/client/club/discuss/${clubOId}` : '/client/commonDoc'

  const onSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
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

      const request = isClubBoard
        ? createClubPost(clubOId as string, title, contents)
        : createCommPost(community.commOId, title, contents)

      request.then(post => {
        if (!post) return
        if (isClubBoard) {
          navigate(`/client/club/discuss/${clubOId}/post/${post.postOId}`)
        } // ::
        else {
          navigate(`/client/commonDoc/post/${post.postOId}`)
        }
      })
    },
    [clubOId, commAuth, community.commOId, contents, createClubPost, createCommPost, isClubBoard, navigate, title]
  )

  return (
    <div className={`Board_WritePage ClientPages ${className || ''}`} style={style} {...props}>
      <form className="_form_board" onSubmit={onSubmit}>
        <p className="_title_board">글쓰기</p>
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
          <button type="submit">작성</button>
          <button type="button" onClick={() => navigate(listPath)}>
            취소
          </button>
        </div>
      </form>
    </div>
  )
}

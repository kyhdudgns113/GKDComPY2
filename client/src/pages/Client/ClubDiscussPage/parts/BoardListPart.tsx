import {useCallback} from 'react'
import {useNavigate, useParams} from 'react-router-dom'

import {useAuthStatesContext} from '@context'
import {AUTH_SILVER} from '@secret'

import {BoardPostObject} from '../objects'

import type {FC, MouseEvent} from 'react'
import type {DivCommonProps} from '@prop'
import type {PostType} from '@shareType'

import '../_style/BoardListPart.scss'

type BoardListPartProps = DivCommonProps & {
  title: string
  postArr: PostType[]
}

export const BoardListPart: FC<BoardListPartProps> = ({title, postArr, className, style, ...props}) => {
  const {clubOId} = useParams()
  const {commAuth} = useAuthStatesContext()
  const navigate = useNavigate()

  const onClickWrite = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation()
      if (commAuth < AUTH_SILVER) {
        alert('권한이 없습니다.')
        return
      }
      if (clubOId) {
        navigate(`/client/club/discuss/${clubOId}/write`)
      } // ::
      else {
        navigate('/client/commonDoc/write')
      }
    },
    [clubOId, commAuth, navigate]
  )

  return (
    <div className={`Board_ListPart ${className || ''}`} style={style} {...props}>
      <div className="_header_board">
        <p className="_title_board">{title}</p>
        <button className="_button_write" onClick={onClickWrite}>
          글쓰기
        </button>
      </div>

      <div className="_list_board">
        {postArr.map(post => (
          <BoardPostObject key={post.postOId} post={post} />
        ))}
      </div>
    </div>
  )
}

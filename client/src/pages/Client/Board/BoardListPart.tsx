import {useCallback} from 'react'
import {useNavigate} from 'react-router-dom'

import {useAuthStatesContext} from '@context'
import {AUTH_SILVER} from '@secret'
import {displayUserName, formatPostDate, renderListPreviewMarkdown} from '@util'

import type {FC, MouseEvent} from 'react'
import type {PostType} from '@shareType'

import './Board.scss'

type BoardListPartProps = {
  title: string
  postArr: PostType[]
  writePath: string
  readPath: (postOId: string) => string
}

export const BoardListPart: FC<BoardListPartProps> = ({title, postArr, writePath, readPath}) => {
  const {commAuth} = useAuthStatesContext()
  const navigate = useNavigate()

  const onClickWrite = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation()
      if (commAuth < AUTH_SILVER) {
        alert('권한이 없습니다.')
        return
      }
      navigate(writePath)
    },
    [commAuth, navigate, writePath]
  )

  return (
    <div className="Board_ListPart">
      <div className="_header_board">
        <p className="_title_board">{title}</p>
        <button className="_button_write" onClick={onClickWrite}>
          글쓰기
        </button>
      </div>

      <div className="_list_board">
        {postArr.map(post => (
          <div key={post.postOId} className="_block_post" onClick={() => navigate(readPath(post.postOId))}>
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
        ))}
      </div>
    </div>
  )
}

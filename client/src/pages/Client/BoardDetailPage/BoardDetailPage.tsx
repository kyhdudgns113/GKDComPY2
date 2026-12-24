import {useEffect} from 'react'
import {useParams} from 'react-router-dom'

import {useDocumentCallbacksContext} from '@context'
import {useBoardStates} from '@store'

import {CommentArrPart, CommentWritePart, PostButtonPart, PostContentsPart, PostHeaderPart} from './parts'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'

import './_style/BoardDetailPage.scss'

type BoardDetailPageProps = DivCommonProps & {}

export const BoardDetailPage: FC<BoardDetailPageProps> = ({className, style, ...props}) => {
  const {postOId} = useParams()
  const {selectedPost} = useBoardStates()
  const {loadPost} = useDocumentCallbacksContext()

  useEffect(() => {
    if (!postOId) return
    loadPost(postOId)
  }, [loadPost, postOId])

  if (!selectedPost) {
    return (
      <div className={`Board_DetailPage ClientPages ${className || ''}`} style={style} {...props}>
        게시글을 불러오는 중입니다.
      </div>
    )
  }

  return (
    <div className={`Board_DetailPage ClientPages ${className || ''}`} style={style} {...props}>
      <div className="_container_detail">
        {/* 1. 제목 및 날짜 등 */}
        <PostHeaderPart />

        {/* 2. 본문 */}
        <PostContentsPart />

        {/* 3. 수정 삭제 뒤로가기 버튼 */}
        <PostButtonPart />

        {/* 4. 댓글 목록 */}
        <CommentArrPart />

        {/* 5. 댓글 작성 */}
        <CommentWritePart />
      </div>
    </div>
  )
}

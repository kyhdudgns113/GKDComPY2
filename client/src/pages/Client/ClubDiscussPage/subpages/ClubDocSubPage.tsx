import {useEffect} from 'react'

import {useDocumentCallbacksContext} from '@context'
import {useBoardActions, useBoardStates, useAppDispatch} from '@store'

import {BoardListPart} from '../../Board'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'
import type {ClubType} from '@shareType'

import '../_style/ClubDocSubPage.scss'

type ClubDocSubPageProps = DivCommonProps & {club: ClubType}

export const ClubDocSubPage: FC<ClubDocSubPageProps> = ({club, className, style, ...props}) => {
  const {postArr} = useBoardStates()
  const {resetBoard} = useBoardActions()
  const {loadClubPostArr} = useDocumentCallbacksContext()
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (!club.clubOId) return
    loadClubPostArr(club.clubOId)
    return () => {
      dispatch(resetBoard())
    }
  }, [club.clubOId, dispatch, loadClubPostArr, resetBoard])

  return (
    <div className={`ClubDoc_SubPage ${className || ''}`} style={style} {...props}>
      <BoardListPart
        title={`${club.clubName} 게시판`}
        postArr={postArr}
        writePath={`/client/club/discuss/${club.clubOId}/write`}
        readPath={postOId => `/client/club/discuss/${club.clubOId}/post/${postOId}`}
      />
    </div>
  )
}

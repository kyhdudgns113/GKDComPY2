import {useEffect} from 'react'

import {useDocumentCallbacksContext} from '@context'
import {useBoardStates, useCommunityStates} from '@store'

import {BoardListPart} from '../Board'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'

import './ClientCommDocPage.scss'

type ClientCommDocPageProps = DivCommonProps & {}

export const ClientCommDocPage: FC<ClientCommDocPageProps> = ({className, style, ...props}) => {
  const {community} = useCommunityStates()
  const {postArr} = useBoardStates()
  const {loadCommPostArr} = useDocumentCallbacksContext()

  useEffect(() => {
    if (!community.commOId) return
    loadCommPostArr(community.commOId)
  }, [community.commOId, loadCommPostArr])

  return (
    <div className={`ClientCommDoc_Page ClientPages ${className || ''}`} style={style} {...props}>
      <div className="_container_page">
        <BoardListPart
          title={`${community.commName} 게시판`}
          postArr={postArr}
          writePath="/client/commonDoc/write"
          readPath={postOId => `/client/commonDoc/post/${postOId}`}
        />
      </div>
    </div>
  )
}

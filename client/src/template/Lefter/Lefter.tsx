import {useCommunityStates, useTemplateStates} from '@store'
import {LefterToggleButton} from './buttons'
import {MainPageRow, EntireMemberRow, ClubRow, SubMemberRow, BanMemberRow, CommDocRow, DummyBoardRow} from './rows'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'

import './Lefter.scss'
import './rows/_style/LefterRowCommonStyle.scss'

type LefterProps = DivCommonProps & {}

export const Lefter: FC<LefterProps> = ({className, style, ...props}) => {
  const {clubArr, community} = useCommunityStates()
  const {isLefterOpen} = useTemplateStates()

  return (
    <div className={`Lefter ${className || ''}`} style={style} {...props}>
      {/* 1. 컨테이너 */}
      <div className={`_container_lefter ${isLefterOpen ? '_open' : '_close'}`}>
        <MainPageRow />
        <EntireMemberRow />
        <CommDocRow />
        {clubArr.map((club, clubIdx) => (
          <ClubRow key={clubIdx} club={club} />
        ))}
        <SubMemberRow />
        <DummyBoardRow clubOId={community.subClubOId} title="후보군 게시판" />
        <BanMemberRow />
        <DummyBoardRow clubOId={community.banClubOId} title="탈퇴 게시판" />
      </div>

      {/* 2. 토글 버튼 */}
      <LefterToggleButton className={isLefterOpen ? '_open' : '_close'} />
    </div>
  )
}

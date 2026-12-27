import {useCallback} from 'react'
import {useCommunityCallbacksContext} from '@context'
import {useAppSelector} from '@store'
import {selectSelectedCommunity} from '@store'

import type {FC, MouseEvent} from 'react'
import type {DivCommonProps} from '@prop'
import type {CommSettingType, Setter} from '@type'

type InfoButtonRowObjectProps = DivCommonProps & {
  setter: Setter<CommSettingType>
  val: CommSettingType
}

export const InfoButtonRowObject: FC<InfoButtonRowObjectProps> = ({setter, val, className, style, ...props}) => {
  const {modifyCommunity} = useCommunityCallbacksContext()

  const selectedCommunity = useAppSelector(selectSelectedCommunity)

  const onClickSave = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation()

      const {commOId} = selectedCommunity
      const {commName, maxUsers, maxClubs} = val
      if (!commOId) return

      modifyCommunity(commOId, commName, maxUsers, maxClubs).then(ok => {
        if (ok) alert('공동체 설정 저장 성공')
      })
    },
    [modifyCommunity, selectedCommunity, val]
  )

  const onClickCancel = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation()
      setter({
        commName: selectedCommunity.commName,
        maxUsers: selectedCommunity.maxUsers,
        maxClubs: selectedCommunity.maxClubs
      })
    },
    [selectedCommunity, setter]
  )

  return (
    <div className={`InfoButtonRow_Object ${className || ''}`} style={style} {...props}>
      <button className="_button_save" onClick={onClickSave} type="button">
        저장
      </button>
      <button className="_button_cancel" onClick={onClickCancel} type="button">
        취소
      </button>
    </div>
  )
}

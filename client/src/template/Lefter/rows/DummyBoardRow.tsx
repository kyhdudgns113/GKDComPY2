import {useCallback, useEffect, useState} from 'react'
import {useLocation, useNavigate} from 'react-router-dom'

import {Icon} from '@component'

import type {FC, MouseEvent} from 'react'
import type {DivCommonProps} from '@prop'

type DummyBoardRowProps = DivCommonProps & {
  clubOId: string
  title: string
}

export const DummyBoardRow: FC<DummyBoardRowProps> = ({clubOId, title, className, style, ...props}) => {
  const [isSelected, setIsSelected] = useState<boolean>(false)
  const location = useLocation()
  const navigate = useNavigate()

  const onClickRow = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      e.stopPropagation()
      if (!clubOId) return
      navigate(`/client/club/discuss/${clubOId}`)
    },
    [clubOId, navigate]
  )

  useEffect(() => {
    if (clubOId && location.pathname.includes(`/client/club/discuss/${clubOId}`)) {
      setIsSelected(true)
    } // ::
    else {
      setIsSelected(false)
    }
  }, [clubOId, location])

  return (
    <div className={`DummyBoard_Row _row ${className || ''}`} onClick={onClickRow} style={style} {...props}>
      <Icon className={`_selected_padding ${isSelected ? '_selected' : '_unselected'}`} iconName="arrow_right_alt" />
      <p className="_title_row">{title}</p>
    </div>
  )
}

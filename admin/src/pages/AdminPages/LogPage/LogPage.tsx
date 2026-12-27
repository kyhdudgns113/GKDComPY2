import {useEffect} from 'react'

import {useLogCallbacksContext} from '@context'

import {LogTablePart} from './parts'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'

import './_styles/LogPage.scss'

type LogPageProps = DivCommonProps & {}

export const LogPage: FC<LogPageProps> = ({className, style, ...props}) => {
  const {loadLogsArr} = useLogCallbacksContext()

  // logsArr 불러오기
  useEffect(() => {
    loadLogsArr()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`Log_Page _page ${className || ''}`} style={style} {...props}>
      <p className="_title_page">로그</p>

      <div className="_page_container">
        <LogTablePart />
      </div>
    </div>
  )
}

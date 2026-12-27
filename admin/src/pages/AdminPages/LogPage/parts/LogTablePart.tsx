import {useAppSelector} from '@store'
import {selectLogsArr} from '@store'

import {ShowKeyValueGroup} from '../groups'

import type {FC} from 'react'
import type {DivCommonProps} from '@prop'
import type {LogType} from '@shareType'

import '../_styles/LogTablePart.scss'

type LogTablePartProps = DivCommonProps & {}

const getSeoulDateTime = (log: LogType) => {
  return new Date(log.date).toLocaleString('sv-SE', {timeZone: 'Asia/Seoul'})
}

const getLogDate = (log: LogType) => {
  return getSeoulDateTime(log).split(' ')[0].slice(2).replace(/-/g, '')
}

const getLogTime = (log: LogType) => {
  return getSeoulDateTime(log).split(' ')[1]
}

const getLogMsg = (log: LogType) => {
  return log.gkdLog || log.gkdErrMsg || log.where
}

const getGkdOrErrObj = (log: LogType) => {
  if (log.gkd && Object.keys(log.gkd).length > 0) return log.gkd
  if (log.errObj && Object.keys(log.errObj).length > 0) return log.errObj
  return {}
}

export const LogTablePart: FC<LogTablePartProps> = ({className, style, ...props}) => {
  const logsArr = useAppSelector(selectLogsArr)

  return (
    <div className={`LogTable_Part ${className || ''}`} style={style} {...props}>
      <table>
        <thead>
          <tr>
            <td className="_date">날짜</td>
            <td className="_time">시간</td>
            <td className="_user">유저</td>
            <td className="_where">위치</td>
            <td className="_msg">내용</td>
            <td className="_state">상태</td>
            <td className="_gkd">GKD</td>
          </tr>
        </thead>
        <tbody>
          {logsArr.length === 0 && (
            <tr>
              <td className="_empty" colSpan={7}>
                로그가 없습니다
              </td>
            </tr>
          )}
          {logsArr.map(log => {
            return (
              <tr key={log.logOId}>
                <td className="_date">{getLogDate(log)}</td>
                <td className="_time">{getLogTime(log)}</td>
                <td className="_user">{log.userId}</td>
                <td className="_where">{log.where}</td>
                <td className="_msg">{getLogMsg(log)}</td>
                <td className="_state">
                  ?
                  <ShowKeyValueGroup dataObj={log.gkdStatus || {}} />
                </td>
                <td className="_gkd">
                  G
                  <ShowKeyValueGroup dataObj={getGkdOrErrObj(log)} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

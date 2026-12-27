import type {FC} from 'react'
import type {DivCommonProps} from '@prop'

type ShowKeyValueGroupProps = DivCommonProps & {
  dataObj: {[key: string]: any}
}

export const ShowKeyValueGroup: FC<ShowKeyValueGroupProps> = ({dataObj, className, style, ...props}) => {
  const keys = dataObj ? Object.keys(dataObj) : []

  return (
    <div className={`ShowKeyValue_Group ${className || ''}`} style={style} {...props}>
      {keys.length === 0 && <p className="_empty">내용 없음</p>}
      {keys.map(key => (
        <p key={`p${key}`}>{`${key}: ${String(dataObj[key])}`}</p>
      ))}
    </div>
  )
}

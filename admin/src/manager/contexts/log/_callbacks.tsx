import {createContext, useCallback, useContext} from 'react'
import {useDispatch} from 'react-redux'
import {setLogsArr} from '@store'

import type {FC, PropsWithChildren} from 'react'

import * as F from '@fetch'
import * as U from '@util'

// prettier-ignore
type ContextType = {
  loadLogsArr: () => Promise<boolean>
}
// prettier-ignore
export const LogCallbacksContext = createContext<ContextType>({
  loadLogsArr: () => Promise.resolve(false),
})

export const useLogCallbacksContext = () => useContext(LogCallbacksContext)

export const LogCallbacksProvider: FC<PropsWithChildren> = ({children}) => {
  const dispatch = useDispatch()

  // GET AREA:

  const loadLogsArr = useCallback(async () => {
    const url = '/admin/log/loadLogsArr'

    return F.getWithJwt(url) // ::
      .then(res => res.json())
      .then(res => {
        const {ok, body, statusCode, gkdErrMsg, message} = res

        if (ok) {
          const {logsArr} = body
          dispatch(setLogsArr(logsArr))
          return true
        } // ::
        else {
          U.alertErrMsg(url, statusCode, gkdErrMsg, message)
          return false
        }
      })
      .catch(errObj => {
        U.alertErrors(url, errObj)
        return false
      })
  }, [dispatch])

  // prettier-ignore
  const value: ContextType = {
    loadLogsArr,
  }
  return <LogCallbacksContext.Provider value={value}>{children}</LogCallbacksContext.Provider>
}

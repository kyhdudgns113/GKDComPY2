import {createSlice} from '@reduxjs/toolkit'

import type {PayloadAction} from '@reduxjs/toolkit'
import type {AdminStates} from '@store'

import * as ST from '@shareType'

/**
 * LogState
 * - logsArr: ST.LogType[]
 *     + 초기값: []
 *     + 전체 로그의 배열
 *     + LogPage 로딩되면 서버에서 불러온다. (loadLogsArr)
 */
interface LogState {
  logsArr: ST.LogType[]
}

const initialState: LogState = {
  logsArr: []
}

export const logSlice = createSlice({
  name: 'log',
  initialState,
  reducers: {
    setLogsArr: (state, action: PayloadAction<ST.LogType[]>) => {
      state.logsArr = action.payload
    }
  }
})

export const {setLogsArr} = logSlice.actions

export const selectLogsArr = (state: AdminStates) => state.Log.logsArr

export const LogReducer = logSlice.reducer

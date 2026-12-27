import {Injectable} from '@nestjs/common'
import {DBHubService} from '@modules/database/dbHub'

import * as T from '@type'

@Injectable()
export class LoggerPortService {
  constructor(private readonly dbHubService: DBHubService) {}

  /**
   * try-catch 문에 넣되, catch 처리는 외부에서 별도로 안해도 된다.
   */
  async createLog(where: string, userOId: string, gkdLog: string, gkdStatus: Object, logInId?: string) {
    // 로그인을 할 때는 userOId 가 당연히 없다.
    where = where + ':createLog'
    try {
      let userId = 'NULL ID'

      if (userOId) {
        const {user} = await this.dbHubService.readUserByUserOId(where, userOId)
        if (!user) {
          const nextGkdStatus = {userOId}
          const gkdErrMsg = `로그 쓰는데 ${userOId} 유저가 없어요`
          await this.dbHubService.createGKDErr(where, userOId, 'ERROR_ID', {
            gkd: {userOId: gkdErrMsg},
            gkdErrCode: 'LOGGERPORT_CREATE_LOG_NO_USER',
            gkdErrMsg,
            gkdStatus: nextGkdStatus,
            statusCode: 500,
            where
          })
          throw {
            gkd: {userOId: `로그 쓰는데 이런 유저가 없어요`},
            gkdErrCode: 'LOGGERPORT_CREATE_LOG_NO_USER',
            gkdErrMsg,
            gkdStatus: nextGkdStatus,
            statusCode: 500,
            where
          } as T.ErrorObjType
        }

        userId = user.userId
      } // ::
      else if (logInId) {
        userId = logInId
      }

      await this.dbHubService.createLog(where, userOId, userId, gkdLog, gkdStatus)
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }

  /**
   * try-catch 문에 넣되, catch 처리는 외부에서 별도로 안해도 된다.
   */
  async createGKDErr(where: string, userOId: string, errObj: any, logInId?: string) {
    // 로그인을 할 때는 userOId 가 당연히 없다.
    where = where + ':createGKDErr'
    try {
      let userId = 'NULL ID'

      if (userOId) {
        const {user} = await this.dbHubService.readUserByUserOId(where, userOId)
        if (!user) {
          const nextGkdStatus = {userOId}
          const gkdErrMsg = `gkdErr 쓰는데 ${userOId} 유저가 없어요`
          await this.dbHubService.createGKDErr(where, userOId, 'ERROR_ID', {
            gkd: {userOId: gkdErrMsg},
            gkdErrCode: 'LOGGERPORT_CREATE_GKD_ERR_NO_USER',
            gkdErrMsg,
            gkdStatus: nextGkdStatus,
            statusCode: 500,
            where
          })
          throw {
            gkd: {userOId: `gkdErr 쓰는데 이런 유저가 없어요`},
            gkdErrCode: 'LOGGERPORT_CREATE_GKD_ERR_NO_USER',
            gkdErrMsg,
            gkdStatus: nextGkdStatus,
            statusCode: 500,
            where
          } as T.ErrorObjType
        }
        userId = user.userId
      } // ::
      else if (logInId) {
        userId = logInId
      }

      await this.dbHubService.createGKDErr(where, userOId, userId, errObj)
      // ::
    } catch (saveErrObj) {
      // ::
      throw saveErrObj
    }
  }

  /**
   * try-catch 문에 넣되, catch 처리는 외부에서 별도로 안해도 된다.
   */
  async createGKDErrObj(where: string, userOId: string, gkdErrObj: Object, logInId?: string) {
    // 로그인을 할 때는 userOId 가 당연히 없다.
    where = where + ':createGKDErrObj'
    try {
      let userId = 'NULL ID'

      if (userOId) {
        const {user} = await this.dbHubService.readUserByUserOId(where, userOId)
        if (!user) {
          const nextGkdStatus = {userOId}
          const gkdErrMsg = `errObj 쓰는데 ${userOId} 유저가 없어요`
          await this.dbHubService.createGKDErr(where, userOId, 'ERROR_ID', {
            gkd: {userOId: gkdErrMsg},
            gkdErrCode: 'LOGGERPORT_CREATE_GKD_ERR_OBJ_NO_USER',
            gkdErrMsg,
            gkdStatus: nextGkdStatus,
            statusCode: 500,
            where
          })
          throw {
            gkd: {userOId: `errObj 쓰는데 이런 유저가 없어요`},
            gkdErrCode: 'LOGGERPORT_CREATE_GKD_ERR_OBJ_NO_USER',
            gkdErrMsg,
            gkdStatus: nextGkdStatus,
            statusCode: 500,
            where
          } as T.ErrorObjType
        }
        userId = user.userId
      } // ::
      else if (logInId) {
        userId = logInId
      }

      await this.dbHubService.createGKDErrObj(where, userOId, userId, gkdErrObj)
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }
}

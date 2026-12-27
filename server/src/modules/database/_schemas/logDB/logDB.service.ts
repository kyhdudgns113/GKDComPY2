import {Injectable} from '@nestjs/common'
import {InjectModel} from '@nestjs/mongoose'
import {Model} from 'mongoose'
import {getTodayValue} from '@util'
import {Log} from './logDB.entity'

import * as ST from '@shareType'

@Injectable()
export class LogDBService {
  constructor(@InjectModel(Log.name) private readonly logModel: Model<Log>) {}

  private getSeoulDate() {
    return new Date(new Date().toLocaleString('en-US', {timeZone: 'Asia/Seoul'}))
  }

  private toPlainErrObj(errObj: any) {
    if (!errObj || typeof errObj !== 'object') {
      return {value: String(errObj)}
    }

    const plain: {[key: string]: any} = {}
    Object.keys(errObj).forEach(key => {
      plain[key] = errObj[key]
    })
    if (errObj.message) plain.message = errObj.message
    if (errObj.stack) plain.stack = errObj.stack
    return plain
  }

  private mapLog(log: Log): ST.LogType {
    return {
      date: log.date,
      dateValue: log.dateValue,
      errObj: log.errObj || {},
      gkd: log.gkd || {},
      gkdErrCode: log.gkdErrCode || '',
      gkdErrMsg: log.gkdErrMsg || '',
      gkdLog: log.gkdLog || '',
      gkdStatus: log.gkdStatus || {},
      logOId: String(log._id),
      statusCode: log.statusCode || 0,
      userId: log.userId,
      userOId: log.userOId,
      where: log.where
    }
  }

  async createLog(where: string, userOId: string, userId: string, gkdLog: string, gkdStatus: Object) {
    try {
      const newLog = new this.logModel({
        date: this.getSeoulDate(),
        dateValue: getTodayValue(),
        where,
        userOId,
        userId,
        gkdLog,
        gkdStatus
      })
      await newLog.save()
      // ::
    } catch (errObj) {
      // ::
      console.log(`${where}: ${userId} 의 로깅실패. 원래 메시지: ${gkdLog}`)
      Object.keys(errObj).forEach(key => {
        console.log(`  [${key}]: ${errObj[key]}`)
      })
      if (errObj.errors) {
        Object.keys(errObj.errors).forEach(key => {
          console.log(`  ${key}:${errObj.errors[key]}`)
        })
      }
      throw errObj
    }
  }

  async createGKDErr(where: string, userOId: string, userId: string, errObj: any) {
    try {
      const newGKDErr = new this.logModel({
        date: this.getSeoulDate(),
        dateValue: getTodayValue(),
        where: errObj.where || where,
        userOId,
        userId,
        gkd: errObj.gkd || {},
        gkdErrCode: errObj.gkdErrCode || '',
        gkdErrMsg: errObj.gkdErrMsg || '',
        gkdStatus: errObj.gkdStatus || {},
        statusCode: errObj.statusCode || 0
      })
      await newGKDErr.save()
      // ::
    } catch (saveErrObj) {
      // ::
      console.log(`${where}: ${userId} 의 gkdErr 로깅실패. 원래 메시지: ${errObj?.gkdErrMsg || ''}`)
      Object.keys(saveErrObj).forEach(key => {
        console.log(`  [${key}]: ${saveErrObj[key]}`)
      })
      throw saveErrObj
    }
  }

  /**
   * gkd 에러가 아니라는 건 예상한 에러가 아니라는 뜻이다.
   * gkdStatus 를 넣어줄 수 없다.
   */
  async createGKDErrObj(where: string, userOId: string, userId: string, gkdErrObj: any) {
    try {
      const newErrObj = new this.logModel({
        date: this.getSeoulDate(),
        dateValue: getTodayValue(),
        where: gkdErrObj?.where || where,
        userOId,
        userId,
        errObj: this.toPlainErrObj(gkdErrObj),
        gkdErrMsg: gkdErrObj?.gkdErrMsg || gkdErrObj?.message || '',
        statusCode: gkdErrObj?.statusCode || 500
      })
      await newErrObj.save()
      // ::
    } catch (saveErrObj) {
      // ::
      console.log(`${where}: ${userId} 의 errObj 로깅 실패`)
      if (gkdErrObj && typeof gkdErrObj === 'object') {
        Object.keys(gkdErrObj).forEach(key => console.log(`  ${key}: ${gkdErrObj[key]}`))
      }
      throw saveErrObj
    }
  }

  async readLogsArr() {
    try {
      const logsArrDB = await this.logModel.find({}).sort({date: -1})
      const logsArr: ST.LogType[] = logsArrDB.map(log => this.mapLog(log))
      return {logsArr}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }
}

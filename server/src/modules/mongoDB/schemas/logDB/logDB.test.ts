import {model} from 'mongoose'
import {Log, LogSchema} from './logDB.entity'
import {LogDBService} from './logDB.service'

export class LogDBServiceTest {
  private logModel = model(Log.name, LogSchema)
  public logDBService = new LogDBService(this.logModel)
}

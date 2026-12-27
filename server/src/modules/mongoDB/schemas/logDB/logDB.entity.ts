import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose'
import {Document} from 'mongoose'
import {getTodayValue} from '@util'

@Schema({minimize: false})
export class Log extends Document {
  /** Object Id is in extended class Document */

  @Prop({
    type: Date,
    default: () => new Date(new Date().toLocaleString('en-US', {timeZone: 'Asia/Seoul'}))
  })
  date: Date = new Date()

  @Prop({type: Number, default: getTodayValue()})
  dateValue: number = getTodayValue()

  @Prop({type: String, default: ''})
  userOId: string = ''

  @Prop({type: String, default: ''})
  userId: string = ''

  /**
   * 에러 종류를 key 로, 그 값 정보를 value 로 둔다.
   * 예: {userName: 'userName 이 비었어요'}
   */
  @Prop({type: Object, default: {}})
  gkd: {[key: string]: string} = {}

  /** 직접 정의한 에러코드. 클라이언트에서 확인하는 용도 */
  @Prop({type: String, default: ''})
  gkdErrCode: string = ''

  /** 에러 메시지. 클라이언트에서 확인하는 용도 */
  @Prop({type: String, default: ''})
  gkdErrMsg: string = ''

  /** 서버에 남길 로그 메시지. 에러가 아닌 동작 기록에 쓴다 */
  @Prop({type: String, default: ''})
  gkdLog: string = ''

  /**
   * 예기치 못한 에러 오브젝트.
   * gkd 에 담지 않은 에러는 여기에 담는다.
   */
  @Prop({type: Object, default: {}})
  errObj: {[key: string]: any} = {}

  /**
   * 에러가 발생했을 때 확인하면 좋은 값들을 key-value 로 모아둔다.
   * 예: {commOId, userId, userName}
   */
  @Prop({type: Object, default: {}})
  gkdStatus: {[key: string]: any} = {}

  @Prop({type: Number, default: 0})
  statusCode: number = 0

  /** 에러가 발생한 지점 */
  @Prop({type: String, required: true})
  where: string = ''
}

export const LogSchema = SchemaFactory.createForClass(Log)

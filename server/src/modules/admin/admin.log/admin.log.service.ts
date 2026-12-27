import {AdminLogPortService} from '@modules/database'
import {Injectable} from '@nestjs/common'
import {JwtPayloadType} from '@type'
import {LoggerService} from '@modules/logger'

import * as U from '@util'

@Injectable()
export class AdminLogService {
  constructor(
    private readonly portService: AdminLogPortService,
    private readonly loggerService: LoggerService
  ) {}

  // GET AREA:

  async loadLogsArr(jwtPayload: JwtPayloadType) {
    try {
      const {logsArr} = await this.portService.loadLogsArr(jwtPayload)
      return {ok: true, body: {logsArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/admin/log/loadLogsArr', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }
}

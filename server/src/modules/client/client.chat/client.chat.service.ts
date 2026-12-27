import {Injectable} from '@nestjs/common'
import {JwtPayloadType} from '@type'
import {ClientChatPortService} from '@modules/database/ports/clientPorts/clientChatPort'
import {LoggerService} from '@modules/logger'

import * as U from '@util'

@Injectable()
export class ClientChatService {
  constructor(
    private readonly loggerService: LoggerService,
    private readonly portService: ClientChatPortService
  ) {}

  // GET AREA:

  async loadClubChatArr(jwtPayload: JwtPayloadType, clubOId: string, lastChatIdx: string) {
    try {
      const {chatArr} = await this.portService.loadClubChatArr(jwtPayload, clubOId, lastChatIdx)
      return {ok: true, body: {chatArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/chat/loadClubChatArr', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }
}

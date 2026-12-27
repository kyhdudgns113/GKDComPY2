import {Controller, Get, Headers, UseGuards} from '@nestjs/common'
import {AdminLogService} from './admin.log.service'

import {CheckAdminGuard} from '@commons/guards'

@Controller('/admin/log')
export class AdminLogController {
  constructor(private readonly adminLogService: AdminLogService) {}

  // GET AREA:

  @Get('/loadLogsArr')
  @UseGuards(CheckAdminGuard)
  async loadLogsArr(@Headers() headers: any) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.adminLogService.loadLogsArr(jwtPayload)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }
}

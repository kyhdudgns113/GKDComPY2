import {Injectable} from '@nestjs/common'
import {JwtPayloadType} from '@type'
import {ClientCommPortService} from '@modules/database'
import {LoggerService} from '@modules/logger'

import * as HTTP from '@httpDataType'
import * as U from '@util'

@Injectable()
export class ClientCommService {
  constructor(
    private readonly loggerService: LoggerService,
    private readonly portService: ClientCommPortService
  ) {}

  // POST AREA:

  async addCommClub(jwtPayload: JwtPayloadType, data: HTTP.AddCommClubDataType) {
    try {
      const {clubArr} = await this.portService.addCommClub(jwtPayload, data)
      return {ok: true, body: {clubArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/community/addCommClub', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async addCommUser(jwtPayload: JwtPayloadType, data: HTTP.AddCommUserDataType) {
    try {
      const {userArr} = await this.portService.addCommUser(jwtPayload, data)
      return {ok: true, body: {userArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/community/addCommUser', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  // PUT AREA:

  async modifyCommClub(jwtPayload: JwtPayloadType, data: HTTP.ModifyCommClubDataType) {
    try {
      const {clubArr} = await this.portService.modifyCommClub(jwtPayload, data)
      return {ok: true, body: {clubArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/community/modifyCommClub', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async modifyCommUser(jwtPayload: JwtPayloadType, data: HTTP.ModifyCommUserDataType) {
    try {
      const {userArr} = await this.portService.modifyCommUser(jwtPayload, data)
      return {ok: true, body: {userArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/community/modifyCommUser', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  // GET AREA:

  async loadUsersCommunity(jwtPayload: JwtPayloadType) {
    try {
      const {banClub, clubArr, community, commMemberArr, subClub, userArr} = await this.portService.loadUsersCommunity(jwtPayload)
      return {ok: true, body: {banClub, clubArr, community, commMemberArr, subClub, userArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/community/loadUsersCommunity', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }
}

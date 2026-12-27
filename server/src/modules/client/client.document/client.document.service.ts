import {Injectable} from '@nestjs/common'
import {JwtPayloadType} from '@type'
import {ClientDocPortService} from '@modules/database'
import {LoggerService} from '@modules/logger'

import * as HTTP from '@httpDataType'
import * as U from '@util'

@Injectable()
export class ClientDocumentService {
  constructor(
    private readonly loggerService: LoggerService,
    private readonly portService: ClientDocPortService
  ) {}

  async createCommPost(jwtPayload: JwtPayloadType, data: HTTP.CreateCommPostDataType) {
    try {
      const {post} = await this.portService.createCommPost(jwtPayload, data)
      return {ok: true, body: {post}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/createCommPost', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async createClubPost(jwtPayload: JwtPayloadType, data: HTTP.CreateClubPostDataType) {
    try {
      const {post} = await this.portService.createClubPost(jwtPayload, data)
      return {ok: true, body: {post}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/createClubPost', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async modifyPost(jwtPayload: JwtPayloadType, data: HTTP.ModifyPostDataType) {
    try {
      const {post} = await this.portService.modifyPost(jwtPayload, data)
      return {ok: true, body: {post}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/modifyPost', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async deletePost(jwtPayload: JwtPayloadType, postOId: string) {
    try {
      await this.portService.deletePost(jwtPayload, postOId)
      return {ok: true, body: {}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/deletePost', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async loadCommPostArr(jwtPayload: JwtPayloadType, commOId: string) {
    try {
      const {postArr} = await this.portService.loadCommPostArr(jwtPayload, commOId)
      return {ok: true, body: {postArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/loadCommPostArr', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async loadClubPostArr(jwtPayload: JwtPayloadType, clubOId: string) {
    try {
      const {postArr} = await this.portService.loadClubPostArr(jwtPayload, clubOId)
      return {ok: true, body: {postArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/loadClubPostArr', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async loadPost(jwtPayload: JwtPayloadType, postOId: string) {
    try {
      const {post, commentArr} = await this.portService.loadPost(jwtPayload, postOId)
      return {ok: true, body: {post, commentArr}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/loadPost', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async createComment(jwtPayload: JwtPayloadType, data: HTTP.CreateCommentDataType) {
    try {
      const {comment} = await this.portService.createComment(jwtPayload, data)
      return {ok: true, body: {comment}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/createComment', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async modifyComment(jwtPayload: JwtPayloadType, data: HTTP.ModifyCommentDataType) {
    try {
      const {comment} = await this.portService.modifyComment(jwtPayload, data)
      return {ok: true, body: {comment}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/modifyComment', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }

  async deleteComment(jwtPayload: JwtPayloadType, commentOId: string) {
    try {
      await this.portService.deleteComment(jwtPayload, commentOId)
      return {ok: true, body: {}, gkdErrMsg: '', statusCode: 200}
      // ::
    } catch (errObj: any) {
      // ::
      await this.loggerService.createErrLog(errObj?.where || '/client/board/deleteComment', jwtPayload.userOId, errObj)
      return U.getFailResponse(errObj)
    }
  }
}

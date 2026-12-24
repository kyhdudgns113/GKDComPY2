import {Body, Controller, Delete, Get, Headers, Param, Post, Put, UseGuards} from '@nestjs/common'
import {CheckJwtValidationGuard} from '@guard'
import {ClientDocumentService} from './client.document.service'

import * as HTTP from '@httpDataType'

@Controller('/client/board')
export class ClientDocumentController {
  constructor(private readonly clientDocumentService: ClientDocumentService) {}

  @Post('/createCommPost')
  @UseGuards(CheckJwtValidationGuard)
  async createCommPost(@Headers() headers: any, @Body() data: HTTP.CreateCommPostDataType) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.createCommPost(jwtPayload, data)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }

  @Post('/createClubPost')
  @UseGuards(CheckJwtValidationGuard)
  async createClubPost(@Headers() headers: any, @Body() data: HTTP.CreateClubPostDataType) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.createClubPost(jwtPayload, data)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }

  @Post('/createComment')
  @UseGuards(CheckJwtValidationGuard)
  async createComment(@Headers() headers: any, @Body() data: HTTP.CreateCommentDataType) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.createComment(jwtPayload, data)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }

  @Put('/modifyPost')
  @UseGuards(CheckJwtValidationGuard)
  async modifyPost(@Headers() headers: any, @Body() data: HTTP.ModifyPostDataType) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.modifyPost(jwtPayload, data)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }

  @Put('/modifyComment')
  @UseGuards(CheckJwtValidationGuard)
  async modifyComment(@Headers() headers: any, @Body() data: HTTP.ModifyCommentDataType) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.modifyComment(jwtPayload, data)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }

  @Get('/loadCommPostArr/:commOId')
  @UseGuards(CheckJwtValidationGuard)
  async loadCommPostArr(@Headers() headers: any, @Param('commOId') commOId: string) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.loadCommPostArr(jwtPayload, commOId)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }

  @Get('/loadClubPostArr/:clubOId')
  @UseGuards(CheckJwtValidationGuard)
  async loadClubPostArr(@Headers() headers: any, @Param('clubOId') clubOId: string) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.loadClubPostArr(jwtPayload, clubOId)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }

  @Get('/loadPost/:postOId')
  @UseGuards(CheckJwtValidationGuard)
  async loadPost(@Headers() headers: any, @Param('postOId') postOId: string) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.loadPost(jwtPayload, postOId)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }

  @Delete('/deletePost/:postOId')
  @UseGuards(CheckJwtValidationGuard)
  async deletePost(@Headers() headers: any, @Param('postOId') postOId: string) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.deletePost(jwtPayload, postOId)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }

  @Delete('/deleteComment/:commentOId')
  @UseGuards(CheckJwtValidationGuard)
  async deleteComment(@Headers() headers: any, @Param('commentOId') commentOId: string) {
    const {jwtFromServer, jwtPayload} = headers
    const {ok, body, gkdErrMsg, statusCode} = await this.clientDocumentService.deleteComment(jwtPayload, commentOId)
    return {ok, body, gkdErrMsg, statusCode, jwtFromServer}
  }
}

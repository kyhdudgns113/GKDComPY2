import {Injectable} from '@nestjs/common'
import {DBHubService} from '@modules/database/dbHub'

import * as DTO from '@dto'
import * as HTTP from '@httpDataType'
import * as T from '@type'
import {AUTH_ADMIN, AUTH_GOLD, AUTH_SILVER} from '@secret'

@Injectable()
export class ClientDocPortService {
  constructor(private readonly dbHubService: DBHubService) {}

  private normalizeTitle(where: string, title: string) {
    const nextTitle = (title ?? '').trim()
    if (!nextTitle) {
      throw {
        gkd: {titleErr: '제목이 비었어요'},
        gkdErrCode: 'BOARD_EMPTY_TITLE',
        gkdErrMsg: '제목이 비었어요',
        gkdStatus: {title},
        statusCode: 400,
        where
      } as T.ErrorObjType
    }
    if (nextTitle.length > 32) {
      throw {
        gkd: {titleErr: '제목은 32자까지 가능해요'},
        gkdErrCode: 'BOARD_TITLE_TOO_LONG',
        gkdErrMsg: '제목은 32자까지 가능해요',
        gkdStatus: {title: nextTitle},
        statusCode: 400,
        where
      } as T.ErrorObjType
    }
    return nextTitle
  }

  private normalizeComment(where: string, contents: string) {
    const nextContents = contents ?? ''
    if (nextContents.length > 200) {
      throw {
        gkd: {commentErr: '댓글은 200자까지 가능해요'},
        gkdErrCode: 'BOARD_COMMENT_TOO_LONG',
        gkdErrMsg: '댓글은 200자까지 가능해요',
        gkdStatus: {contents: nextContents},
        statusCode: 400,
        where
      } as T.ErrorObjType
    }
    return nextContents
  }

  private async checkPostRead(where: string, jwtPayload: T.JwtPayloadType, post: T.PostType) {
    if (post.clubOId) {
      return this.dbHubService.checkAuth_ClubRead(where, jwtPayload, post.clubOId)
    }
    return this.dbHubService.checkAuth_CommRead(where, jwtPayload, post.commOId)
  }

  private async checkPostWrite(where: string, jwtPayload: T.JwtPayloadType, post: T.PostType) {
    if (post.clubOId) {
      return this.dbHubService.checkAuth_ClubWrite(where, jwtPayload, post.clubOId)
    }
    return this.dbHubService.checkAuth_CommWrite(where, jwtPayload, post.commOId)
  }

  private canDeleteOthers(commAuth: number) {
    return commAuth === AUTH_ADMIN || commAuth >= AUTH_GOLD
  }

  async createCommPost(jwtPayload: T.JwtPayloadType, data: HTTP.CreateCommPostDataType) {
    const where = `/client/board/createCommPost`
    const {commOId} = data
    try {
      const {user} = await this.dbHubService.checkAuth_CommWrite(where, jwtPayload, commOId)
      const title = this.normalizeTitle(where, data.title)
      const dto: DTO.CreatePostDTO = {
        commOId,
        clubOId: null,
        title,
        contents: data.contents ?? '',
        authorUserOId: user.userOId,
        authorUserId: user.userId
      }
      const {post} = await this.dbHubService.createPost(where, dto)
      return {post}
    } catch (errObj) {
      throw errObj
    }
  }

  async createClubPost(jwtPayload: T.JwtPayloadType, data: HTTP.CreateClubPostDataType) {
    const where = `/client/board/createClubPost`
    const {clubOId} = data
    try {
      const {user, club} = await this.dbHubService.checkAuth_ClubWrite(where, jwtPayload, clubOId)
      const title = this.normalizeTitle(where, data.title)
      const dto: DTO.CreatePostDTO = {
        commOId: club.commOId,
        clubOId,
        title,
        contents: data.contents ?? '',
        authorUserOId: user.userOId,
        authorUserId: user.userId
      }
      const {post} = await this.dbHubService.createPost(where, dto)
      return {post}
    } catch (errObj) {
      throw errObj
    }
  }

  async modifyPost(jwtPayload: T.JwtPayloadType, data: HTTP.ModifyPostDataType) {
    const where = `/client/board/modifyPost`
    const {postOId} = data
    try {
      const {post: currentPost} = await this.dbHubService.readPostByPostOId(where, postOId)
      if (!currentPost) {
        throw {
          gkd: {postErr: '게시글이 존재하지 않음'},
          gkdErrCode: 'BOARD_MODIFY_POST_NO_POST',
          gkdErrMsg: '게시글이 존재하지 않음',
          gkdStatus: {postOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      const {user} = await this.checkPostWrite(where, jwtPayload, currentPost)
      const title = this.normalizeTitle(where, data.title)
      const dto: DTO.UpdatePostDTO = {
        postOId,
        title,
        contents: data.contents ?? '',
        editorUserOId: user.userOId,
        editorUserId: user.userId
      }
      await this.dbHubService.updatePost(where, dto)
      const {post} = await this.dbHubService.readPostByPostOId(where, postOId)
      return {post}
    } catch (errObj) {
      throw errObj
    }
  }

  async deletePost(jwtPayload: T.JwtPayloadType, postOId: string) {
    const where = `/client/board/deletePost/${postOId}`
    try {
      const {post} = await this.dbHubService.readPostByPostOId(where, postOId)
      if (!post) {
        throw {
          gkd: {postErr: '게시글이 존재하지 않음'},
          gkdErrCode: 'BOARD_DELETE_POST_NO_POST',
          gkdErrMsg: '게시글이 존재하지 않음',
          gkdStatus: {postOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      const {user} = await this.checkPostRead(where, jwtPayload, post)
      const isAuthor = user.userOId === post.authorUserOId
      const canDeleteOwn = isAuthor && (user.commAuth === AUTH_ADMIN || user.commAuth >= AUTH_SILVER)
      if (!canDeleteOwn && !this.canDeleteOthers(user.commAuth)) {
        throw {
          gkd: {userErr: '권한이 없음'},
          gkdErrCode: 'BOARD_DELETE_POST_NO_AUTHORITY',
          gkdErrMsg: '권한이 없음',
          gkdStatus: {userOId: user.userOId, postOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      await this.dbHubService.deletePost(where, postOId)
      return {}
    } catch (errObj) {
      throw errObj
    }
  }

  async loadCommPostArr(jwtPayload: T.JwtPayloadType, commOId: string) {
    const where = `/client/board/loadCommPostArr/${commOId}`
    try {
      await this.dbHubService.checkAuth_CommRead(where, jwtPayload, commOId)
      const {postArr} = await this.dbHubService.readCommPostArr(where, commOId)
      return {postArr}
    } catch (errObj) {
      throw errObj
    }
  }

  async loadClubPostArr(jwtPayload: T.JwtPayloadType, clubOId: string) {
    const where = `/client/board/loadClubPostArr/${clubOId}`
    try {
      await this.dbHubService.checkAuth_ClubRead(where, jwtPayload, clubOId)
      const {postArr} = await this.dbHubService.readClubPostArr(where, clubOId)
      return {postArr}
    } catch (errObj) {
      throw errObj
    }
  }

  async loadPost(jwtPayload: T.JwtPayloadType, postOId: string) {
    const where = `/client/board/loadPost/${postOId}`
    try {
      const {post} = await this.dbHubService.readPostByPostOId(where, postOId)
      if (!post) {
        throw {
          gkd: {postErr: '게시글이 존재하지 않음'},
          gkdErrCode: 'BOARD_LOAD_POST_NO_POST',
          gkdErrMsg: '게시글이 존재하지 않음',
          gkdStatus: {postOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }
      await this.checkPostRead(where, jwtPayload, post)
      const {commentArr} = await this.dbHubService.readCommentArrByPostOId(where, postOId)
      return {post, commentArr}
    } catch (errObj) {
      throw errObj
    }
  }

  async createComment(jwtPayload: T.JwtPayloadType, data: HTTP.CreateCommentDataType) {
    const where = `/client/board/createComment`
    const {postOId} = data
    try {
      const {post} = await this.dbHubService.readPostByPostOId(where, postOId)
      if (!post) {
        throw {
          gkd: {postErr: '게시글이 존재하지 않음'},
          gkdErrCode: 'BOARD_CREATE_COMMENT_NO_POST',
          gkdErrMsg: '게시글이 존재하지 않음',
          gkdStatus: {postOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }
      const {user} = await this.checkPostRead(where, jwtPayload, post)
      const contents = this.normalizeComment(where, data.contents)
      const dto: DTO.CreateCommentDTO = {
        postOId,
        contents,
        authorUserOId: user.userOId,
        authorUserId: user.userId
      }
      const {comment} = await this.dbHubService.createComment(where, dto)
      return {comment}
    } catch (errObj) {
      throw errObj
    }
  }

  async modifyComment(jwtPayload: T.JwtPayloadType, data: HTTP.ModifyCommentDataType) {
    const where = `/client/board/modifyComment`
    const {commentOId} = data
    try {
      const {comment: currentComment} = await this.dbHubService.readCommentByCommentOId(where, commentOId)
      if (!currentComment) {
        throw {
          gkd: {commentErr: '댓글이 존재하지 않음'},
          gkdErrCode: 'BOARD_MODIFY_COMMENT_NO_COMMENT',
          gkdErrMsg: '댓글이 존재하지 않음',
          gkdStatus: {commentOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      const {post} = await this.dbHubService.readPostByPostOId(where, currentComment.postOId)
      if (!post) {
        throw {
          gkd: {postErr: '게시글이 존재하지 않음'},
          gkdErrCode: 'BOARD_MODIFY_COMMENT_NO_POST',
          gkdErrMsg: '게시글이 존재하지 않음',
          gkdStatus: {commentOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      const {user} = await this.checkPostRead(where, jwtPayload, post)
      if (user.userOId !== currentComment.authorUserOId) {
        throw {
          gkd: {userErr: '권한이 없음'},
          gkdErrCode: 'BOARD_MODIFY_COMMENT_NO_AUTHORITY',
          gkdErrMsg: '권한이 없음',
          gkdStatus: {userOId: user.userOId, commentOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      const contents = this.normalizeComment(where, data.contents)
      await this.dbHubService.updateComment(where, {commentOId, contents})
      const {comment} = await this.dbHubService.readCommentByCommentOId(where, commentOId)
      return {comment}
    } catch (errObj) {
      throw errObj
    }
  }

  async deleteComment(jwtPayload: T.JwtPayloadType, commentOId: string) {
    const where = `/client/board/deleteComment/${commentOId}`
    try {
      const {comment} = await this.dbHubService.readCommentByCommentOId(where, commentOId)
      if (!comment) {
        throw {
          gkd: {commentErr: '댓글이 존재하지 않음'},
          gkdErrCode: 'BOARD_DELETE_COMMENT_NO_COMMENT',
          gkdErrMsg: '댓글이 존재하지 않음',
          gkdStatus: {commentOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      const {post} = await this.dbHubService.readPostByPostOId(where, comment.postOId)
      if (!post) {
        throw {
          gkd: {postErr: '게시글이 존재하지 않음'},
          gkdErrCode: 'BOARD_DELETE_COMMENT_NO_POST',
          gkdErrMsg: '게시글이 존재하지 않음',
          gkdStatus: {commentOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      const {user} = await this.checkPostRead(where, jwtPayload, post)
      const isAuthor = user.userOId === comment.authorUserOId
      if (!isAuthor && !this.canDeleteOthers(user.commAuth)) {
        throw {
          gkd: {userErr: '권한이 없음'},
          gkdErrCode: 'BOARD_DELETE_COMMENT_NO_AUTHORITY',
          gkdErrMsg: '권한이 없음',
          gkdStatus: {userOId: user.userOId, commentOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      await this.dbHubService.deleteComment(where, commentOId)
      return {}
    } catch (errObj) {
      throw errObj
    }
  }
}

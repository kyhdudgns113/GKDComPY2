import {Injectable} from '@nestjs/common'
import {RowDataPacket} from 'mysql2'
import {DBService} from '../_db'

import * as DTO from '@dto'
import * as ST from '@shareType'
import * as U from '@util'

@Injectable()
export class CommentDBService {
  constructor(private readonly dbService: DBService) {}

  private mapComment(row: RowDataPacket): ST.CommentType {
    return {
      commentOId: row.commentOId,
      postOId: row.postOId,
      contents: row.contents,
      authorUserOId: row.authorUserOId,
      authorUserId: row.authorUserId,
      authorUserName: row.authorUserName ?? null,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      isEdited: Boolean(row.isEdited)
    }
  }

  private commentSelect = `
    SELECT
      c.commentOId,
      c.postOId,
      c.contents,
      c.authorUserOId,
      c.authorUserId,
      author.userName AS authorUserName,
      c.createdAt,
      c.updatedAt,
      c.isEdited
    FROM comments c
    LEFT JOIN users author ON author.userOId = c.authorUserOId
  `

  async createComment(where: string, dto: DTO.CreateCommentDTO) {
    const connection = await this.dbService.getConnection()
    let commentOId = U.generateObjectId()
    const now = new Date()
    const {postOId, contents, authorUserOId, authorUserId} = dto

    try {
      while (true) {
        const [rows] = await connection.execute<RowDataPacket[]>('SELECT commentOId FROM comments WHERE commentOId = ?', [
          commentOId
        ])
        if (rows.length === 0) break
        commentOId = U.generateObjectId()
      }

      await connection.execute(
        `INSERT INTO comments (
          commentOId, postOId, contents, authorUserOId, authorUserId, createdAt, updatedAt, isEdited
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [commentOId, postOId, contents, authorUserOId, authorUserId, now, now, 0]
      )

      const {comment} = await this.readCommentByCommentOId(where, commentOId)
      return {comment}
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }

  async readCommentByCommentOId(where: string, commentOId: string) {
    const connection = await this.dbService.getConnection()
    try {
      const [rows] = await connection.execute<RowDataPacket[]>(`${this.commentSelect} WHERE c.commentOId = ?`, [commentOId])
      if (rows.length === 0) {
        return {comment: null}
      }
      return {comment: this.mapComment(rows[0])}
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }

  async readCommentArrByPostOId(where: string, postOId: string) {
    const connection = await this.dbService.getConnection()
    try {
      const [rows] = await connection.execute<RowDataPacket[]>(
        `${this.commentSelect} WHERE c.postOId = ? ORDER BY c.createdAt ASC`,
        [postOId]
      )
      return {commentArr: rows.map(row => this.mapComment(row))}
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }

  async updateComment(where: string, dto: DTO.UpdateCommentDTO) {
    const connection = await this.dbService.getConnection()
    const {commentOId, contents} = dto
    try {
      await connection.execute('UPDATE comments SET contents = ?, updatedAt = ?, isEdited = 1 WHERE commentOId = ?', [
        contents,
        new Date(),
        commentOId
      ])
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }

  async deleteComment(where: string, commentOId: string) {
    const connection = await this.dbService.getConnection()
    try {
      await connection.execute('DELETE FROM comments WHERE commentOId = ?', [commentOId])
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }
}

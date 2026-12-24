import {Injectable} from '@nestjs/common'
import {RowDataPacket} from 'mysql2'
import {DBService} from '../_db'

import * as DTO from '@dto'
import * as ST from '@shareType'
import * as T from '@type'
import * as U from '@util'

@Injectable()
export class PostDBService {
  constructor(private readonly dbService: DBService) {}

  private mapPost(row: RowDataPacket): ST.PostType {
    return {
      postOId: row.postOId,
      commOId: row.commOId,
      clubOId: row.clubOId ?? null,
      title: row.title,
      contents: row.contents,
      authorUserOId: row.authorUserOId,
      authorUserId: row.authorUserId,
      authorUserName: row.authorUserName ?? null,
      editorUserOId: row.editorUserOId,
      editorUserId: row.editorUserId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    }
  }

  private postSelect = `
    SELECT
      p.postOId,
      p.commOId,
      p.clubOId,
      p.title,
      p.contents,
      p.authorUserOId,
      p.authorUserId,
      author.userName AS authorUserName,
      p.editorUserOId,
      p.editorUserId,
      p.createdAt,
      p.updatedAt
    FROM posts p
    LEFT JOIN users author ON author.userOId = p.authorUserOId
  `

  async createPost(where: string, dto: DTO.CreatePostDTO) {
    const connection = await this.dbService.getConnection()
    let postOId = U.generateObjectId()
    const now = new Date()
    const {commOId, clubOId, title, contents, authorUserOId, authorUserId} = dto

    try {
      while (true) {
        const [rows] = await connection.execute<RowDataPacket[]>('SELECT postOId FROM posts WHERE postOId = ?', [postOId])
        if (rows.length === 0) break
        postOId = U.generateObjectId()
      }

      await connection.execute(
        `INSERT INTO posts (
          postOId, commOId, clubOId, title, contents,
          authorUserOId, authorUserId, editorUserOId, editorUserId,
          createdAt, updatedAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [postOId, commOId, clubOId, title, contents, authorUserOId, authorUserId, authorUserOId, authorUserId, now, now]
      )

      const {post} = await this.readPostByPostOId(where, postOId)
      return {post}
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }

  async readPostByPostOId(where: string, postOId: string) {
    const connection = await this.dbService.getConnection()
    try {
      const [rows] = await connection.execute<RowDataPacket[]>(`${this.postSelect} WHERE p.postOId = ?`, [postOId])
      if (rows.length === 0) {
        return {post: null}
      }
      return {post: this.mapPost(rows[0])}
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }

  async readCommPostArr(where: string, commOId: string) {
    const connection = await this.dbService.getConnection()
    try {
      const [rows] = await connection.execute<RowDataPacket[]>(
        `${this.postSelect} WHERE p.commOId = ? AND p.clubOId IS NULL ORDER BY p.updatedAt DESC`,
        [commOId]
      )
      return {postArr: rows.map(row => this.mapPost(row))}
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }

  async readClubPostArr(where: string, clubOId: string) {
    const connection = await this.dbService.getConnection()
    try {
      const [rows] = await connection.execute<RowDataPacket[]>(
        `${this.postSelect} WHERE p.clubOId = ? ORDER BY p.updatedAt DESC`,
        [clubOId]
      )
      return {postArr: rows.map(row => this.mapPost(row))}
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }

  async updatePost(where: string, dto: DTO.UpdatePostDTO) {
    const connection = await this.dbService.getConnection()
    const {postOId, title, contents, editorUserOId, editorUserId} = dto
    try {
      await connection.execute(
        `UPDATE posts
         SET title = ?, contents = ?, editorUserOId = ?, editorUserId = ?, updatedAt = ?
         WHERE postOId = ?`,
        [title, contents, editorUserOId, editorUserId, new Date(), postOId]
      )
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }

  async deletePost(where: string, postOId: string) {
    const connection = await this.dbService.getConnection()
    try {
      await connection.execute('DELETE FROM posts WHERE postOId = ?', [postOId])
    } catch (errObj) {
      throw errObj
    } finally {
      connection.release()
    }
  }
}

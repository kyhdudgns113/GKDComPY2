import {Injectable} from '@nestjs/common'
import {DBHubService} from '@modules/database/dbHub'
import {JwtPayloadType} from '@type'
import {COMM_NAME_LENGTH_MAX} from '@shareValue'

import * as DTO from '@dto'
import * as HTTP from '@httpDataType'
import * as T from '@type'

@Injectable()
export class AdminCommPortService {
  constructor(private readonly dbHubService: DBHubService) {}

  // POST AREA:

  /**
   * addCommunity
   * - 공동체체 생성 함수
   *
   * 입력값
   * - commName: string
   *     + 새로 만들 공동체의 이름
   *
   * 출력값
   * - commArr: T.CommunityType[]
   *     + 전체 공동체들의 배열(이름순으로 정리)
   *
   * 작동 순서
   * 0. 권한 췍!!
   * 1. 이름 길이 췍!!
   * 2. 공동체 생성 뙇!!
   * 3. 공동체 배열 읽기 뙇!!
   * 4. 이름순으로 정렬 뙇!!
   * 5. 반환 뙇!!
   */
  async addCommunity(jwtPayload: JwtPayloadType, data: HTTP.AddCommunityDataType) {
    const where = `/admin/community/addCommunity`
    const {commName} = data

    try {
      // 0. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 1. 이름 길이 췍!!
      if (commName.trim().length < 1 || commName.length > COMM_NAME_LENGTH_MAX) {
        throw {
          gkd: {commName: `이름 길이 오류`},
          gkdErrCode: 'ADMIN_COMM_ADD_NAME_LENGTH_ERROR',
          gkdErrMsg: `이름 길이 오류. 공백만 있거나 비어있으면 안되고, ${COMM_NAME_LENGTH_MAX}자 이하여야 합니다.`,
          gkdStatus: {commName, length: commName.length},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      // 2. 공동체 생성 뙇!!
      const dto: DTO.CreateCommunityAdminDTO = {commName}
      await this.dbHubService.createCommunity(where, dto)

      // 3. 공동체 배열 읽기 뙇!!
      const {commArr} = await this.dbHubService.readCommunityArr(where)

      // 4. 이름순으로 정렬 뙇!!
      commArr.sort((a, b) => a.commName.localeCompare(b.commName))

      // 5. 반환 뙇!!
      return {commArr}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }

  /**
   * addCommClub
   * - 공동체 클럽 생성 함수
   *
   * 입력값
   * - commOId: string
   *     + 공동체의 OId
   * - clubName: string
   *     + 새로 만들 클럽의 이름
   *
   * 출력값
   * - clubArr: T.ClubType[]
   *     + 생성된 이후 공동체에 속한 클럽의 배열
   *
   * 작동 순서
   * 1. 권한 췍!!
   * 2. 공동체에 현재 속한 클럽들의 개수 췍!!
   * 3. 클럽 생성 뙇!!
   * 4. 공동체에 속한 클럽 배열 읽기 뙇!!
   * 5. 반환 뙇!!
   *
   * 추가 설명
   * - 관리자 사이트에서 생성하기 때문에 공동체의 클럽 수 제한을 무시한다.
   */
  async addCommClub(jwtPayload: JwtPayloadType, data: HTTP.AddCommClubDataType) {
    const where = `/admin/community/addCommClub`
    const {commOId, clubName} = data

    try {
      // 1. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 2. 공동체에 현재 속한 클럽들의 개수 췍!!
      const {clubArr: prevArr} = await this.dbHubService.readClubArrByCommOId(where, commOId)
      const clubIdx = prevArr.length

      // 3. 클럽 생성 뙇!!
      const dto: DTO.CreateClubDTO = {commOId, clubName, clubIdx}
      await this.dbHubService.createClub(where, dto)

      // 4. 공동체에 속한 클럽 배열 읽기 뙇!!
      const {clubArr} = await this.dbHubService.readClubArrByCommOId(where, commOId)

      // 5. 반환 뙇!!
      return {clubArr}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }

  /**
   * addCommUser
   * - 공동체 유저 생성 함수
   *
   * 입력값
   * - commOId: string
   *     + 공동체의 OId
   * - userId: string
   *     + 새로 만들 유저의 ID
   * - userName: string
   *     + 새로 만들 유저의 닉네임
   * - password: string
   *     + 새로 만들 유저의 비밀번호
   *
   * 출력값
   * - community: T.CommunityType
   *     + 생성된 공동체 정보
   *
   * 작동 순서
   * 1. 권한 췍!!
   * 2. 유저 생성 뙇!!
   * 3. 공동체 읽기 뙇!!
   * 4. 반환 뙇!!
   */
  async addCommUser(jwtPayload: JwtPayloadType, data: HTTP.AddCommUserDataType) {
    const where = `/admin/community/addCommUser`
    const {commOId, userId, userName, password} = data

    try {
      // 1. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 2. 유저 생성 뙇!!
      const dto: DTO.CreateUserDTO = {commOId, userId, userName, password}
      await this.dbHubService.createUser(where, dto)

      // 3. 공동체 읽기 뙇!!
      const {community} = await this.dbHubService.readCommunityByCommOId(where, commOId)

      // 4. 반환 뙇!!
      return {community}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }

  // PUT AREA:

  /**
   * modifyCommunity
   * - 공동체 이름, 최대 유저 수, 최대 클럽 수를 수정한다.
   *
   * 입력값
   * - commOId: string
   *     + 수정할 공동체의 OId
   * - commName: string
   *     + 공동체의 새로운 이름
   * - maxUsers: number
   *     + 공동체의 새로운 최대 유저 수
   * - maxClubs: number
   *     + 공동체의 새로운 최대 클럽 수
   *
   * 출력값
   * - community: T.CommunityType
   *     + 수정된 공동체 정보
   *
   * 작동 순서
   * 1. 권한 췍!!
   * 2. 공동체 존재하는지 췍!!
   * 3. 이름 길이 췍!!
   * 4. 최대 유저/클럽 수 췍!!
   * 5. 공동체 수정 뙇!!
   * 6. 공동체 읽기 뙇!!
   * 7. 반환 뙇!!
   */
  async modifyCommunity(jwtPayload: JwtPayloadType, data: HTTP.ModifyCommunityDataType) {
    const where = `/admin/community/modifyCommunity`
    const {commOId, commName, maxUsers, maxClubs} = data

    try {
      // 1. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 2. 공동체 존재하는지 췍!!
      const {community: prevCommunity} = await this.dbHubService.readCommunityByCommOId(where, commOId)
      if (!prevCommunity) {
        throw {
          gkd: {communityErr: `공동체가 존재하지 않음`},
          gkdErrCode: 'ADMIN_MODIFY_COMMUNITY_NO_COMMUNITY',
          gkdErrMsg: `공동체가 존재하지 않음`,
          gkdStatus: {commOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      // 3. 이름 길이 췍!!
      if (commName.trim().length < 1 || commName.length > COMM_NAME_LENGTH_MAX) {
        throw {
          gkd: {commName: `이름 길이 오류`},
          gkdErrCode: 'ADMIN_COMM_MODIFY_NAME_LENGTH_ERROR',
          gkdErrMsg: `이름 길이 오류. 공백만 있거나 비어있으면 안되고, ${COMM_NAME_LENGTH_MAX}자 이하여야 합니다.`,
          gkdStatus: {commName, length: commName.length},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      // 4. 최대 유저/클럽 수 췍!!
      if (!Number.isInteger(maxUsers) || maxUsers < 1) {
        throw {
          gkd: {maxUsers: `최대 유저 수 오류`},
          gkdErrCode: 'ADMIN_COMM_MODIFY_MAX_USERS_ERROR',
          gkdErrMsg: `최대 유저 수는 1 이상의 정수여야 합니다.`,
          gkdStatus: {maxUsers},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }
      if (!Number.isInteger(maxClubs) || maxClubs < 1) {
        throw {
          gkd: {maxClubs: `최대 클럽 수 오류`},
          gkdErrCode: 'ADMIN_COMM_MODIFY_MAX_CLUBS_ERROR',
          gkdErrMsg: `최대 클럽 수는 1 이상의 정수여야 합니다.`,
          gkdStatus: {maxClubs},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      // 5. 공동체 수정 뙇!!
      const dto: DTO.UpdateCommunityDTO = {commOId, commName, maxUsers, maxClubs}
      await this.dbHubService.updateCommunity(where, dto)

      // 6. 공동체 읽기 뙇!!
      const {community} = await this.dbHubService.readCommunityByCommOId(where, commOId)

      // 7. 반환 뙇!!
      return {community}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }

  /**
   * modifyCommUser
   * - 공동체 유저 수정 함수
   *
   * 입력값
   * - userOId: string
   *     + 수정할 유저의 OId
   * - newUserId: string
   *     + 유저의 새로운 ID
   * - newUserName: string
   *     + 유저의 새로운 닉네임
   * - newPassword: string
   *     + 유저의 새로운 비밀번호
   * - newCommAuth: number
   *     + 수정할 유저의 권한
   *
   * 출력값
   * - user: T.UserType
   *     + 수정된 유저 정보
   *
   * 작동 순서
   * 1. 권한 췍!!
   * 2. 유저 수정 뙇!!
   * 3. 유저 읽기 뙇!!
   * 4. 반환 뙇!!
   */
  async modifyCommUser(jwtPayload: JwtPayloadType, data: HTTP.ModifyCommUserDataType) {
    const where = `/admin/community/modifyCommUser`
    const {userOId, newUserId, newUserName, newPassword, newCommAuth} = data

    try {
      // 1. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 2. 유저 수정 뙇!!
      const dto: DTO.UpdateUserDTO = {userOId, newUserId, newUserName, newPassword, newCommAuth}
      await this.dbHubService.updateUser(where, dto)

      // 3. 유저 읽기 뙇!!
      const {user} = await this.dbHubService.readUserByUserOId(where, userOId)

      // 4. 반환 뙇!!
      return {user}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }

  // GET AREA:

  /**
   * loadCommArr
   * - 공동체 배열 읽기 함수
   *
   * 입력값
   * - 없음
   *
   * 출력값
   * - commArr: T.CommunityType[]
   *     + 전체 공동체들의 배열(이름순으로 정리)
   *
   * 작동 순서
   * 0. 권한 췍!!
   * 1. 공동체 배열 읽기 뙇!!
   * 2. 이름순으로 정렬 뙇!!
   * 3. 반환 뙇!!
   */
  async loadCommArr(jwtPayload: JwtPayloadType) {
    const where = `/admin/community/loadCommArr`
    try {
      // 0. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 1. 공동체 배열 읽기 뙇!!
      const {commArr} = await this.dbHubService.readCommunityArr(where)

      // 2. 이름순으로 정렬 뙇!!
      commArr.sort((a, b) => a.commName.localeCompare(b.commName))

      // 3. 반환 뙇!!
      return {commArr}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }

  /**
   * loadCommClubArr
   * - 공동체 클럽 배열 읽기 함수
   *
   * 입력값
   * - commOId: string
   *     + 공동체의 OId
   *
   * 출력값
   * - clubArr: T.ClubType[]
   *     + 공동체에 속한 클럽들의 배열
   *
   * 작동 순서
   * 1. 권한 췍!!
   * 2. 공동체 존재하는지 췍!!
   * 3. 공동체 클럽 배열 읽기 뙇!!
   * 4. 반환 뙇!!
   */
  async loadCommClubArr(jwtPayload: JwtPayloadType, commOId: string) {
    const where = `/admin/community/loadCommClubArr/${commOId}`
    try {
      // 1. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 2. 공동체 존재하는지 췍!!
      const {community} = await this.dbHubService.readCommunityByCommOId(where, commOId)
      if (!community) {
        throw {
          gkd: {communityErr: `공동체가 존재하지 않음`},
          gkdErrCode: 'ADMIN_loadCommClubArr_NoCommunity',
          gkdErrMsg: `공동체가 존재하지 않음`,
          gkdStatus: {commOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      // 3. 공동체 클럽 배열 읽기 뙇!!
      const {clubArr} = await this.dbHubService.readClubArrByCommOId(where, commOId)

      // 4. 반환 뙇!!
      return {clubArr}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }

  /**
   * loadCommUserArr
   * - 공동체 유저 배열 읽기 함수
   *
   * 입력값
   * - commOId: string
   *     + 공동체의 OId
   *
   * 출력값
   * - commUserArr: T.UserType[]
   *     + 공동체에 속한 유저들의 배열(이름순으로 정리)
   *
   * 작동 순서
   * 0. 권한 췍!!
   * 1. 공동체 유저 배열 읽기 뙇!!
   * 2. 이름순으로 정렬 뙇!!
   * 3. 반환 뙇!!
   */
  async loadCommUserArr(jwtPayload: JwtPayloadType, commOId: string) {
    const where = `/admin/community/loadCommUserArr/${commOId}`
    try {
      // 0. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 1. 공동체 유저 배열 읽기 뙇!!
      const {userArr} = await this.dbHubService.readUserArrByCommOId(where, commOId)

      // 2. 이름순으로 정렬 뙇!!
      userArr.sort((a, b) => (a.userName || a.userId).localeCompare(b.userName || b.userId))

      // 3. 반환 뙇!!
      return {userArr}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }

  // DELETE AREA:

  /**
   * deleteCommUser
   * - 공동체 유저 삭제 함수
   *
   * 입력값
   * - userOId: string
   *     + 삭제할 유저의 OId
   *
   * 출력값
   * - userArr: T.UserType[]
   *     + 삭제된 이후 공동체에 속한 유저들의 배열(이름순으로 정리)
   *
   * 작동 순서
   * 1. 권한 췍!!
   * 2. 유저 존재하는지 뙇!!
   * 3. 유저 삭제 뙇!!
   * 4. 공동체 유저 배열 읽기 뙇!!
   * 5. 이름순으로 정렬 뙇!!
   * 6. 반환 뙇!!
   */
  async deleteCommUser(jwtPayload: JwtPayloadType, userOId: string) {
    const where = `/admin/community/deleteCommUser/${userOId}`
    try {
      // 1. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 2. 유저 존재하는지 뙇!!
      const {user} = await this.dbHubService.readUserByUserOId(where, userOId)
      if (!user) {
        throw {
          gkd: {userErr: `유저가 존재하지 않음`},
          gkdErrCode: 'ADMIN_DELETE_COMM_USER_NO_USER',
          gkdErrMsg: `유저가 존재하지 않음`,
          gkdStatus: {userOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      const {commOId} = user

      // 3. 유저 삭제 뙇!!
      await this.dbHubService.deleteUser(where, userOId)

      // 4. 공동체 유저 배열 읽기 뙇!!
      const {userArr} = await this.dbHubService.readUserArrByCommOId(where, commOId)

      // 5. 이름순으로 정렬 뙇!!
      userArr.sort((a, b) => (a.userName || a.userId).localeCompare(b.userName || b.userId))

      // 6. 반환 뙇!!
      return {userArr}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }
}

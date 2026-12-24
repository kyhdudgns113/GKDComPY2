import {Injectable} from '@nestjs/common'
import {DBHubService} from '@modules/database/dbHub'

import * as DTO from '@dto'
import * as HTTP from '@httpDataType'
import * as T from '@type'

const sortUserArrByUserName = (userArr: T.UserType[]) => {
  return [...userArr].sort((a, b) => (a.userName || a.userId).localeCompare(b.userName || b.userId))
}

@Injectable()
export class ClientCommPortService {
  constructor(private readonly dbHubService: DBHubService) {}

  // POST AREA:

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
   *     + 생성된 이후 공동체에 속한 클럽들의 배열
   *
   * 작동 순서
   * 1. 권한 췍!!
   * 2. 공동체에 현재 속한 클럽들의 개수 췍!!
   * 3. 클럽 생성 뙇!!
   * 4. 공동체에 속한 클럽 배열 읽기 뙇!!
   * 5. 반환 뙇!!
   */
  async addCommClub(jwtPayload: T.JwtPayloadType, data: HTTP.AddCommClubDataType) {
    const where = `/client/community/addCommClub`
    const {commOId, clubName} = data

    try {
      // 1. 권한 췍!!
      await this.dbHubService.checkAuth_CommWrite(where, jwtPayload, commOId)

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
   * - userArr: T.UserType[]
   *     + 갱신된 공동체 유저들의 배열
   *
   * 작동 순서
   * 1. 권한 췍!!
   * 2. 유저 생성 뙇!!
   * 3. 공동체 유저 배열 읽기 뙇!!
   * 4. 리턴턴 뙇!!
   */
  async addCommUser(jwtPayload: T.JwtPayloadType, data: HTTP.AddCommUserDataType) {
    const where = `/client/community/addCommUser`
    const {commOId, userId, userName, password} = data

    try {
      // 1. 권한 췍!!
      await this.dbHubService.checkAuth_CommWrite(where, jwtPayload, commOId)

      // 2. 유저 생성 뙇!!
      const dto: DTO.CreateUserDTO = {commOId, userId, userName, password}
      await this.dbHubService.createUser(where, dto)

      // 3. 공동체 유저 배열 읽기 뙇!!
      const {userArr} = await this.dbHubService.readUserArrByCommOId(where, commOId)

      // 4. 리턴턴 뙇!!
      return {userArr: sortUserArrByUserName(userArr)}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
      // ::
    }
  }

  // PUT AREA:

  /**
   * modifyCommClub
   * - 공동체 클럽 수정 함수
   *
   * 입력값
   * - clubOId: string
   *     + 수정할 클럽의 OId
   * - newClubName: string
   *     + 클럽의 새로운 이름
   *
   * 출력값
   * - clubArr: T.ClubType[]
   *     + 수정된 이후 공동체에 속한 클럽들의 배열
   *
   * 작동 순서
   * 1. 권한 췍!!
   * 2. 클럽 수정 뙇!!
   * 3. 공동체에 속한 클럽 배열 읽기 뙇!!
   * 4. 반환 뙇!!
   */
  async modifyCommClub(jwtPayload: T.JwtPayloadType, data: HTTP.ModifyCommClubDataType) {
    const where = `/client/community/modifyCommClub`
    const {clubOId, newClubName} = data

    try {
      // 1. 권한 췍!!
      const {club} = await this.dbHubService.checkAuth_ClubWrite(where, jwtPayload, clubOId)
      const {commOId} = club

      // 2. 클럽 수정 뙇!!
      const dto: DTO.UpdateClubDTO = {clubOId, newClubName}
      await this.dbHubService.updateClub(where, dto)

      // 3. 공동체에 속한 클럽 배열 읽기 뙇!!
      const {clubArr} = await this.dbHubService.readClubArrByCommOId(where, commOId)

      // 4. 반환 뙇!!
      return {clubArr}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
      // ::
    }
  }

  /**
   * modifyCommUser
   * - 공동체 유저 수정 함수
   *
   * 입력값
   * - userOId: string
   *     + 수정할 유저의 OId
   * - newUserName: string
   *     + 유저의 새로운 닉네임. 본인만 변경 가능
   * - newPassword: string
   *     + 유저의 새로운 비밀번호
   *
   * 클라이언트에서는 userId, commAuth 를 바꾸지 않는다.
   * 다른 유저는 AUTH_GOLD 이상이 비밀번호만 바꿀 수 있다.
   */
  async modifyCommUser(jwtPayload: T.JwtPayloadType, data: HTTP.ModifyCommUserDataType) {
    const where = `/client/community/modifyCommUser`
    const {userOId, newUserName, newPassword} = data

    try {
      // 1. 권한 췍!!
      const {targetUserCommunity: community} = await this.dbHubService.checkAuth_UserWrite(where, jwtPayload, userOId)
      const isSelf = jwtPayload.userOId === userOId

      // 2. 유저 수정 뙇!!
      const dto: DTO.UpdateUserDTO = {
        userOId,
        newPassword,
        newUserName: isSelf ? newUserName : undefined
      }
      await this.dbHubService.updateUser(where, dto)

      // 3. 공동체 유저 배열 읽기 뙇!!
      const {userArr} = await this.dbHubService.readUserArrByCommOId(where, community.commOId)

      // 4. 리턴턴 뙇!!
      return {userArr: sortUserArrByUserName(userArr)}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
      // ::
    }
  }

  // GET AREA:

  /**
   * loadUsersCommunity
   * - 공동체 유저 배열 및 멤버 배열 읽기 함수
   *
   * 출력값
   * - clubArr: T.ClubType[]
   *     + 공동체에 속한 클럽들의 배열
   * - community: T.CommunityType
   *     + 공동체 정보
   * - commMemberArr: T.CommMemberType[]
   *     + 공동체에 속한 멤버들의 배열
   * - userArr: T.UserType[]
   *     + 공동체에 속한 유저들의 배열
   *
   * 작동 순서
   * 1. 권한 췍!! (유저정보 가져오기)
   * 2. 공동체 정보 뙇!!
   * 3. 클럽 배열 뙇!!
   * 4. 유저 배열 뙇!!
   * 5. 공동체 멤버 배열 뙇!!
   * 6. 탈퇴 클럽 뙇!!
   * 7. 후보군 클럽 뙇!!
   * 8. 리턴 뙇!!
   */
  async loadUsersCommunity(jwtPayload: T.JwtPayloadType) {
    const where = `/client/community/loadUsersCommunity`
    try {
      // 1. 권한 췍!! (유저정보 가져오기)
      const {user} = await this.dbHubService.checkUserNormal(where, jwtPayload)
      const {commOId} = user

      // 2. 공동체 정보 뙇!!
      const {community} = await this.dbHubService.readCommunityByCommOId(where, commOId)

      if (!community) {
        throw {
          gkd: {communityErr: `공동체가 존재하지 않음`},
          gkdErrCode: 'CLIENT_loadUsersCommunity_NoCommunity',
          gkdErrMsg: `공동체가 존재하지 않음`,
          gkdStatus: {commOId},
          statusCode: 400,
          where
        } as T.ErrorObjType
      }

      // 3. 클럽 배열 뙇!!
      const {clubArr} = await this.dbHubService.readClubArrByCommOId(where, commOId)

      // 4. 유저 배열 뙇!!
      const {userArr} = await this.dbHubService.readUserArrByCommOId(where, commOId)

      // 5. 공동체 멤버 배열 뙇!!
      const {commMemberArr} = await this.dbHubService.readCommMemberArrByCommOId(where, commOId)

      // 6. 탈퇴 클럽 뙇!!
      const {club: banClub} = await this.dbHubService.readClubByClubOId(where, community.banClubOId)

      // 7. 후보군 클럽 뙇!!
      const {club: subClub} = await this.dbHubService.readClubByClubOId(where, community.subClubOId)

      // 8. 리턴 뙇!!
      return {banClub, clubArr, community, commMemberArr, subClub, userArr: sortUserArrByUserName(userArr)}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
      // ::
    }
  }
}

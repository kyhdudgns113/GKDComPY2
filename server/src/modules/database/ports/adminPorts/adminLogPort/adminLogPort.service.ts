import {Injectable} from '@nestjs/common'
import {DBHubService} from '@modules/database/dbHub'
import {JwtPayloadType} from '@type'

@Injectable()
export class AdminLogPortService {
  constructor(private readonly dbHubService: DBHubService) {}

  // GET AREA:

  /**
   * loadLogsArr
   * - 로그 배열 읽기 함수
   *
   * 출력값
   * - logsArr
   *     + 최신순 로그 배열
   *
   * 작동 순서
   * 0. 권한 췍!!
   * 1. 로그 배열 읽기 뙇!!
   * 2. 반환 뙇!!
   */
  async loadLogsArr(jwtPayload: JwtPayloadType) {
    const where = `/admin/log/loadLogsArr`
    try {
      // 0. 권한 췍!!
      await this.dbHubService.checkUserAdmin(where, jwtPayload)

      // 1. 로그 배열 읽기 뙇!!
      const {logsArr} = await this.dbHubService.readLogsArr()

      // 2. 반환 뙇!!
      return {logsArr}
      // ::
    } catch (errObj) {
      // ::
      throw errObj
    }
  }
}

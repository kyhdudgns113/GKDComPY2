import {DBHubService} from './dbHub.service'
import * as TB from '../_tables'
import {LogDBServiceTest} from '../_schemas'

export class DBHubServiceTest {
  private static chatDBService = TB.ChatDBServiceTest.chatDBService
  private static clubDBService = TB.ClubDBServiceTest.clubDBService
  private static communityDBService = TB.CommunityDBServiceTest.communityDBService
  private static dailyRecordDBService = TB.DailyRecordDBServiceTest.dailyRecordDBService
  private static postDBService = TB.PostDBServiceTest.postDBService
  private static commentDBService = TB.CommentDBServiceTest.commentDBService
  private static eMemberDBService = TB.EMemberDBServiceTest.eMemberDBService
  private static logDBService = new LogDBServiceTest().logDBService
  private static memberDBService = TB.MemberDBServiceTest.memberDBService
  private static userDBService = TB.UserDBServiceTest.userDBService
  private static weekRecordDBService = TB.WeekRecordDBServiceTest.weekRecordDBService

  public static dbHubService = new DBHubService(
    this.chatDBService,
    this.clubDBService,
    this.communityDBService,
    this.dailyRecordDBService,
    this.postDBService,
    this.commentDBService,
    this.eMemberDBService,
    this.logDBService,
    this.memberDBService,
    this.userDBService,
    this.weekRecordDBService
  )
}

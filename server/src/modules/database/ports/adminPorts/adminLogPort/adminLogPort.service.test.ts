import {AdminLogPortService} from './adminLogPort.service'
import {DBHubServiceTest} from '@modules/database/dbHub'

export class AdminLogPortServiceTest {
  private static dbHubService = DBHubServiceTest.dbHubService
  public static adminLogPortService = new AdminLogPortService(AdminLogPortServiceTest.dbHubService)
}

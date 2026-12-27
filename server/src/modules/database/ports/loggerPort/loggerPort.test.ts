import {DBHubServiceTest} from '../../dbHub/dbHub.service.test'
import {LoggerPortService} from './loggerPort.service'

export class LoggerPortServiceTest {
  private readonly dbHubService = DBHubServiceTest.dbHubService
  public loggerPortService = new LoggerPortService(this.dbHubService)
}

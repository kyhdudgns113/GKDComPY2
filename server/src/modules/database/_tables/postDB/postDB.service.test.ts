import {DBServiceTest} from '../_db'
import {PostDBService} from './postDB.service'

export class PostDBServiceTest {
  private static dbService = DBServiceTest.dbService

  public static postDBService = new PostDBService(PostDBServiceTest.dbService)
}

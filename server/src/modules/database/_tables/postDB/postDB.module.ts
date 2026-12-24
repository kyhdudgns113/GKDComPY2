import {Module} from '@nestjs/common'
import {PostDBService} from './postDB.service'

import {DBModule} from '../_db'

@Module({
  imports: [DBModule],
  controllers: [],
  providers: [PostDBService],
  exports: [PostDBService]
})
export class PostDBModule {}

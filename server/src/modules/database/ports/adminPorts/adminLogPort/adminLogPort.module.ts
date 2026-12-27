import {Module} from '@nestjs/common'
import {AdminLogPortService} from './adminLogPort.service'
import {DBHubModule} from '@modules/database/dbHub'

@Module({
  imports: [DBHubModule],
  controllers: [],
  providers: [AdminLogPortService],
  exports: [AdminLogPortService]
})
export class AdminLogPortModule {}

import {Module} from '@nestjs/common'
import {AdminAuthPortModule, AdminAuthPortService} from './adminAuthPort'
import {AdminCommPortModule, AdminCommPortService} from './adminCommPort'
import {AdminLogPortModule, AdminLogPortService} from './adminLogPort'
import {DBHubModule} from '@modules/database/dbHub'

@Module({
  imports: [AdminAuthPortModule, AdminCommPortModule, AdminLogPortModule, DBHubModule],
  controllers: [],
  providers: [AdminAuthPortService, AdminCommPortService, AdminLogPortService],
  exports: [AdminAuthPortService]
})
export class AdminPortsModule {}

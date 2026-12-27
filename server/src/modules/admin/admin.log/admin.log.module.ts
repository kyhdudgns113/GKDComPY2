import {Module} from '@nestjs/common'
import {AdminLogService} from './admin.log.service'
import {AdminLogController} from './admin.log.controller'
import {DatabaseModule} from '@modules/database/database.module'
import {GKDJwtModule} from '@modules/gkdJwt'
import {LoggerModule} from '@modules/logger'

@Module({
  imports: [DatabaseModule, GKDJwtModule, LoggerModule],
  controllers: [AdminLogController],
  providers: [AdminLogService],
  exports: [AdminLogService]
})
export class AdminLogModule {}

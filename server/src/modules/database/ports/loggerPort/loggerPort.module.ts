import {Module} from '@nestjs/common'
import {DBHubModule} from '@modules/database/dbHub'
import {LoggerPortService} from './loggerPort.service'

@Module({
  imports: [DBHubModule],
  controllers: [],
  providers: [LoggerPortService],
  exports: [LoggerPortService]
})
export class LoggerPortModule {}

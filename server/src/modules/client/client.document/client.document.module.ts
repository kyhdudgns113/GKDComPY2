import {Module} from '@nestjs/common'
import {ClientDocumentController} from './client.document.controller'
import {ClientDocumentService} from './client.document.service'
import {DatabaseModule} from '@modules/database/database.module'
import {GKDJwtModule} from '@modules/gkdJwt/gkdJwt.module'
import {LoggerModule} from '@modules/logger'

@Module({
  imports: [DatabaseModule, GKDJwtModule, LoggerModule],
  controllers: [ClientDocumentController],
  providers: [ClientDocumentService],
  exports: [ClientDocumentService]
})
export class ClientDocumentModule {}

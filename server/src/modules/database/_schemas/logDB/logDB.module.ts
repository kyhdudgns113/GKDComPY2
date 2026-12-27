import {Module} from '@nestjs/common'
import {MongooseModule} from '@nestjs/mongoose'
import {Log, LogSchema} from './logDB.entity'
import {LogDBService} from './logDB.service'

@Module({
  imports: [MongooseModule.forFeature([{name: Log.name, schema: LogSchema}])],
  providers: [LogDBService],
  exports: [LogDBService]
})
export class LogDBModule {}

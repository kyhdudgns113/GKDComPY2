import {Module} from '@nestjs/common'
import {DBHubService} from './dbHub.service'
import * as TB from '../_tables'
import * as SC from '../_schemas'

@Module({
  imports: [
    TB.ChatDBModule,
    TB.ClubDBModule,
    TB.CommunityDBModule,
    TB.DailyRecordDBModule,
    TB.PostDBModule,
    TB.CommentDBModule,
    TB.EMemberDBModule,
    SC.LogDBModule,
    TB.MemberDBModule,
    TB.UserDBModule,
    TB.WeekRecordDBModule
  ],
  controllers: [],
  providers: [DBHubService],
  exports: [DBHubService]
})
export class DBHubModule {}

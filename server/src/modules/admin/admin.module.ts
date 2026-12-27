import {Module} from '@nestjs/common'
import {AdminAuthModule} from './admin.auth'
import {AdminCommunityModule} from './admin.community'
import {AdminLogModule} from './admin.log'

@Module({
  imports: [AdminAuthModule, AdminCommunityModule, AdminLogModule],
  controllers: [],
  providers: [],
  exports: []
})
export class AdminModule {}

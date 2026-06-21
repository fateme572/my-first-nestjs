import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StoreModule } from './store/store.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [StoreModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

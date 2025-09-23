import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LogInModule } from './log-in/log-in.module';
import { RegisterModule } from './register/register.module';

@Module({
  imports: [LogInModule, RegisterModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

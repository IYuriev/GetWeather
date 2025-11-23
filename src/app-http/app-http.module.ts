import { Module } from '@nestjs/common';
import { AppHttpService } from './app-http.service';

@Module({
  exports: [AppHttpService],
  providers: [AppHttpService],
})
export class AppHttpModule {}

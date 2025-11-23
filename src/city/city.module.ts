import { Module } from '@nestjs/common';
import { CityService } from './city.service';
import { AppHttpService } from 'src/app-http/app-http.service';

@Module({
  providers: [CityService, AppHttpService],
  exports: [CityService],
})
export class CityModule {}

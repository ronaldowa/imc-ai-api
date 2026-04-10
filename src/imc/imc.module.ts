import { Module } from '@nestjs/common';
import { ImcController } from './imc.controller';
import { ImcService } from './imc.service';
import { IaService } from '../ia/ia.service';

@Module({
  controllers: [ImcController],
  providers: [ImcService, IaService],
})
export class ImcModule {}
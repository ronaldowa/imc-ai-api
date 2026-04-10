import { Body, Controller, Post } from '@nestjs/common';
import { ImcService } from './imc.service';
import { IaService } from '../ia/ia.service';
import { ImcRequestDto } from './dto/imc-request.dto';

@Controller('imc')
export class ImcController {

  constructor(
    private readonly imcService: ImcService,
    private readonly iaService: IaService
  ) {}

  @Post()
  async calcular(@Body() body: ImcRequestDto) {

    const imc = this.imcService.calcularIMC(body.peso, body.altura);
    const classificacao = this.imcService.classificar(imc);

    const relatorio = await this.iaService.gerarRelatorio(
      body.peso,
      body.altura,
      imc,
      classificacao
    );

    return {
      imc,
      classificacao,
      relatorioIA: relatorio
    };
  }
}
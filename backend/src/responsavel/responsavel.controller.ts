import { Controller, Get, Req } from '@nestjs/common';
import { ResponsavelService } from './responsavel.service';

@Controller('responsavel')
export class ResponsavelController {
  constructor(private readonly responsavelService: ResponsavelService) {}

  @Get('filhos')
  async listarFilhos(@Req() req: any) {
    const responsavelId = 1;
    return this.responsavelService.findFilhoByResponsavelId(responsavelId);
  }
}

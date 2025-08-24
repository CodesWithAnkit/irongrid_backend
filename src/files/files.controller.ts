import { Controller, Get } from '@nestjs/common';

@Controller('files')
export class FilesController {
  @Get('health')
  health() {
    return { ok: true };
  }
}

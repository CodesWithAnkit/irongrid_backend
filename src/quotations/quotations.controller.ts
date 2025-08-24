import { Controller, Get } from '@nestjs/common';

@Controller('quotations')
export class QuotationsController {
  @Get()
  getHello() {
    return { message: 'Quotations endpoint scaffold' };
  }
}

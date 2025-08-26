import { Module } from '@nestjs/common';
import { QuotationsController } from './quotations.controller';
import { QuotationsService } from './quotations.service';
import { QuotationConfigService } from './quotation-config.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [NotificationsModule],
  controllers: [QuotationsController],
  providers: [QuotationsService, QuotationConfigService, PrismaService],
  exports: [QuotationsService],
})
export class QuotationsModule {}

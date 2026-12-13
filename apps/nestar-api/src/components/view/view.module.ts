/**
 * ─────────────────────────────────────────────────────────────────
 *  👁  VIEW MODULE — ko'rishlar soni
 * ─────────────────────────────────────────────────────────────────
 *  ⏳ Holat : bo'sh "skelet" — hozircha faqat ComponentsModule'ga ulangan
 *  🔜 Keyin : kim nimani ko'rganini yozish, ko'rishlar sonini hisoblash
 */

import { Module } from '@nestjs/common';
import { ViewService } from './view.service';
import { MongooseModule } from '@nestjs/mongoose';
import ViewSchema from '../../schemas/View.model';

@Module({
  imports: [MongooseModule.forFeature([{ name: 'View', schema: ViewSchema }])],
  providers: [ViewService],
  exports: [ViewService],
})
export class ViewModule {}

/**
 * ════════════════════════════════════════════════════════════════════
 *  👤 MEMBER MODULE — a'zolar (foydalanuvchilar) bo'limi
 * ════════════════════════════════════════════════════════════════════
 *
 *  Bu modul 3 ta qismni bitta zanjirga ulaydi:
 *
 *   ┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
 *   │  MemberResolver  │ ──▶ │  MemberService   │ ──▶ │ Member (MongoDB) │
 *   │     "eshik"      │     │      "miya"      │     │     "ombor"      │
 *   └──────────────────┘     └──────────────────┘     └──────────────────┘
 *    GraphQL so'rovni         Biznes logika            Ma'lumot saqlanadigan
 *    qabul qiladi             shu yerda yoziladi       joy ("members")
 *
 *  📌 Bu fayl — "yig'uvchi": o'zi ish qilmaydi, faqat qismlarni ro'yxatdan o'tkazadi.
 */

import { Module } from '@nestjs/common';
import { MemberResolver } from './member.resolver';
import { MemberService } from './member.service';
import MemberSchema from '../../schemas/Member.model';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import { ViewModule } from '../view/view.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Member', schema: MemberSchema }]),
    AuthModule,
    ViewModule,
  ],
  providers: [MemberResolver, MemberService],
  exports: [MemberService],
})
export class MemberModule {}

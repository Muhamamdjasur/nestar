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

@Module({
  imports: [
    // 🗄  "Member" modelini SHU modul uchun ro'yxatdan o'tkazamiz:
    //     • name: 'Member'  → model kaliti (nomi).
    //                         Service'dagi @InjectModel('Member') bilan
    //                         AYNAN BIR XIL bo'lishi SHART! ⚠️
    //     • schema          → schemas/Member.model.ts dagi maydon qoidalari
    //     • MongoDB'dagi kolleksiya → "members" (schema ichida berilgan)
    MongooseModule.forFeature([{ name: 'Member', schema: MemberSchema }])
  ],
  // ⚙️  providers → Nest bu klasslardan obyekt yaratadi va kerakli joyga
  //     o'zi "uzatadi" (Dependency Injection).
  //     ❗ Resolver shu ro'yxatda bo'lmasa, GraphQL uni ko'rmaydi —
  //        signup / login / ... API'da umuman chiqmaydi.
  providers: [MemberResolver, MemberService]
})
export class MemberModule {}

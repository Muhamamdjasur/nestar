/**
 * ─────────────────────────────────────────────────────────────────
 *  🔐 AUTH MODULE — autentifikatsiya ("sen kimsan?" tekshiruvi)
 * ─────────────────────────────────────────────────────────────────
 *  ⏳ Holat : bo'sh "skelet" — hozircha faqat ComponentsModule'ga ulangan
 *  🔜 Keyin : token yaratish / tekshirish, parolni hash qilish
 */

import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';

@Module({
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}

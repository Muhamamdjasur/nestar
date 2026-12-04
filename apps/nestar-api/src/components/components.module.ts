/**
 * ════════════════════════════════════════════════════════════════════
 *  📦 COMPONENTS MODULE — loyihadagi barcha bo'limlarning "markazi"
 * ════════════════════════════════════════════════════════════════════
 *
 *  🎯 Vazifasi:
 *     Har bir bo'limni (member, property, like ...) shu yerga yig'ib,
 *     AppModule'ga BITTA modul qilib uzatish.
 *
 *  🗺  Kim kimni chaqiradi (ierarxiya):
 *
 *     main.ts
 *       └── AppModule                 → GraphQL + Config + Database
 *             └── ComponentsModule    ◀── 📍 SIZ SHU YERDASIZ
 *                   ├── MemberModule        ✅ ishlayapti (resolver + service + schema)
 *                   ├── AuthModule          ⏳ hozircha bo'sh "skelet"
 *                   ├── PropertyModule      ⏳ hozircha bo'sh "skelet"
 *                   ├── BoardArticleModule  ⏳ hozircha bo'sh "skelet"
 *                   ├── LikeModule          ⏳ hozircha bo'sh "skelet"
 *                   ├── ViewModule          ⏳ hozircha bo'sh "skelet"
 *                   ├── CommentModule       ⏳ hozircha bo'sh "skelet"
 *                   └── FollowModule        ⏳ hozircha bo'sh "skelet"
 *
 *  💡 Nega bunday qildik?
 *     AppModule toza va qisqa qoladi. Yangi bo'lim kerak bo'lsa —
 *     faqat SHU faylga 1 qator qo'shamiz, AppModule'ga umuman tegmaymiz.
 */

import { Module } from '@nestjs/common';
import { MemberModule } from './member/member.module';
import { PropertyModule } from './property/property.module';
import { AuthModule } from './auth/auth.module';
import { CommentModule } from './comment/comment.module';
import { LikeModule } from './like/like.module';
import { ViewModule } from './view/view.module';
import { FollowModule } from './follow/follow.module';
import { BoardArticleModule } from './board-article/board-article.module';

// ─── Qoida: har bir bo'lim o'z papkasida → ./<nom>/<nom>.module.ts ───────────
// ─── imports: [...] → Nest shu ro'yxatdagi modullarni ishga tushiradi ─────────
//     (Tartib muhim emas — Nest bog'liqliklarni o'zi aniqlab oladi)
@Module({
  imports: [
    MemberModule, 
    AuthModule, 
    PropertyModule, 
    BoardArticleModule,
    LikeModule, 
    ViewModule, 
    CommentModule, 
    FollowModule, 
  ],
})
export class ComponentsModule {}

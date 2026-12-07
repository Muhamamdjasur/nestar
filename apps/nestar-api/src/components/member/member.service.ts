/**
 * ════════════════════════════════════════════════════════════════════
 *  🧠 MEMBER SERVICE — biznes logika ("miya")
 * ════════════════════════════════════════════════════════════════════
 *
 *  Resolver  → "NIMA qilish kerak"ni aytadi
 *  Service   → "QANDAY qilish"ni biladi va bajaradi
 *  Bazaga (MongoDB) faqat Service murojaat qiladi — Resolver hech qachon!
 *
 *  📍 Hozirgi holat:
 *     ✅ signup       → MongoDB'ga yangi member yozadi
 *     ✅ login        → member'ni topadi, statusi va parolini tekshiradi
 *     ⏳ updateMember, getMember → hali "stub" (faqat matn qaytaradi)
 *  🔜 Keyingi qadam: parolni hash qilish + token berish (pastdagi TODO'lar)
 */

import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Member } from '../../libs/dto/member/member';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input';
import { Message } from '../../libs/enums/common.enum';
import { MemberStatus } from '../../libs/enums/member.enum';

// @Injectable() → "bu klassni boshqa joyga inject qilsa bo'ladi" degan belgi.
//                 Shu tufayli Resolver constructor'da uni qabul qila oladi.
@Injectable()
export class MemberService {
  // 🗄  @InjectModel('Member') → MemberModule'dagi forFeature'da
  //     ro'yxatdan o'tgan 'Member' modelini shu yerga olib keladi.
  //     memberModel orqali: .create()  .findOne()  .findByIdAndUpdate() ...
  //     Model<Member> → TypeScript endi maydonlarni taniydi (response.memberStatus ...)
 constructor(@InjectModel('Member') private readonly memberModel: Model<Member>) {}



  // ─────────────────────────────────────────────────────────────────────
  //  ✍️  SIGNUP — yangi a'zoni bazaga yozish
  // ─────────────────────────────────────────────────────────────────────
  //  1. memberModel.create(input) → "members" kolleksiyasiga yangi hujjat
  //     (input'da yo'q maydonlar schema'dagi default qiymatni oladi: USER, ACTIVE, 0 ...)
  //  2. Xato bo'lsa (masalan: nick yoki telefon band — unique) → BadRequestException
  //     (Resolver'dagi catch uni yana o'rab, client'ga 500 qilib beradi)
  //  3. Yaratilgan member'ni qaytaradi
  //  ⏳ TODO: hozircha parol OCHIQ holda saqlanadi — hash qilish hali qilinmagan
  public async signup(input: MemberInput): Promise<Member> {
    // TODO: Hash Password
    
    
    try {
        const result = await this.memberModel.create(input);
        // TODO: Authentication via TOKEN
        return result
    } catch (err) {
        console.log('Error, Service.model:', err);
        throw new BadRequestException(err);
    }
    
  }

  // ─────────────────────────────────────────────────────────────────────
  //  🔑  LOGIN — tizimga kirish (3 bosqichli tekshiruv)
  // ─────────────────────────────────────────────────────────────────────
  //  1️⃣  memberNick bo'yicha member'ni qidiradi
  //      .select('+memberPassword') → schema'da parol yashirin (select: false),
  //                                   "+" bilan uni majburan olib kelamiz
  //      .exec()                    → so'rovni ishga tushirib, Promise qaytaradi
  //  2️⃣  Statusni tekshiradi:
  //      topilmadi yoki DELETE  → ❌ NO_MEMBER_NICK  (o'chirilgan = yo'q deb hisoblanadi)
  //      BLOCK                  → ❌ BLOCK_MEMBER
  //  3️⃣  Parolni solishtiradi    → ❌ mos kelmasa WRONG_PASSWORD
  //  ✅  Hammasi joyida → member'ni qaytaradi
  public async login(input: LoginInput): Promise<Member> {
    const { memberNick, memberPassword } = input;
    const response = await this.memberModel
    .findOne({ memberNick: memberNick })
    .select('+memberPassword')
    .exec();
    if (!response || response.memberStatus === MemberStatus.DELETE) { 
        throw new InternalServerErrorException(Message.NO_MEMBER_NICK);
    } else if(response.memberStatus === MemberStatus.BLOCK) {
        throw new InternalServerErrorException(Message.BLOCK_MEMBER);
    }


    // TODO: Compare Passwords
    const isMatch = memberPassword === response.memberPassword;
    if(!isMatch) throw new InternalServerErrorException(Message.WRONG_PASSWORD);
    return response;
  }

  // 🛠  UPDATE       → 🔜 a'zo ma'lumotlarini bazada yangilaydi
  public async updateMember(): Promise<string> {
    return 'updateMember executed!';
  }

  // 🔍  GET MEMBER   → 🔜 a'zoni bazadan topib qaytaradi
  public async getMember(): Promise<string> {
    return 'getMember executed!';
  }
}
/**
 * ════════════════════════════════════════════════════════════════════
 *  🧠 MEMBER SERVICE — biznes logika ("miya")
 * ════════════════════════════════════════════════════════════════════
 *
 *  Resolver  → "NIMA qilish kerak"ni aytadi
 *  Service   → "QANDAY qilish"ni biladi va bajaradi
 *  Bazaga (MongoDB) faqat Service murojaat qiladi — Resolver hech qachon!
 *
 *  📍 Hozirgi holat: metodlar vaqtincha "stub" — faqat matn qaytaradi.
 *     Maqsad: Client → Resolver → Service zanjiri ishlayotganini tekshirish.
 *  🔜 Keyingi qadam: memberModel orqali haqiqiy bazaga yozish / o'qish.
 */

import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Member } from '../../libs/dto/member/member';
import { MemberInput } from '../../libs/dto/member/member.input';

// @Injectable() → "bu klassni boshqa joyga inject qilsa bo'ladi" degan belgi.
//                 Shu tufayli Resolver constructor'da uni qabul qila oladi.
@Injectable()
export class MemberService {
  // 🗄  @InjectModel('Member') → MemberModule'dagi forFeature'da
  //     ro'yxatdan o'tgan 'Member' modelini shu yerga olib keladi.
  //     memberModel orqali keyin: .create()  .findOne()  .findByIdAndUpdate() ...
  //     Model<null> → hozircha vaqtincha tip; keyin Member tipi bilan almashtiriladi.
 constructor(@InjectModel('Member') private readonly memberModel: Model<Member>) {}



  // ✍️  SIGNUP       → 🔜 yangi a'zoni bazaga saqlaydi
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

  // 🔑  LOGIN        → 🔜 a'zoni topib, parolini tekshiradi
  public async login(): Promise<string> {
    return 'login executed!';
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
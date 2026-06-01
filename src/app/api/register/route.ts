import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

const MAX_SLOTS = 300;

export async function POST(request: Request) {
  try {
    // 1. ตรวจสอบจำนวนสิทธิ์
    const { count, error: countError } = await supabase
      .from('registrations')
      .select('*', { count: 'exact', head: true });
      
    if (countError) {
      console.error("Count Error:", countError);
      throw countError;
    }
    
    if ((count || 0) >= MAX_SLOTS) {
      return NextResponse.json({ error: 'FULL', message: 'สิทธิ์ลงทะเบียนครบ 300 สิทธิ์แล้ว' }, { status: 400 });
    }

    const body = await request.json();
    const { firstName, lastName, nickname, phone, email } = body;

    // ตรวจสอบข้อมูลเบื้องต้น
    if (!firstName || !lastName || !phone || !email) {
      return NextResponse.json({ error: 'VALIDATION_ERROR', message: 'กรุณากรอกข้อมูลให้ครบถ้วน' }, { status: 400 });
    }

    // 2. ป้องกัน ชื่อ-นามสกุล ซ้ำกัน
    const { data: existingName } = await supabase
      .from('registrations')
      .select('id')
      .ilike('first_name', firstName.trim())
      .ilike('last_name', lastName.trim())
      .maybeSingle();
      
    if (existingName) {
      return NextResponse.json({ error: 'NAME_EXISTS', message: 'ชื่อและนามสกุลนี้ถูกใช้ลงทะเบียนไปแล้ว' }, { status: 400 });
    }

    // 3. จำกัด 1 คำตอบต่อ 1 อีเมล
    const { data: existingEmail } = await supabase
      .from('registrations')
      .select('id')
      .ilike('email', email.trim())
      .maybeSingle();
      
    if (existingEmail) {
      return NextResponse.json({ error: 'EMAIL_EXISTS', message: 'อีเมลนี้ถูกใช้ลงทะเบียนไปแล้ว' }, { status: 400 });
    }

    // 4. บันทึกข้อมูลลง Supabase Database
    const { data: newEntry, error: insertError } = await supabase
      .from('registrations')
      .insert([
        {
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          nickname: nickname ? nickname.trim() : '',
          phone: phone.trim(),
          email: email.trim(),
          status: 'มีสิทธิ์' // สถานะเริ่มต้นที่ผู้ใช้ต้องการ
        }
      ])
      .select()
      .single();

    if (insertError) {
      console.error("Supabase Insert Error:", insertError);
      // ตรวจจับ Error กรณี Email ซ้ำที่ระดับ Database Constraint (ถ้ามี)
      if (insertError.code === '23505') { 
        return NextResponse.json({ error: 'EMAIL_EXISTS', message: 'อีเมลนี้ถูกใช้ลงทะเบียนไปแล้ว' }, { status: 400 });
      }
      throw insertError;
    }
    
    console.log(`✅ [ลงทะเบียนสำเร็จ Database] คุณ ${firstName} ${lastName} (${email})`);

    return NextResponse.json({ success: true, entryId: newEntry.id }, { status: 201 });
  } catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json({ error: 'SERVER_ERROR', message: 'เกิดข้อผิดพลาดในระบบฐานข้อมูล' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const { count, error } = await supabase
      .from('registrations')
      .select('*', { count: 'exact', head: true });
      
    if (error) {
      console.error("Supabase GET Error:", error);
      throw error;
    }
      
    const registered = count || 0;
    
    return NextResponse.json({
      totalSlots: MAX_SLOTS,
      registered: registered,
      remaining: Math.max(0, MAX_SLOTS - registered)
    });
  } catch (error) {
    return NextResponse.json({ error: 'SERVER_ERROR', message: 'ไม่สามารถดึงข้อมูลสิทธิ์คงเหลือได้' }, { status: 500 });
  }
}

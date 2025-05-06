import Link from "next/link";
import type { ReactNode } from "react";

interface CategorySectionProps {
  title: string;
  exploreLink?: string;
  children: ReactNode;
}

/**
 * คอมโพเนนต์ React แบบฟังก์ชันที่ใช้แสดงส่วนหมวดหมู่ (Category Section) พร้อมด้วยหัวข้อ ลิงก์ "Explore" (ถ้ามี) 
 * และเนื้อหาภายใน โดยใช้คลาส Tailwind CSS สำหรับการตกแต่ง
 *
 * คลาส Tailwind CSS ที่ใช้:
 * - `mb-8`: เพิ่มระยะห่างด้านล่าง 2rem ให้กับคอนเทนเนอร์ภายนอก
 * - `flex`: ใช้ Flexbox สำหรับจัดเลย์เอาต์ของหัวข้อและลิงก์ "Explore"
 * - `items-center`: จัดแนวเนื้อหาใน Flexbox ให้อยู่กึ่งกลางในแนวตั้ง
 * - `justify-between`: กระจายพื้นที่ระหว่างหัวข้อและลิงก์ "Explore"
 * - `mb-2`: เพิ่มระยะห่างด้านล่าง 0.5rem ให้กับคอนเทนเนอร์ของหัวข้อและลิงก์
 * - `font-kanit`: ใช้ฟอนต์ "Kanit" กับหัวข้อ (คลาสฟอนต์แบบกำหนดเอง)
 * - `font-medium`: กำหนดน้ำหนักฟอนต์ระดับกลางให้กับหัวข้อและลิงก์ "Explore"
 * - `text-lg`: กำหนดขนาดฟอนต์ของหัวข้อให้ใหญ่ (1.125rem)
 * - `text-zinc-800`: กำหนดสีข้อความของหัวข้อเป็นสีเทาเข้ม
 * - `uppercase`: แปลงข้อความหัวข้อให้เป็นตัวพิมพ์ใหญ่
 * - `tracking-wide`: เพิ่มระยะห่างระหว่างตัวอักษรในหัวข้อ
 * - `text-sm`: กำหนดขนาดฟอนต์ของลิงก์ "Explore" ให้เล็ก (0.875rem)
 * - `text-zinc-500`: กำหนดสีข้อความของลิงก์ "Explore" เป็นสีเทาอ่อน
 * - `hover:text-zinc-800`: เปลี่ยนสีข้อความของลิงก์ "Explore" เป็นสีเทาเข้มเมื่อชี้เมาส์
 * - `font-medium`: ยืนยันน้ำหนักฟอนต์ระดับกลางให้กับลิงก์ "Explore"
 * - `flex items-center gap-1`: จัดเรียงข้อความและไอคอนของลิงก์ "Explore" ในแนวนอนพร้อมระยะห่างเล็กน้อย
 * - `transition-colors`: เพิ่มเอฟเฟกต์การเปลี่ยนสีแบบนุ่มนวลเมื่อชี้เมาส์
 * - `bg-white`: กำหนดสีพื้นหลังของคอนเทนเนอร์เนื้อหาเป็นสีขาว
 * - `rounded-md`: กำหนดมุมโค้งระดับกลางให้กับคอนเทนเนอร์เนื้อหา
 * - `shadow-sm`: เพิ่มเงาเล็กน้อยให้กับคอนเทนเนอร์เนื้อหาเพื่อเพิ่มมิติ
 * - `border`: เพิ่มเส้นขอบให้กับคอนเทนเนอร์เนื้อหา
 * - `overflow-hidden`: ป้องกันไม่ให้เนื้อหาภายในล้นออกจากคอนเทนเนอร์
 *
 * @param {CategorySectionProps} props - พร็อพสำหรับคอมโพเนนต์
 * @param {string} props.title - หัวข้อของส่วนหมวดหมู่
 * @param {string} [props.exploreLink] - ลิงก์สำหรับสำรวจเนื้อหาเพิ่มเติม (ถ้ามี)
 * @param {React.ReactNode} props.children - องค์ประกอบลูกที่จะแสดงภายในส่วนนี้
 * @returns {JSX.Element} คอมโพเนนต์ส่วนหมวดหมู่ที่เรนเดอร์แล้ว
 */
export default function CategorySection({ title, exploreLink, children }: CategorySectionProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-kanit font-medium text-lg text-muted-foreground uppercase tracking-wide">
          {title}
        </h3>
        {exploreLink && (
          <Link href={exploreLink} className="text-sm text-muted-foreground hover:text-primary font-medium flex items-center gap-1 transition-colors">
            Explore
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </Link>
        )}
      </div>
      <div className="bg-background rounded-md shadow-sm border overflow-hidden">
        {children}
      </div>
    </div>
  );
}

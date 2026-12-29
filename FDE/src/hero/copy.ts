// Words of the home hero in all six languages. English is the source. One made-up order, seen by four departments.
import type { Lang } from "../i18n";

const en = {
  title: ["Your data is everywhere.", "We connect it."],
  lead: "Every department has its own files and software. We build one system on top of all of it that finds what belongs together and shows you the next step.",
  steps: [
    { name: "Data", say: "Your company runs on files and systems: Excel, PDF, JSON, ERP, LINE and more." },
    { name: "Departments", say: "Each department keeps its own, so nobody sees the whole picture." },
    { name: "Connection", say: "Our system goes through every department and finds what belongs together." },
    { name: "Company", say: "The four departments become one company, and everything in it is connected." },
    { name: "Result", say: "One clear page: the problem, the options and the next step. You approve it." },
  ],
  company: "Your company",
  found: [
    { name: "Sales", fact: "Order 2041 is due on Friday" },
    { name: "Stock", fact: "60 units here, 100 needed" },
    { name: "Buying", fact: "Supplier B can deliver Thursday" },
    { name: "Finance", fact: "There is budget for 40 more" },
  ],
  page: {
    title: "Order 2041", from: "12 sources, 4 departments", late: "Will be late", safe: "On time",
    chart: "Units for this order", need: "100 needed", have: "60 now", days: ["Tue", "Wed", "Thu", "Fri"],
    options: [{ name: "Supplier A", when: "Monday", note: "Too late" }, { name: "Supplier B", when: "Thursday", note: "Best" }],
    fix: "Order 40 units from Supplier B", why: "They arrive one day before the order ships", approve: "Approve", approved: "Approved",
  },
};
type HeroCopy = typeof en;

const th: HeroCopy = {
  title: ["ข้อมูลของคุณกระจายอยู่ทุกที่", "เราเชื่อมให้ถึงกัน"],
  lead: "แต่ละแผนกมีไฟล์และโปรแกรมของตัวเอง เราสร้างระบบเดียวที่ทำงานบนทุกอย่างที่คุณมี หาข้อมูลที่เกี่ยวข้องกัน แล้วบอกคุณว่าควรทำอะไรต่อ",
  steps: [
    { name: "ข้อมูล", say: "บริษัทของคุณทำงานด้วยไฟล์และระบบมากมาย ทั้ง Excel, PDF, JSON, ERP, LINE และอื่นๆ" },
    { name: "แผนก", say: "แต่ละแผนกเก็บข้อมูลของตัวเอง จึงไม่มีใครเห็นภาพรวม" },
    { name: "เชื่อมต่อ", say: "ระบบของเราไล่ดูทุกแผนก แล้วหาข้อมูลที่เกี่ยวข้องกัน" },
    { name: "บริษัท", say: "ทั้งสี่แผนกรวมเป็นบริษัทเดียว และทุกอย่างเชื่อมถึงกัน" },
    { name: "ผลลัพธ์", say: "ครบในหน้าเดียว ทั้งปัญหา ทางเลือก และสิ่งที่ควรทำต่อ โดยคุณเป็นคนอนุมัติ" },
  ],
  company: "บริษัทของคุณ",
  found: [
    { name: "ฝ่ายขาย", fact: "ออเดอร์ 2041 ต้องส่งวันศุกร์" },
    { name: "สต็อก", fact: "มี 60 ชิ้น ต้องใช้ 100 ชิ้น" },
    { name: "จัดซื้อ", fact: "ซัพพลายเออร์ B ส่งได้วันพฤหัสฯ" },
    { name: "การเงิน", fact: "มีงบซื้อเพิ่มอีก 40 ชิ้น" },
  ],
  page: {
    title: "ออเดอร์ 2041", from: "12 แหล่งข้อมูล 4 แผนก", late: "จะส่งช้า", safe: "ส่งทันเวลา",
    chart: "จำนวนชิ้นสำหรับออเดอร์นี้", need: "ต้องใช้ 100", have: "ตอนนี้มี 60", days: ["อ.", "พ.", "พฤ.", "ศ."],
    options: [{ name: "ซัพพลายเออร์ A", when: "จันทร์", note: "ช้าไป" }, { name: "ซัพพลายเออร์ B", when: "พฤหัสฯ", note: "ดีที่สุด" }],
    fix: "สั่ง 40 ชิ้นจากซัพพลายเออร์ B", why: "ของมาถึงก่อนวันส่งออเดอร์หนึ่งวัน", approve: "อนุมัติ", approved: "อนุมัติแล้ว",
  },
};

const zhHans: HeroCopy = {
  title: ["您的数据散落各处，", "我们把它连起来。"],
  lead: "每个部门都有自己的文件和软件。我们在这一切之上搭建一个系统，找出彼此相关的信息，告诉您下一步该做什么。",
  steps: [
    { name: "数据", say: "您的公司靠各种文件和系统运转：Excel、PDF、JSON、ERP、LINE 等等。" },
    { name: "部门", say: "每个部门各管各的，没有人看得到全貌。" },
    { name: "连接", say: "我们的系统走遍每个部门，找出彼此相关的信息。" },
    { name: "公司", say: "四个部门合成一家公司，里面的一切都连在一起。" },
    { name: "结果", say: "一页看清问题、选项和下一步，由您来批准。" },
  ],
  company: "您的公司",
  found: [
    { name: "销售", fact: "订单 2041 周五交货" },
    { name: "库存", fact: "现有 60 件，需要 100 件" },
    { name: "采购", fact: "供应商 B 周四能到货" },
    { name: "财务", fact: "预算够再买 40 件" },
  ],
  page: {
    title: "订单 2041", from: "12 个数据来源，4 个部门", late: "将会延误", safe: "准时交货",
    chart: "这张订单的件数", need: "需要 100", have: "现有 60", days: ["周二", "周三", "周四", "周五"],
    options: [{ name: "供应商 A", when: "周一", note: "太晚" }, { name: "供应商 B", when: "周四", note: "最佳" }],
    fix: "向供应商 B 订购 40 件", why: "比订单发货早一天到", approve: "批准", approved: "已批准",
  },
};

const zhHant: HeroCopy = {
  title: ["您的資料散落各處，", "我們把它串起來。"],
  lead: "每個部門都有自己的檔案和軟體。我們在這一切之上打造一套系統，找出彼此相關的資訊，告訴您下一步該做什麼。",
  steps: [
    { name: "資料", say: "您的公司靠各種檔案和系統運作：Excel、PDF、JSON、ERP、LINE 等等。" },
    { name: "部門", say: "每個部門各管各的，沒有人看得到全貌。" },
    { name: "連接", say: "我們的系統走遍每個部門，找出彼此相關的資訊。" },
    { name: "公司", say: "四個部門合成一家公司，裡面的一切都連在一起。" },
    { name: "結果", say: "一頁看清問題、選項和下一步，由您來核准。" },
  ],
  company: "您的公司",
  found: [
    { name: "銷售", fact: "訂單 2041 週五交貨" },
    { name: "庫存", fact: "現有 60 件，需要 100 件" },
    { name: "採購", fact: "供應商 B 週四能到貨" },
    { name: "財務", fact: "預算夠再買 40 件" },
  ],
  page: {
    title: "訂單 2041", from: "12 個資料來源，4 個部門", late: "將會延誤", safe: "準時交貨",
    chart: "這張訂單的件數", need: "需要 100", have: "現有 60", days: ["週二", "週三", "週四", "週五"],
    options: [{ name: "供應商 A", when: "週一", note: "太晚" }, { name: "供應商 B", when: "週四", note: "最佳" }],
    fix: "向供應商 B 訂購 40 件", why: "比訂單出貨早一天到", approve: "核准", approved: "已核准",
  },
};

const ms: HeroCopy = {
  title: ["Data anda di merata tempat.", "Kami hubungkannya."],
  lead: "Setiap jabatan ada fail dan perisian sendiri. Kami membina satu sistem di atas semuanya yang mencari maklumat berkaitan dan menunjukkan langkah seterusnya.",
  steps: [
    { name: "Data", say: "Syarikat anda bergantung pada fail dan sistem: Excel, PDF, JSON, ERP, LINE dan banyak lagi." },
    { name: "Jabatan", say: "Setiap jabatan menyimpan datanya sendiri, jadi tiada siapa nampak gambaran penuh." },
    { name: "Hubungan", say: "Sistem kami meneliti setiap jabatan dan mencari maklumat yang berkaitan." },
    { name: "Syarikat", say: "Empat jabatan menjadi satu syarikat, dan semua di dalamnya terhubung." },
    { name: "Hasil", say: "Satu halaman yang jelas: masalah, pilihan dan langkah seterusnya. Anda yang meluluskannya." },
  ],
  company: "Syarikat anda",
  found: [
    { name: "Jualan", fact: "Pesanan 2041 perlu dihantar Jumaat" },
    { name: "Stok", fact: "Ada 60 unit, perlu 100" },
    { name: "Pembelian", fact: "Pembekal B boleh hantar Khamis" },
    { name: "Kewangan", fact: "Bajet cukup untuk 40 lagi" },
  ],
  page: {
    title: "Pesanan 2041", from: "12 sumber, 4 jabatan", late: "Akan lewat", safe: "Tepat masa",
    chart: "Unit untuk pesanan ini", need: "Perlu 100", have: "Kini 60", days: ["Sel", "Rab", "Kha", "Jum"],
    options: [{ name: "Pembekal A", when: "Isnin", note: "Lewat" }, { name: "Pembekal B", when: "Khamis", note: "Terbaik" }],
    fix: "Pesan 40 unit daripada Pembekal B", why: "Tiba sehari sebelum pesanan dihantar", approve: "Luluskan", approved: "Diluluskan",
  },
};

const vi: HeroCopy = {
  title: ["Dữ liệu của bạn nằm khắp nơi.", "Chúng tôi kết nối lại."],
  lead: "Mỗi phòng ban có tệp và phần mềm riêng. Chúng tôi xây một hệ thống bên trên tất cả, tìm ra những gì liên quan với nhau và chỉ cho bạn bước tiếp theo.",
  steps: [
    { name: "Dữ liệu", say: "Công ty bạn vận hành bằng tệp và hệ thống: Excel, PDF, JSON, ERP, LINE và nhiều hơn nữa." },
    { name: "Phòng ban", say: "Mỗi phòng ban giữ dữ liệu riêng, nên không ai thấy được toàn cảnh." },
    { name: "Kết nối", say: "Hệ thống của chúng tôi đi qua từng phòng ban và tìm ra những gì liên quan với nhau." },
    { name: "Công ty", say: "Bốn phòng ban trở thành một công ty, và mọi thứ bên trong đều được kết nối." },
    { name: "Kết quả", say: "Một trang rõ ràng: vấn đề, các lựa chọn và bước tiếp theo. Bạn là người duyệt." },
  ],
  company: "Công ty của bạn",
  found: [
    { name: "Bán hàng", fact: "Đơn 2041 phải giao thứ Sáu" },
    { name: "Tồn kho", fact: "Có 60 cái, cần 100 cái" },
    { name: "Mua hàng", fact: "Nhà cung cấp B giao được thứ Năm" },
    { name: "Tài chính", fact: "Đủ ngân sách mua thêm 40 cái" },
  ],
  page: {
    title: "Đơn hàng 2041", from: "12 nguồn, 4 phòng ban", late: "Sẽ trễ", safe: "Đúng hạn",
    chart: "Số lượng cho đơn này", need: "Cần 100", have: "Hiện có 60", days: ["T3", "T4", "T5", "T6"],
    options: [{ name: "NCC A", when: "Thứ Hai", note: "Quá trễ" }, { name: "NCC B", when: "Thứ Năm", note: "Tốt nhất" }],
    fix: "Đặt 40 cái từ Nhà cung cấp B", why: "Hàng về trước ngày giao đơn một ngày", approve: "Duyệt", approved: "Đã duyệt",
  },
};

export const heroCopy: Record<Lang, HeroCopy> = { en, th, "zh-Hans": zhHans, "zh-Hant": zhHant, ms, vi };
// File kinds behind each fact, the same in every language. They match the ones that light up in the scene.
export const FROM = [["CRM", "EML", "PDF"], ["ERP", "CSV", "WMS"], ["JSON", "LINE", "XLSX"], ["BANK", "SQL", "XML"]];

// Builds ARENA-CBAM-GL-01 Rev0 — CBAM default -> actual values guideline (bilingual EN/VN).
// Usage: node build_gl01.js <be.json> <out.docx>
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType,
  HeadingLevel, ShadingType, Header, Footer, PageNumber, BorderStyle, LevelFormat, TableLayoutType,
  PageOrientation,
} = require('docx');

const NAVY = '151F37', CORAL = 'DC5733', BLUE = '006293', GREY = 'F2F4F7';
const FONT = 'Arial';
const be = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const OUT = process.argv[3];
const W = 9638; // A4 portrait, 2 cm margins

const en = (t, o = {}) => new TextRun({ text: t, font: FONT, size: o.size || 20, bold: o.bold, color: o.color || '000000' });
const vn = (t, o = {}) => new TextRun({ text: t, font: FONT, size: o.size || 18, italics: true, color: BLUE });

function bi(e, v, o = {}) {
  return [
    new Paragraph({ children: [en(e, o)], spacing: { after: 0 }, ...(o.bullet ? { numbering: { reference: 'b', level: 0 } } : {}) }),
    new Paragraph({ children: [vn(v, o)], spacing: { after: 120 }, ...(o.bullet ? { indent: { left: 720 } } : {}) }),
  ];
}
function h(level, e, v) {
  const size = level === 1 ? 26 : 22;
  return [
    new Paragraph({ heading: level === 1 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2, spacing: { before: 240, after: 0 }, keepNext: true,
      children: [new TextRun({ text: e, font: FONT, size, bold: true, color: NAVY })] }),
    new Paragraph({ keepNext: true, spacing: { after: 120 }, children: [new TextRun({ text: v, font: FONT, size: size - 4, italics: true, color: BLUE })] }),
  ];
}
function cell(e, v, w, o = {}) {
  const kids = [new Paragraph({ children: [en(e, { size: 17, bold: o.head, color: o.head ? 'FFFFFF' : (o.color || '000000') })] })];
  if (v) kids.push(new Paragraph({ children: [new TextRun({ text: v, font: FONT, size: 15, italics: true, color: o.head ? 'DDE6F0' : BLUE })] }));
  return new TableCell({ width: { size: w, type: WidthType.DXA }, children: kids,
    shading: o.head ? { type: ShadingType.CLEAR, fill: NAVY, color: 'auto' } : (o.fill ? { type: ShadingType.CLEAR, fill: o.fill, color: 'auto' } : undefined),
    margins: { top: 50, bottom: 50, left: 80, right: 80 } });
}
function table(widths, head, rows) {
  const sum = widths.reduce((a, b) => a + b, 0);
  if (sum !== W) throw new Error('table width ' + sum);
  const b = { style: BorderStyle.SINGLE, size: 4, color: 'B7C0CC' };
  return new Table({
    width: { size: W, type: WidthType.DXA }, columnWidths: widths, layout: TableLayoutType.FIXED,
    borders: { top: b, bottom: b, left: b, right: b, insideHorizontal: b, insideVertical: b },
    rows: [
      new TableRow({ tableHeader: true, children: head.map((x, i) => cell(x[0], x[1], widths[i], { head: true })) }),
      ...rows.map((r, ri) => new TableRow({ children: r.map((x, i) => cell(x[0], x[1], widths[i], { fill: ri % 2 ? GREY : undefined, color: x[2] })) })),
    ],
  });
}
const gap = () => new Paragraph({ children: [], spacing: { after: 120 } });

// ---------- content ----------
const c = [];
c.push(new Paragraph({ spacing: { after: 0 }, children: [new TextRun({ text: 'ARENA-CBAM-GL-01 · Rev0 · 26 Nov 2026 · DRAFT for Ally review', font: FONT, size: 18, color: CORAL, bold: true })] }));
c.push(new Paragraph({ spacing: { before: 120, after: 0 }, children: [new TextRun({ text: 'CBAM — moving from default values to actual values', font: FONT, size: 36, bold: true, color: NAVY })] }));
c.push(new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: 'CBAM — Chuyển từ giá trị mặc định sang giá trị thực tế', font: FONT, size: 28, italics: true, color: BLUE })] }));
c.push(...bi('Prepared by: IQA, A.R.E.N.A. Vietnam · Users: QS team, suppliers, Ally CBAM declarants · Basis: Reg. (EU) 2023/956 as amended by Reg. (EU) 2025/2083; IR (EU) 2025/2621 as corrected by IR (EU) 2026/1740; IR (EU) 2025/2620; skill cbam-default-value-po-cost v3.2; New_Master_File cross-check of 26 Nov 2026.',
  'Người lập: IQA, A.R.E.N.A. Việt Nam · Người sử dụng: nhóm QS, nhà cung cấp, người khai báo CBAM của Đối tác · Căn cứ: Quy định (EU) 2023/956 sửa đổi bởi Quy định (EU) 2025/2083; IR (EU) 2025/2621 đính chính bởi IR (EU) 2026/1740; IR (EU) 2025/2620; skill cbam-default-value-po-cost v3.2; đối chiếu New_Master_File ngày 26/11/2026.', { size: 17 }));

c.push(...h(1, 'Key messages', 'Thông điệp chính'));
const india = be[2].years, vnS = be[0].years;
[
  [`India first. For steel articles 7326 from India, supplier data pays off even before the mill's data arrives: route B costs ${india[2026].B} certificates/t vs ${india[2026].A} at default (≈ €${(india[2026].eurA - india[2026].eurB).toFixed(0)}/t saved in 2026), and any verified mill value below ${india[2026].breakeven} tCO₂e/t beats the default. Start with Martco, Quality Products of India and Haryana (if CN 7326).`,
   `Ưu tiên Ấn Độ. Với hàng thép 7326 từ Ấn Độ, dữ liệu của nhà cung cấp có lợi ngay cả khi chưa có dữ liệu của nhà máy thép: phương án B cần ${india[2026].B} chứng chỉ/tấn so với ${india[2026].A} theo giá trị mặc định (tiết kiệm ≈ €${(india[2026].eurA - india[2026].eurB).toFixed(0)}/tấn năm 2026), và mọi giá trị đã thẩm tra của nhà máy dưới ${india[2026].breakeven} tCO₂e/tấn đều tốt hơn mặc định. Bắt đầu với Martco, Quality Products of India và Haryana (nếu mã CN là 7326).`],
  [`Viet Nam: route B (own process data, mill at default) costs MORE than the default (${vnS[2026].B} vs ${vnS[2026].A} certificates/t). Move only to route C, and only if the mill's verified SEE is below ${vnS[2026].breakeven} (2026) · ${vnS[2027].breakeven} (2027) · ${vnS[2028].breakeven} (2028) tCO₂e/t.`,
   `Việt Nam: phương án B (dữ liệu quy trình riêng, thép đầu vào theo mặc định) tốn HƠN mặc định (${vnS[2026].B} so với ${vnS[2026].A} chứng chỉ/tấn). Chỉ chuyển sang phương án C, và chỉ khi SEE đã thẩm tra của nhà máy thép thấp hơn ${vnS[2026].breakeven} (2026) · ${vnS[2027].breakeven} (2027) · ${vnS[2028].breakeven} (2028) tCO₂e/tấn.`],
  ['Actual data counts only when verified by an accredited verifier. Unverified figures fall back to the default and are NOT declarable.',
   'Dữ liệu thực tế chỉ được dùng khi đã được tổ chức thẩm tra được công nhận xác minh. Số liệu chưa thẩm tra sẽ quay về giá trị mặc định và KHÔNG được khai báo.'],
  ['The master file cannot support CBAM yet: no line is flagged CBAM, the importer CN is missing on 95 % of lines and no in-scope line has a net weight (Annex A).',
   'File tổng hiện chưa đáp ứng CBAM: không dòng nào được đánh dấu CBAM, 95 % dòng thiếu mã CN của nhà nhập khẩu và không dòng hàng thuộc phạm vi nào có trọng lượng tịnh (Phụ lục A).'],
  ['A.R.E.N.A. acts only on the Ally\'s written request, case by case. The Ally\'s authorised CBAM declarant chooses the method, declares and pays (rulebook rev. c2 §2).',
   'A.R.E.N.A. chỉ thực hiện khi có yêu cầu bằng văn bản của Đối tác, theo từng trường hợp. Người khai báo CBAM được ủy quyền của Đối tác chọn phương pháp, khai báo và thanh toán (quy tắc rev. c2 §2).'],
].forEach(([e, v]) => c.push(...bi(e, v, { bullet: true })));

c.push(...h(1, '1. Purpose, scope and roles', '1. Mục đích, phạm vi và vai trò'));
c.push(...bi('This guideline explains when and how a CBAM good moves from the Commission default value to actual embedded emissions, what each party supplies, and how the QS team tracks it. It applies to EU-27 destinations only. Switzerland (JUMBO), Canada (KENT, BMR) and the US: no EU CBAM. Great Britain: UK CBAM from 1 Jan 2027 is an HMRC tax on the UK importer and is not covered here. Northern Ireland: VERIFY with the Ally.',
  'Hướng dẫn này giải thích khi nào và bằng cách nào một mặt hàng CBAM chuyển từ giá trị mặc định của Ủy ban châu Âu sang lượng phát thải thực tế, mỗi bên cần cung cấp gì và nhóm QS theo dõi ra sao. Chỉ áp dụng cho điểm đến EU-27. Thụy Sĩ (JUMBO), Canada (KENT, BMR) và Mỹ: không áp dụng CBAM EU. Anh (GB): CBAM Anh từ 01/01/2027 là thuế HMRC do nhà nhập khẩu Anh chịu, không thuộc hướng dẫn này. Bắc Ireland (NI): XÁC MINH với Đối tác.'));
c.push(table([2000, 7638], [['Party', 'Bên'], ['Role', 'Vai trò']], [
  [['Ally (EU importer) / authorised CBAM declarant', 'Đối tác (nhà nhập khẩu EU) / người khai báo CBAM được ủy quyền'], ['Requests the work in writing; chooses default or actual; declares by 30 Sep of the following year; buys and surrenders certificates; bears the cost.', 'Yêu cầu bằng văn bản; chọn giá trị mặc định hay thực tế; khai báo trước 30/9 năm sau; mua và nộp chứng chỉ; chịu chi phí.']],
  [['Supplier / installation', 'Nhà cung cấp / cơ sở sản xuất'], ['Fills the Communication Template v2.1.1 (process data, precursors, mill data); arranges verification of its own data.', 'Điền Mẫu trao đổi thông tin v2.1.1 (dữ liệu quy trình, nguyên liệu đầu vào, dữ liệu nhà máy thép); thu xếp thẩm tra dữ liệu của mình.']],
  [['Steel / aluminium mill', 'Nhà máy thép / nhôm'], ['Provides the verified specific embedded emissions (SEE) and, if available, SEFA of the precursor.', 'Cung cấp lượng phát thải gắn liền cụ thể (SEE) đã thẩm tra và SEFA của nguyên liệu đầu vào (nếu có).']],
  [['Accredited verifier', 'Tổ chức thẩm tra được công nhận'], ['Verifies installation and mill data (Reg. 2023/956 Art. 8). Without verification, actual data is not declarable.', 'Thẩm tra dữ liệu của cơ sở và nhà máy (Điều 8 Quy định 2023/956). Không có thẩm tra thì dữ liệu thực tế không được khai báo.']],
  [['A.R.E.N.A. (IQA / QS)', 'A.R.E.N.A. (IQA / QS)'], ['Only on written Ally request: pre-fills the template, runs the route comparison, tracks open items. Never declarant, registrant or payer; no shipment blocking; not an SRC gate.', 'Chỉ khi có yêu cầu bằng văn bản của Đối tác: điền sẵn mẫu, so sánh các phương án, theo dõi hạng mục tồn đọng. Không bao giờ là người khai báo, người đăng ký hay người thanh toán; không chặn lô hàng; không phải điều kiện cấp SRC.']],
]));

c.push(...h(1, '2. The three routes', '2. Ba phương án'));
c.push(table([1300, 3600, 2538, 2200], [['Route', 'Phương án'], ['Data needed', 'Dữ liệu cần'], ['Embedded emissions used', 'Phát thải được dùng'], ['Mark-up', 'Hệ số cộng thêm']], [
  [['A — default', 'A — mặc định'], ['None from the supplier (only CN, origin, net steel/aluminium mass).', 'Không cần dữ liệu nhà cung cấp (chỉ mã CN, xuất xứ, khối lượng thép/nhôm tịnh).'], ['Annex I default "total emissions" of the finished good (IR 2025/2621 as corrected).', 'Giá trị mặc định "tổng phát thải" của thành phẩm (IR 2025/2621 đã đính chính).'], ['+10 % 2026 · +20 % 2027 · +30 % 2028 on', '+10 % 2026 · +20 % 2027 · +30 % từ 2028']],
  [['B — mixed', 'B — kết hợp'], ['Installation\'s own production tonnes and direct emissions; precursors at default.', 'Sản lượng và phát thải trực tiếp của chính cơ sở; nguyên liệu đầu vào theo mặc định.'], ['Own process + precursor default × tonnes used.', 'Quy trình thực tế + mặc định của nguyên liệu × khối lượng sử dụng.'], ['Applied to precursor defaults (conservative reading — VERIFY with the declarant\'s verifier).', 'Áp dụng cho mặc định của nguyên liệu (cách hiểu thận trọng — XÁC MINH với tổ chức thẩm tra).']],
  [['C — actual', 'C — thực tế'], ['B + the mill\'s verified SEE (and SEFA if available).', 'B + SEE đã thẩm tra của nhà máy thép (và SEFA nếu có).'], ['Fully actual, verified.', 'Hoàn toàn thực tế, đã thẩm tra.'], ['None.', 'Không có.']],
]));
c.push(gap());
c.push(...bi('Certificates per tonne = embedded emissions used − free-allocation adjustment (SEFA). Formulas and sources: Annex B.',
  'Số chứng chỉ mỗi tấn = phát thải được dùng − điều chỉnh phân bổ miễn phí (SEFA). Công thức và nguồn: Phụ lục B.'));

c.push(...h(1, '3. Does it pay? Live cases', '3. Có lợi không? Các trường hợp hiện có'));
c.push(...bi('Certificates per tonne of finished good, with € per tonne at the €82.32 planning price (Q3 2026 price; ESTIMATE). Break-even = highest verified mill SEE (tCO₂e per t of precursor) at which route C still costs no more than route A. Defaults and benchmarks are the skill\'s OJ-checked snapshot; re-run the skill at each P.O. to fetch the current OJ values. m (t precursor per t good) and d (direct emissions per t good) are ILLUSTRATIVE (m = 1.05 for screws/wire, 1.0667 for sheet articles; d = 0.05) until the supplier gives its own figures.',
  'Số chứng chỉ trên mỗi tấn thành phẩm, kèm € mỗi tấn theo giá kế hoạch €82,32 (giá Q3/2026; ƯỚC TÍNH). Điểm hòa vốn = SEE đã thẩm tra cao nhất của nhà máy (tCO₂e/tấn nguyên liệu) mà phương án C vẫn không tốn hơn phương án A. Giá trị mặc định và chuẩn tham chiếu lấy từ bản chụp đã đối chiếu Công báo trong skill; chạy lại skill cho từng P.O. để lấy giá trị hiện hành. m (tấn nguyên liệu/tấn thành phẩm) và d (phát thải trực tiếp/tấn) chỉ mang tính MINH HỌA (m = 1,05 cho vít/dây, 1,0667 cho hàng tấm; d = 0,05) cho tới khi nhà cung cấp cung cấp số liệu riêng.'));
const rows = [];
be.forEach(r => [2026, 2027, 2028].forEach(y => {
  const v = r.years[y];
  rows.push([
    [y === 2026 ? r.label : '', ''], [y === 2026 ? `${r.cn} · ${r.origin}` : '', y === 2026 ? r.precursor : ''], [String(y), ''],
    [`${v.A} (€${v.eurA})`, ''], [`${v.B} (€${v.eurB})`, '', v.B < v.A ? '1E7B34' : CORAL], [String(v.breakeven), ''],
  ]);
}));
c.push(table([2200, 1900, 700, 1650, 1650, 1538], [['Case', 'Trường hợp'], ['CN · origin / precursor', 'CN · xuất xứ / nguyên liệu'], ['Year', 'Năm'], ['A cert./t (€/t)', 'A chứng chỉ/tấn'], ['B cert./t (€/t)', 'B chứng chỉ/tấn'], ['Break-even mill SEE', 'SEE hòa vốn']], rows));
c.push(gap());
c.push(...bi('Reading: green B = cheaper than A; coral B = dearer than A. India: the Indian default for the finished good (4.91) is higher than the Indian default for HR coil (4.28), so supplier process data helps at once. Viet Nam: the Viet Nam finished-good default (2.35) equals the wire-rod default, so B only adds the mark-up on top of real process emissions — go straight to C or stay on A.',
  'Cách đọc: B màu xanh = rẻ hơn A; B màu cam = đắt hơn A. Ấn Độ: mặc định của thành phẩm (4,91) cao hơn mặc định của thép cuộn cán nóng (4,28), nên dữ liệu quy trình của nhà cung cấp có lợi ngay. Việt Nam: mặc định của thành phẩm (2,35) bằng mặc định của thép dây, nên phương án B chỉ cộng thêm hệ số trên phát thải quy trình thực — chuyển thẳng sang C hoặc giữ A.'));

c.push(...h(1, '4. Five steps', '4. Năm bước'));
c.push(table([500, 3500, 1700, 3938], [['#', '#'], ['Step', 'Bước'], ['Owner', 'Phụ trách'], ['When', 'Thời hạn']], [
  [['1', ''], ['Check the pay-off with the P.O. cost pack (skill route compare, break-even mill SEE).', 'Kiểm tra lợi ích bằng bảng chi phí theo P.O. (so sánh phương án, SEE hòa vốn).'], ['IQA', 'IQA'], ['At P.I. confirmation, after the Ally\'s written request.', 'Khi xác nhận P.I., sau khi có yêu cầu bằng văn bản của Đối tác.']],
  [['2', ''], ['Ally confirms in writing that it wants actual data, names its declarant and verifier route.', 'Đối tác xác nhận bằng văn bản muốn dùng dữ liệu thực tế, nêu người khai báo và tổ chức thẩm tra.'], ['Ally', 'Đối tác'], ['Before the supplier is asked.', 'Trước khi yêu cầu nhà cung cấp.']],
  [['3', ''], ['Supplier fills the pre-filled Communication Template (coral cells): production, direct emissions, precursor tonnes and mill names.', 'Nhà cung cấp điền Mẫu trao đổi thông tin đã điền sẵn (ô màu cam): sản lượng, phát thải trực tiếp, khối lượng nguyên liệu và tên nhà máy thép.'], ['Supplier', 'Nhà cung cấp'], ['ETD − 45 days (same gate as test reports and declarations).', 'ETD − 45 ngày (cùng mốc với báo cáo thử nghiệm và tuyên bố).']],
  [['4', ''], ['Supplier obtains the mill\'s verified SEE (and SEFA) for each precursor; precursor marked "Measured".', 'Nhà cung cấp lấy SEE (và SEFA) đã thẩm tra của nhà máy cho từng nguyên liệu; ghi "Measured".'], ['Supplier → mill', 'Nhà cung cấp → nhà máy'], ['ETD − 45 days, or at the latest before the declarant\'s annual cut-off.', 'ETD − 45 ngày, chậm nhất trước hạn chốt năm của người khai báo.']],
  [['5', ''], ['Verification by an accredited verifier; IQA re-runs routes A/B/C with the verified figures; the declarant chooses and declares.', 'Thẩm tra bởi tổ chức được công nhận; IQA chạy lại A/B/C với số liệu đã thẩm tra; người khai báo lựa chọn và khai báo.'], ['Verifier · IQA · Ally', 'Thẩm tra · IQA · Đối tác'], ['2026 imports: declaration and surrender due 30 Sep 2027. Recommended: data package to the declarant by 30 Jun 2027.', 'Hàng nhập 2026: khai báo và nộp chứng chỉ trước 30/9/2027. Khuyến nghị: gửi bộ dữ liệu cho người khai báo trước 30/6/2027.']],
]));

c.push(...h(1, '5. Data checklist — Communication Template v2.1.1', '5. Danh mục dữ liệu — Mẫu trao đổi thông tin v2.1.1'));
c.push(table([400, 3700, 3038, 2500], [['#', '#'], ['Data', 'Dữ liệu'], ['Template cell', 'Ô trong mẫu'], ['Who fills', 'Người điền']], [
  [['1', ''], ['Reporting period start / end', 'Kỳ báo cáo bắt đầu / kết thúc'], ['A_InstData I9 / L9', ''], ['Supplier', 'Nhà cung cấp']],
  [['2', ''], ['Installation name, address, country, contact', 'Tên, địa chỉ, quốc gia, liên hệ của cơ sở'], ['A_InstData I19–I32 (I26 country)', ''], ['Supplier', 'Nhà cung cấp']],
  [['3', ''], ['Goods category and production route', 'Nhóm hàng và lộ trình sản xuất'], ['A_InstData E62 / I62', ''], ['A.R.E.N.A. pre-fill', 'A.R.E.N.A. điền sẵn']],
  [['4', ''], ['Process, goods (CN + name)', 'Quy trình, sản phẩm (CN + tên)'], ['A_InstData E83 / F83 / L83 · Summary_Products D10 / F10 / H10', ''], ['A.R.E.N.A. pre-fill, supplier confirms', 'A.R.E.N.A. điền sẵn, nhà cung cấp xác nhận']],
  [['5', ''], ['Production t; t for the market', 'Sản lượng (tấn); sản lượng cho thị trường'], ['D_Processes L16 / L27 (control L42 = 0)', ''], ['Supplier', 'Nhà cung cấp']],
  [['6', ''], ['Directly attributable emissions (fuel, heat treatment, galvanising)', 'Phát thải trực tiếp (nhiên liệu, nhiệt luyện, mạ kẽm)'], ['D_Processes L54', ''], ['Supplier', 'Nhà cung cấp']],
  [['7', ''], ['Purchased precursors: category, country, route, name', 'Nguyên liệu mua vào: nhóm, quốc gia, lộ trình, tên'], ['A_InstData E102 / F102 / G102 / L102 (+1 row each)', ''], ['Supplier (BOM, invoices, mill certificates)', 'Nhà cung cấp (BOM, hóa đơn, chứng chỉ nhà máy)']],
  [['8', ''], ['Precursor tonnes purchased / consumed / other use', 'Khối lượng nguyên liệu mua / sử dụng / dùng khác'], ['E_PurchPrec L(b+3) / L(b+14) / L(b+24), b = 14 + 44·(k−1)', ''], ['Supplier', 'Nhà cung cấp']],
  [['9', ''], ['Precursor SEE + "Measured" / "Default"', 'SEE của nguyên liệu + "Measured" / "Default"'], ['E_PurchPrec L(b+35) / M(b+35)', ''], ['Mill (verified) via supplier', 'Nhà máy (đã thẩm tra) qua nhà cung cấp']],
  [['10', ''], ['Justification where defaults remain', 'Lý do khi còn dùng mặc định'], ['E_PurchPrec K(b+40)', ''], ['Supplier', 'Nhà cung cấp']],
  [['11', ''], ['Precursor SEFA (no field in v2.1.1)', 'SEFA của nguyên liệu (mẫu v2.1.1 không có ô)'], ['Sent with the route-compare sheet', 'Gửi kèm bảng so sánh phương án'], ['Mill → IQA → declarant', 'Nhà máy → IQA → người khai báo']],
  [['12', ''], ['Verification statement and verifier name', 'Báo cáo thẩm tra và tên tổ chức thẩm tra'], ['Attachment', 'Tệp đính kèm'], ['Supplier / mill', 'Nhà cung cấp / nhà máy']],
]));

c.push(...h(1, '6. Rules that do not change', '6. Nguyên tắc bất biến'));
[
  ['Never estimate a regulatory value or invent supplier data: missing items stay [___] and go on the open-items list.', 'Không ước tính giá trị pháp quy và không tự tạo dữ liệu nhà cung cấp: thiếu thì để [___] và đưa vào danh sách tồn đọng.'],
  ['The CBAM year, factor, mark-up and price follow the EU customs release date, not ETD. ETD + transit crossing 31 Dec → use the next year.', 'Năm CBAM, hệ số, mức cộng thêm và giá theo ngày thông quan EU, không theo ETD. Nếu ETD + thời gian vận chuyển qua 31/12 → dùng năm sau.'],
  ['CBAM cost sits next to FOB, never inside it. Cost sharing is a commercial decision between supplier and Ally.', 'Chi phí CBAM nằm cạnh giá FOB, không cộng vào FOB. Việc chia sẻ chi phí là quyết định thương mại giữa nhà cung cấp và Đối tác.'],
  ['50 t rule: an importer with ≤ 50 t net CBAM mass per calendar year pays nothing; above 50 t, all imports of that year count (Art. 2a). Only the Ally knows its total.', 'Quy tắc 50 tấn: nhà nhập khẩu có ≤ 50 tấn khối lượng tịnh CBAM mỗi năm không phải trả; vượt 50 tấn thì toàn bộ hàng nhập năm đó đều tính (Điều 2a). Chỉ Đối tác biết tổng số của mình.'],
].forEach(([e, v]) => c.push(...bi(e, v, { bullet: true })));

c.push(...h(1, '7. Supplier action table (from the master-file cross-check)', '7. Bảng hành động theo nhà cung cấp (từ đối chiếu file tổng)'));
c.push(table([2100, 1500, 1800, 4238], [['Supplier → Ally', 'Nhà cung cấp → Đối tác'], ['CN · origin', 'CN · xuất xứ'], ['Recommendation', 'Khuyến nghị'], ['Next actions (owner)', 'Việc tiếp theo (phụ trách)']], [
  [['Martco Export, Quality Products of India → HAGEBAU (P.O. 4500004184, 4500004076)', ''], ['7326 90 (PROPOSED) · IN', ''], ['Route B now, C next', 'Làm B ngay, sau đó C'], ['Ask HGB for written request + CN (Ally); send pre-filled template, ETD − 45 (IQA → supplier); collect HR-coil mill names (supplier).', 'Đề nghị HGB yêu cầu bằng văn bản + mã CN (Đối tác); gửi mẫu điền sẵn, ETD − 45 (IQA → NCC); thu thập tên nhà máy thép cuộn (NCC).']],
  [['Haryana Global → HAGEBAU (580 lines 2025–2027)', ''], ['8302 per exporter; 7326? · IN', ''], ['CN first, then as Martco', 'Xác định CN trước, sau đó như Martco'], ['Confirm the CN HGB declares — Drive holds Haryana_CBAM_Q1_2026_FILLED (Ally/IQA). If 7326: same as Martco. Code the 100 lines with ETD 2027 (QS).', 'Xác nhận mã CN mà HGB khai — Drive có file Haryana_CBAM_Q1_2026_FILLED (Đối tác/IQA). Nếu là 7326: làm như Martco. Bổ sung mã cho 100 dòng ETD 2027 (QS).']],
  [['Swisstec → PEVEX (PX3912/2026; P.I. 26102026)', ''], ['7318 12 90 / 14 99 (PROPOSED) · VN', ''], ['Stay A unless mill SEE < break-even', 'Giữ A trừ khi SEE nhà máy < điểm hòa vốn'], ['Ask the wire-rod mill for its verified SEE; compare with 2.51 / 2.73 tCO₂e/t (supplier). Code P.I. 26102026 in the master file (QS). PEVEX annual total for the 50 t rule (Ally).', 'Hỏi nhà máy thép dây SEE đã thẩm tra; so với 2,51 / 2,73 tCO₂e/tấn (NCC). Bổ sung mã cho P.I. 26102026 trong file tổng (QS). Tổng năm của PEVEX cho quy tắc 50 tấn (Đối tác).']],
  [['Dihafo → POLAND (26-591-139)', ''], ['7326 20 00 (PROPOSED) · VN', ''], ['Stay A unless mill SEE < break-even', 'Giữ A trừ khi SEE nhà máy < điểm hòa vốn'], ['Net steel mass per piece (supplier); drawn-wire mill SEE if the Ally asks (supplier).', 'Khối lượng thép tịnh mỗi sản phẩm (NCC); SEE nhà máy dây thép nếu Đối tác yêu cầu (NCC).']],
  [['Swisstec → JUMBO (4 P.O.s)', ''], ['7318 · VN → CH', ''], ['Not applicable', 'Không áp dụng'], ['Switzerland is outside EU CBAM — no action.', 'Thụy Sĩ nằm ngoài CBAM EU — không cần hành động.']],
]));

c.push(...h(1, 'Annex A — Master-file fixes (New_Master_File, Orders Data)', 'Phụ lục A — Chỉnh sửa file tổng (New_Master_File, Orders Data)'));
c.push(table([3200, 2300, 4138], [['Finding (26 Nov 2026)', 'Phát hiện'], ['Fix', 'Chỉnh sửa'], ['Owner · when', 'Phụ trách · thời hạn']], [
  [['"EUDR, CBAM?" holds only EUDR (1,348 lines); 0 lines flagged CBAM.', 'Cột "EUDR, CBAM?" chỉ có EUDR; 0 dòng CBAM.'], ['Add "CBAM" / "CBAM WATCH 2028" values; flag by CN at P.I. entry.', 'Thêm giá trị "CBAM" / "CBAM WATCH 2028"; đánh dấu theo CN khi nhập P.I.'], ['QS · from the next P.I.', 'QS · từ P.I. tiếp theo']],
  [['"CN code from importer" filled on 4.8 % of lines since ETD Oct 2025; screen relies on exporter HS.', 'Mã CN của nhà nhập khẩu chỉ có ở 4,8 % dòng; phải dựa vào mã HS của nhà xuất khẩu.'], ['Request the CN from the Ally for every steel / aluminium line; mark proposed codes PROPOSED.', 'Yêu cầu Đối tác cung cấp CN cho mọi dòng thép / nhôm; mã đề xuất ghi PROPOSED.'], ['QS · Ally · before P.O. confirmation', 'QS · Đối tác · trước xác nhận P.O.']],
  [['"Product net weight (kg)" empty on all 211 in-scope lines.', 'Trọng lượng tịnh trống ở cả 211 dòng thuộc phạm vi.'], ['Record net steel / aluminium mass per piece (not packaging).', 'Ghi khối lượng thép / nhôm tịnh mỗi sản phẩm (không tính bao bì).'], ['Supplier → QS · with the P.I.', 'NCC → QS · cùng P.I.']],
  [['Swisstec P.I. 26102026 (PEVEX, 78 lines) has no HS / CN — invisible to a code-based screen.', 'P.I. 26102026 của Swisstec (PEVEX, 78 dòng) không có HS / CN.'], ['Enter HS and CN (7318 12 90 / 7318 14 99 PROPOSED).', 'Nhập HS và CN (7318 12 90 / 7318 14 99 đề xuất).'], ['QS · now', 'QS · ngay']],
  [['Haryana lumber connectors: exporter HS 8302; 100 lines ETD 2027 uncoded.', 'Phụ kiện gỗ Haryana: HS 8302; 100 dòng ETD 2027 chưa có mã.'], ['Confirm the CN with HGB (8302 vs 7326).', 'Xác nhận mã CN với HGB (8302 hay 7326).'], ['IQA · Ally · before next ETD', 'IQA · Đối tác · trước ETD kế tiếp']],
  [['59 lines with CN and HS on different headings (mostly 9401 vs 9403 furniture).', '59 dòng có CN và HS khác nhóm (chủ yếu ghế 9401 và bàn 9403).'], ['Align codes; these lines matter for the 2028 downstream WATCH (9401 79, 9403 20).', 'Thống nhất mã; các dòng này liên quan danh sách THEO DÕI 2028 (9401 79, 9403 20).'], ['QS · Q1 2027', 'QS · Q1/2027']],
  [['790 lines in COM(2025) 989 WATCH headings (9401 79, 9403 20, 8302, 7317) — proposal, not in force.', '790 dòng thuộc danh sách THEO DÕI COM(2025) 989 — mới là đề xuất.'], ['Keep CN and net metal mass on these lines so the screen can run if adopted.', 'Lưu mã CN và khối lượng kim loại tịnh để sàng lọc nhanh nếu được thông qua.'], ['QS · ongoing', 'QS · thường xuyên']],
]));

c.push(...h(1, 'Annex B — Formulas and sources', 'Phụ lục B — Công thức và nguồn'));
[
  ['Route A, certificates per t = DV × (1 + mark-up) − f × CSCF × BMg(good, Col. B).', 'Phương án A, chứng chỉ/tấn = DV × (1 + hệ số cộng) − f × CSCF × BMg(thành phẩm, cột B).'],
  ['Route C, SEE = d + m × SEE(mill); SEFA = f × CSCF × (BMg*(good, Col. A) + m × BMg(precursor, Col. B)) unless the mill gives a verified SEFA; certificates per t = SEE − SEFA.', 'Phương án C, SEE = d + m × SEE(nhà máy); SEFA = f × CSCF × (BMg*(thành phẩm, cột A) + m × BMg(nguyên liệu, cột B)) trừ khi nhà máy có SEFA đã thẩm tra; chứng chỉ/tấn = SEE − SEFA.'],
  ['Break-even mill SEE = (certificates/t of A + SEFA − d) ÷ m. Check: the skill\'s worked example (steel frame, VN) gives 2.472.', 'SEE hòa vốn = (chứng chỉ/tấn của A + SEFA − d) ÷ m. Kiểm tra: ví dụ trong skill (khung thép, VN) cho 2,472.'],
  ['f = CBAM factor 97.5 % (2026), 95 % (2027), 90 % (2028); CSCF = 100 % 2026–2030 (Implementing Decision (EU) 2026/1862). Price: quarterly in 2026, weekly from 2027.', 'f = hệ số CBAM 97,5 % (2026), 95 % (2027), 90 % (2028); CSCF = 100 % giai đoạn 2026–2030. Giá: theo quý năm 2026, theo tuần từ 2027.'],
  ['Snapshot values used (tCO₂e/t, before mark-up): 7318 12 90 VN 2.35, BMg 1.364 / 0.038; 7326 20 00 VN 2.35, BMg 1.397 / 0.071; 7326 90 98 IN 4.91, BMg 1.491 / 0.112; wire rod / drawn wire VN 2.35, BMg 1.364; HR coil IN 4.28, BMg 1.370. VERIFY at each run (the skill fetches the OJ).', 'Giá trị bản chụp đã dùng (tCO₂e/tấn, trước hệ số cộng): như bên trái. XÁC MINH mỗi lần chạy (skill tải Công báo EU).'],
].forEach(([e, v]) => c.push(...bi(e, v, { bullet: true })));

const doc = new Document({
  creator: 'IQA, A.R.E.N.A. Vietnam', title: 'ARENA-CBAM-GL-01 Rev0',
  styles: { default: { document: { run: { font: FONT, size: 20 } } } },
  numbering: { config: [{ reference: 'b', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838, orientation: PageOrientation.PORTRAIT }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'A.R.E.N.A. Vietnam · Quality & Compliance · ARENA-CBAM-GL-01 Rev0', font: FONT, size: 16, color: NAVY })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
      new TextRun({ text: 'DRAFT for Ally review — not a CBAM declaration · Page ', font: FONT, size: 16, color: '666666' }),
      new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: '666666' }),
      new TextRun({ text: ' / ', font: FONT, size: 16, color: '666666' }),
      new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT, size: 16, color: '666666' })] })] }) },
    children: c,
  }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(OUT, b); console.log('written', OUT, b.length); });

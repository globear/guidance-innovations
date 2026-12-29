import type { SiteText } from "../site";

export const viSite: SiteText = {
  nav: { system: "Hệ thống", assessment: "Đánh giá dữ liệu" },
  stage: {
    aria: "Mô hình 3D của hệ thống: các hệ thống hiện có của bạn ở dưới cùng, rồi đến bộ kết nối, bản đồ chung, AI agent và màn hình phê duyệt, với hành động đã duyệt được ghi lại vào ERP.",
    hint: "Kéo để xoay",
    labels: {
      erp: "ERP", excel: "Excel", accounting: "Kế toán", line: "LINE OA", pos: "POS", email: "Email",
      customer: "Khách hàng", order: "Đơn bán hàng", product: "Mặt hàng", stock: "Tồn kho", supplier: "Nhà cung cấp", purchase: "Đơn mua hàng", shipment: "Lô hàng", invoice: "Hóa đơn",
      context: "Ngữ cảnh", tools: "Công cụ", guardrails: "Giới hạn", rules: "Quy tắc của bạn", log: "Nhật ký quyết định", model: "Mô hình AI",
      connectors: "Chỉ đọc", writeback: "Ghi lại vào ERP", learn: "Chỉnh sửa thành quy tắc",
      L0: "Hệ thống của bạn", L1: "Bộ kết nối", L2: "Bản đồ chung", L3: "AI agent", L4: "Phê duyệt",
    },
    panel: {
      head: "HÀNH ĐỘNG ĐỀ XUẤT · DỮ LIỆU MẪU", title: "Đặt thêm má phanh BP-1042",
      rows: [["Tồn kho đủ cho", "6 ngày"], ["Thời gian giao hàng", "10 ngày"], ["Đơn mua đang mở", "Không có"], ["Số lượng đề xuất", "220 cái"]],
      approve: "DUYỆT", edit: "SỬA", reject: "TỪ CHỐI", done: "ĐÃ DUYỆT · 180 CÁI · ĐÃ TẠO ĐƠN MUA NHÁP",
    },
  },
  contrast: {
    eyebrow: "ERP và AI", title: "ERP của bạn lưu dữ liệu. Chúng tôi giúp dữ liệu làm việc cùng nhau.",
    lead: "ERP giống như tủ hồ sơ: bán hàng, tồn kho, mua hàng và tài chính mỗi bên một ngăn. Chúng tôi xây lớp đọc được mọi ngăn, phát hiện điều sắp gặp trục trặc, chuẩn bị cách xử lý và ghi hành động đã duyệt trở lại. ERP của bạn vẫn là bản ghi chính thức.",
    a: "Dự án ERP thông thường", b: "Guidance Innovations",
    rows: [
      ["Bạn thay đổi doanh nghiệp cho vừa phần mềm", "Chúng tôi điều chỉnh AI theo cách bạn làm việc"],
      ["Nhiều tháng mới có kết quả đầu tiên", "Quy trình đầu tiên chạy thật trong 2 đến 6 tuần"],
      ["Ghi lại những gì đã xảy ra", "Cảnh báo điều sắp tới và chuẩn bị sẵn hành động"],
      ["Thay thế hệ thống bạn đang có", "Làm việc trên nền đó và ghi kết quả trở lại"],
      ["Cài đặt cố định khi triển khai, hiếm khi xem lại", "Chỉnh sửa của đội ngũ thành quy tắc được duyệt, mỗi tuần"],
    ],
  },
  model: { pause: "Tạm dừng mô hình", play: "Chạy mô hình" },
  story: {
    eyebrow: "Hệ thống hoạt động ra sao", title: "Từ một dòng trong ERP đến một hành động hoàn tất.",
    lead: "Theo dõi một lần đặt thêm hàng qua toàn bộ hệ thống, từ con số tồn kho đến đơn mua hàng.",
    erp: "Theo ngôn ngữ ERP", example: "Ví dụ · dữ liệu mẫu",
    steps: [
      { name: "Hệ thống của bạn", title: "Không thay thế gì cả.", body: "ERP, kế toán, Excel, LINE, POS và email giữ nguyên. Đội ngũ của bạn tiếp tục dùng công cụ quen thuộc.", erp: "Dữ liệu gốc, chứng từ và số dư tồn kho nằm yên tại chỗ. ERP vẫn là bản ghi chính thức.", trace: "Má phanh BP-1042: còn 38 cái trong ERP. Thời gian giao 10 ngày của nhà cung cấp nằm trong Excel." },
      { name: "Kết nối", title: "Chỉ đọc những gì một quy trình cần.", body: "Mỗi nguồn có bộ kết nối và quyền riêng. Mỗi lần đồng bộ đều kiểm tra khóa bị thiếu, dữ liệu trùng và giá trị vô lý.", erp: "API nếu có, người dùng cơ sở dữ liệu chỉ đọc nếu được phép, hoặc xuất dữ liệu theo lịch.", trace: "Đọc tồn kho, doanh số và đơn mua đang mở lúc 06:00. Không thiếu khóa." },
      { name: "Bản đồ", title: "Các bảng rời rạc trở thành một doanh nghiệp.", body: "Mặt hàng, nhà cung cấp, đơn hàng, tồn kho và khách hàng được liên kết trong một bản đồ chung, nên AI nhìn được qua mọi ngăn. Xây một lần, dùng lại cho mọi quy trình sau.", erp: "Dữ liệu gốc và chứng từ trở thành các đối tượng liên kết, dùng chính mã bạn đang có.", trace: "BP-1042 → một nhà cung cấp → không có đơn mua đang mở → 14 đơn khách hàng tuần này." },
      { name: "Agent", title: "AI làm việc trong giới hạn rõ ràng.", body: "Agent là mô hình cộng với phần mềm bao quanh nó. Phần mềm đó quyết định mô hình thấy gì, dùng được công cụ nào và tuyệt đối không được làm gì.", erp: "Agent có người dùng và quyền riêng. Lúc đầu nó chỉ đọc và đề xuất, không thể ghi sổ.", trace: "Bán 6 cái mỗi ngày nên 38 cái đủ 6 ngày. Giao hàng mất 10 ngày. Đề xuất 220 cái." },
      { name: "Duyệt", title: "Con người ra quyết định.", body: "Người mua hàng thấy hành động, các con số phía sau và lý do. Một chạm để duyệt, sửa hoặc từ chối, trên web hoặc trong LINE.", erp: "Một bước phê duyệt có tên người duyệt, hạn mức số tiền và lý do được ghi lại.", trace: "Người mua hàng đổi 220 thành 180. Lý do: gara nghỉ dịp Songkran." },
      { name: "Ghi lại", title: "Kết quả vào thẳng ERP của bạn.", body: "Hành động đã duyệt quay về đúng hệ thống của nó, nên không ai phải gõ hai lần và không ai giữ hai phiên bản.", erp: "Qua API hoặc tệp nhập mà ERP chấp nhận, nên các bước kiểm tra của ERP vẫn chạy. Nếu lỗi, hệ thống hiển thị “đã duyệt, chưa ghi”.", trace: "Đã tạo đơn mua nháp 180 cái. Tên, thời gian và lý do đều được ghi lại." },
      { name: "Học", title: "Mỗi lần chỉnh sửa giúp hệ thống tốt hơn.", body: "Khi cùng một chỉnh sửa lặp lại, hệ thống soạn một quy tắc. Quản lý phê duyệt, và quy tắc được thử với các quyết định cũ trước khi áp dụng.", erp: "Quy tắc có phiên bản, người phụ trách, ngày, ví dụ và hạn dùng. Quy tắc nào cũng tắt được.", trace: "Cùng một chỉnh sửa trước ba kỳ nghỉ. Quy tắc đề xuất: đặt ít hơn trước kỳ nghỉ dài." },
    ],
    link: "Xem chi tiết dành cho đội ERP và IT",
  },
  assess: {
    eyebrow: "Bắt đầu từ đây", title: "Nhìn doanh nghiệp qua chính dữ liệu của bạn, trước khi chúng tôi xây bất cứ thứ gì.",
    lead: "Gửi dữ liệu xuất từ hệ thống bạn đang dùng. Công cụ đánh giá của chúng tôi, Guidance Nexus, kiểm tra dữ liệu, tìm cách các phòng ban liên kết và cho thấy các con số nói gì.",
    steps: [
      { t: "Kết nối tệp của bạn", b: "Chúng tôi tìm cách các phòng ban liên kết. Con người xác nhận từng liên kết." },
      { t: "Các con số nói gì", b: "Mọi con số đều được tính từ dữ liệu của bạn, và bạn có thể mở ra xem cách tính." },
      { t: "Nên hành động ở đâu trước", b: "Phát hiện kèm bằng chứng, các cách giải thích khác và mức độ tin cậy trung thực." },
      { t: "Báo cáo của bạn", b: "Cùng những con số đó, kế hoạch hành động và dữ liệu bổ sung giúp xác nhận từng phát hiện." },
    ],
    honesty: "Chúng tôi cho bạn biết mình chắc chắn đến đâu. Nếu chỉ là tương quan, hoặc dữ liệu quá cũ hay quá ít, báo cáo sẽ ghi rõ.",
    button: "Đặt lịch đánh giá với Guidance Innovations", more: "Buổi đánh giá diễn ra thế nào",
  },
  loop: {
    eyebrow: "Vòng lặp học hỏi", title: "Tốt lên mỗi tuần, và đội ngũ của bạn vẫn nắm quyền.",
    lead: "Mô hình AI không thay đổi. Điều tốt lên là hiểu biết của nó về doanh nghiệp bạn, và các quy tắc đội ngũ của bạn đã duyệt.",
    tag: "Ví dụ · kiểm tra thuế cho nhà nhập khẩu", item: "Giá đỡ thép, xuất xứ Việt Nam", from: "Thuế 5%", to: "Thuế 0%", reason: "Kèm ASEAN Form D",
    ask: "Cùng một chỉnh sửa, 5 lần. Lưu thành quy tắc?", rule: "Nếu xuất xứ thuộc ASEAN và có Form D hợp lệ, áp dụng thuế suất ưu đãi.",
    yes: "Duyệt quy tắc", saved: "Quy tắc đã áp dụng · đã thử với các quyết định cũ",
    steps: ["AI đề xuất", "Đội ngũ của bạn chỉnh sửa, kèm lý do", "Quản lý duyệt quy tắc"],
  },
  proof: {
    eyebrow: "Kết quả", title: "Đo bằng baht và giờ làm.",
  },
  ways: { eyebrow: "Cách vận hành", title: "Trên đám mây, tại văn phòng bạn, hoặc cả hai.", lead: "Công cụ của chúng tôi đã hoạt động với Claude, OpenAI, Gemini, DeepSeek, Qwen và nhiều mô hình khác, hoặc với mô hình chạy ngay tại văn phòng bạn. Bạn có thể bắt đầu trên đám mây rồi chuyển sau mà không phải xây lại.", link: "Xem dữ liệu của bạn đi đâu" },
  workflow: { eyebrow: "Một quy trình, từ đầu đến cuối", title: "AI làm gì, và ai quyết định.", labels: { trigger: "Bắt đầu khi", reads: "AI đọc", prepares: "AI chuẩn bị", approves: "Ai duyệt", writes: "Ghi lại vào", metric: "Chúng tôi đo gì" } },
  workflows: {
    factories: { trigger: "Nhà cung cấp giao trễ và dây chuyền sắp thiếu vật tư", reads: "Đơn mua đang mở, tồn kho, kế hoạch sản xuất", prepares: "Tin nhắn cho nhà cung cấp và kế hoạch điều chỉnh", approves: "Trưởng phòng mua hàng", writes: "Ngày dự kiến nhận trên đơn mua hàng", metric: "Số lần dừng dây chuyền do thiếu vật tư" },
    logistics: { trigger: "Một chuyến xe trễ so với khung giờ giao", reads: "GPS, điều phối, đơn khách hàng", prepares: "Thứ tự điểm dừng mới và tin LINE cho khách", approves: "Người điều phối", writes: "Trạng thái chuyến và cuộc trò chuyện LINE của khách", metric: "Tỷ lệ đúng giờ và cuộc gọi khiếu nại" },
    hotels: { trigger: "Khách gửi tin nhắn, ngày hay đêm", reads: "Đặt phòng, nội quy, câu trả lời trước đây", prepares: "Câu trả lời bằng ngôn ngữ của khách, hoặc chuyển cho nhân viên", approves: "Lễ tân, với mọi việc bất thường", writes: "Một yêu cầu trong danh sách việc của khách sạn", metric: "Thời gian trả lời và giờ làm của lễ tân" },
    travel: { trigger: "Có yêu cầu đến qua LINE, WeChat hoặc email", reads: "Bảng giá, mùa, ghi chú chỗ trống", prepares: "Báo giá đầy đủ, sẵn sàng gửi", approves: "Nhân viên bán hàng", writes: "Báo giá và khách tiềm năng trong danh sách bán hàng", metric: "Thời gian từ yêu cầu đến báo giá" },
    restaurants: { trigger: "Các chi nhánh đóng cửa cuối ngày", reads: "POS, mua hàng, hao hụt, công thức", prepares: "Một việc cần xử lý hôm nay cho mỗi quản lý chi nhánh", approves: "Quản lý khu vực", writes: "Một nhiệm vụ cho mỗi chi nhánh", metric: "Chi phí thực phẩm và hao hụt" },
    importers: { trigger: "Một lô hàng được đặt chỗ", reads: "Dữ liệu mặt hàng, nhà cung cấp, chứng nhận, tờ khai trước đây", prepares: "Mã hải quan, thuế ước tính và chứng từ", approves: "Nhân viên hải quan hoặc đại lý của bạn", writes: "Mã và trạng thái chứng nhận trên hồ sơ mặt hàng", metric: "Số giờ mỗi lô hàng và thuế nộp thừa" },
  },
  system: {
    eyebrow: "Dành cho đội ERP và IT", title: "Xây trên nền ERP của bạn, không phải để thay thế.",
    lead: "Nếu bạn vận hành ERP, bạn đã biết phần lớn những điều này. Dưới đây là từng phần theo thuật ngữ bạn dùng hằng ngày.",
    explore: "Chọn một lớp, hoặc kéo để xoay mô hình",
    map: {
      eyebrow: "Khái niệm cũ, lớp mới", title: "Những gì bạn đã biết, và nó trở thành gì.", lead: "Không điều nào ở đây yêu cầu bạn thay đổi cách thiết lập ERP.",
      a: "Trong ERP của bạn", b: "Trong lớp của chúng tôi",
      rows: [
        ["Dữ liệu gốc: mặt hàng, khách hàng, nhà cung cấp", "Đối tượng trong một bản đồ chung, dùng chính mã bạn đang có"],
        ["Đơn bán hàng, đơn mua hàng, hóa đơn", "Chứng từ liên kết, theo dõi từ đơn hàng đến thanh toán qua mọi hệ thống"],
        ["Điểm đặt hàng lại và chạy kế hoạch", "Giữ nguyên. Agent còn cân nhắc thời gian giao, ngày nghỉ và chỉnh sửa trước đây, và giải thích lý do"],
        ["Quy trình phê duyệt", "Duyệt, sửa hoặc từ chối, có tên người và lý do"],
        ["Ghi sổ chứng từ", "Ghi lại qua giao diện mà ERP chấp nhận, nên các bước kiểm tra của ERP vẫn chạy"],
        ["Người dùng và phân quyền", "Agent có người dùng riêng, tách quyền đọc và quyền ghi"],
        ["Nhật ký thay đổi", "Nhật ký quyết định: đề xuất gì, dùng dữ liệu nào, ai quyết định và vì sao"],
      ],
    },
    io: {
      eyebrow: "Dữ liệu vào, hành động ra", title: "Chúng tôi đọc thế nào, và ghi thế nào.", read: "Đọc", write: "Ghi lại",
      reads: [
        { t: "API", b: "Lựa chọn đầu tiên nếu ERP hoặc nhà cung cấp có hỗ trợ." },
        { t: "Người dùng cơ sở dữ liệu chỉ đọc", b: "Khi được phép. Xem được, nhưng không sửa được dòng nào." },
        { t: "Xuất dữ liệu theo lịch", b: "CSV hoặc Excel theo giờ định sẵn. Dùng được với hầu hết hệ thống." },
      ],
      writes: [
        { t: "API", b: "Tạo chứng từ ở dạng nháp, dưới người dùng riêng của agent." },
        { t: "Tệp nhập", b: "Theo định dạng ERP của bạn đã chấp nhận." },
        { t: "Giao việc cho người", b: "Khi không có cách ghi an toàn, một người sẽ nhập, với mọi thứ đã chuẩn bị sẵn." },
      ],
      fail: "Nếu ghi lại thất bại, hành động vẫn ở trạng thái “đã duyệt, chưa ghi” và lên đầu bản tóm tắt hằng ngày. Không có gì lặng lẽ biến mất.",
    },
    split: {
      eyebrow: "Ranh giới rõ ràng", title: "Cái gì ở lại, và chúng tôi thêm gì.", stays: "Ở lại trong ERP của bạn", adds: "Lớp của chúng tôi thêm",
      staysItems: ["Bản ghi chính thức của mọi giao dịch", "Số dư và giá trị tồn kho", "Bút toán, thuế và hóa đơn", "Người dùng, vai trò và khóa sổ cuối kỳ"],
      addsItems: ["Một bản đồ xuyên suốt ERP, Excel, LINE và kế toán", "Cảnh báo sớm kèm hành động đã chuẩn bị", "Phê duyệt có ghi lý do", "Quy tắc tốt lên nhờ chỉnh sửa của đội ngũ bạn"],
    },
    ladder: {
      eyebrow: "Niềm tin phải giành được", title: "Tự động hóa phải được chứng minh, từng hành động một.", lead: "Mỗi loại hành động chỉ lên bậc khi cả con số và người phụ trách đều đồng ý. Nếu phải chỉnh sửa nhiều hơn, nó lùi lại.",
      steps: [
        { t: "Chạy ngầm", b: "AI đề xuất trong im lặng. Chúng tôi so sánh với việc nhân viên của bạn đã làm.", up: "Mục tiêu thường gặp: khớp 90% trong 2 tuần" },
        { t: "Phê duyệt", b: "Mỗi hành động cần một chạm từ người được chỉ định.", up: "Mục tiêu thường gặp: 95% được duyệt không cần sửa trong 2 đến 4 tuần" },
        { t: "Tự động, có rà soát", b: "Hành động rủi ro thấp tự chạy, và danh sách hằng ngày cho thấy việc đã làm. Thanh toán thì không bao giờ.", up: "Chỉnh sửa tăng? Quay lại Phê duyệt" },
      ],
    },
    log: {
      eyebrow: "Dấu vết kiểm toán", title: "Mọi quyết định đều giải thích được về sau.", lead: "Đây là bản ghi được lưu cho mỗi hành động, dù được duyệt, sửa hay từ chối.", tag: "Nhật ký quyết định · bản ghi mẫu",
      rows: [["quyết định", "D-0042 · đặt thêm"], ["mặt hàng", "BP-1042 má phanh"], ["dữ liệu dùng", "tồn kho, doanh số 90 ngày, thời gian giao"], ["đề xuất", "220 cái"], ["cuối cùng", "180 cái"], ["người quyết định", "Người mua hàng · đã sửa"], ["lý do", "Gara nghỉ dịp Songkran"], ["ghi lại", "Đơn mua nháp · 10:42"]],
    },
    faq: {
      eyebrow: "Câu hỏi từ đội ERP", title: "Những điều đội IT của bạn sẽ hỏi.",
      items: [
        { q: "ERP của chúng tôi đã có cảnh báo đặt hàng lại. Sao phải thêm cái này?", a: "Nếu nó hoạt động tốt và mọi người đang dùng, hãy giữ lại, và chúng tôi bắt đầu ở chỗ khác. Thường thì mức đặt hàng được cài một lần rồi không cập nhật, hoặc lý do cần hành động nằm ngoài ERP: tin nhắn của nhà cung cấp, một kỳ nghỉ, một bảng Excel. Khoảng trống đó là nơi chúng tôi làm việc." },
        { q: "Các bạn có ghi thẳng vào cơ sở dữ liệu của chúng tôi không?", a: "Không. Chúng tôi ghi qua API hoặc tệp nhập mà ERP chấp nhận, nên việc kiểm tra, đánh số và phân quyền của ERP vẫn có hiệu lực. Nếu không có đường an toàn, một người sẽ nhập phần việc đã chuẩn bị sẵn." },
        { q: "Các bạn làm việc được với ERP nào?", a: "Bất kỳ hệ thống nào có API, người dùng cơ sở dữ liệu chỉ đọc hoặc chức năng xuất dữ liệu. Ở Thái Lan thường gặp SAP Business One, Odoo và Express. Chúng tôi xác nhận cách kết nối cụ thể với hệ thống của bạn trước khi thống nhất phạm vi." },
        { q: "Nếu AI sai thì sao?", a: "Ban đầu, không có gì được ghi nếu chưa có người duyệt. Đề xuất sai được sửa kèm lý do, và chỉnh sửa đó được dùng để cải thiện quy tắc." },
        { q: "Có cần kho dữ liệu hay dự án làm sạch dữ liệu trước không?", a: "Không. Chúng tôi chỉ kết nối những gì quy trình đầu tiên cần, thường là 5 đến 10 loại bản ghi, và chỉ sửa các lỗi dữ liệu ảnh hưởng đến quy trình đó." },
        { q: "Chúng tôi giữ lại được gì nếu ngừng hợp tác?", a: "ERP và dữ liệu của bạn không bị đụng đến. Bạn cũng giữ tài liệu bản đồ dữ liệu, các quy tắc, nhật ký quyết định và hướng dẫn quản trị." },
      ],
    },
  },
  assessPage: {
    eyebrow: "Đánh giá dữ liệu", title: "Xem doanh nghiệp của bạn thực sự vận hành ra sao.",
    lead: "Trước khi xây bất cứ thứ gì, chúng tôi đọc dữ liệu xuất từ hệ thống bạn đang dùng và cho thấy dữ liệu nói gì, chúng tôi chắc chắn đến đâu và nên hành động ở đâu trước.",
    send: {
      eyebrow: "Cần gửi gì", title: "Những dữ liệu bạn xuất được ngay hôm nay.", items: ["Doanh số và đơn hàng", "Tồn kho và mặt hàng", "Mua hàng và nhà cung cấp", "Hóa đơn và thanh toán", "Trả hàng hoặc khiếu nại", "Giao hàng"],
      note: "CSV hoặc Excel, lấy thẳng từ ERP, POS hoặc hệ thống kế toán. Không cần đủ tất cả. Chúng tôi thống nhất danh sách trong cuộc gọi đầu tiên.",
    },
    how: { eyebrow: "Cách thực hiện", title: "Bốn bước. Bước nào cũng có người kiểm tra." },
    ai: {
      eyebrow: "AI thấy gì", title: "AI thấy cấu trúc dữ liệu, không thấy từng dòng.", lead: "Các con số do phần mềm tính, không phải AI. AI giúp đọc tên cột và soạn phát hiện, và không bao giờ tính hay thay đổi con số nào.",
      seesT: "Chỉ gửi khi được cho phép", sees: ["Tên bộ dữ liệu và tên cột", "Kiểu dữ liệu, khoảng ngày và tỷ lệ điền đủ", "Mẫu đã che, ví dụ AAA-99999", "Tổng số đã kiểm tra, để soạn phát hiện"],
      neverT: "Không bao giờ gửi", never: ["Các dòng dữ liệu của bạn", "Tệp của bạn", "Tên công ty của bạn", "Ghi chú của chúng tôi"],
      foot: "Mọi yêu cầu đều được hiển thị trước khi gửi, rồi ghi vào nhật ký. Buổi đánh giá cũng có thể chạy hoàn toàn không cần AI.",
    },
    next: {
      eyebrow: "Tiếp theo là gì", title: "Từ báo cáo đến bản mẫu chạy được.",
      steps: [
        { t: "Chúng tôi trình bày báo cáo", b: "Đã phát hiện gì, điều gì chưa thể kết luận và nên làm hành động nào trước." },
        { t: "Bootcamp 1 đến 2 ngày", b: "Chúng tôi xây bản mẫu của hành động đó, trên dữ liệu của bạn, cùng đội ngũ của bạn." },
        { t: "Đề xuất có phạm vi rõ ràng", b: "Phạm vi và tiến độ cho quy trình đầu tiên. Nếu AI không phải lời giải phù hợp, chúng tôi sẽ nói thẳng." },
      ],
    },
    data: { eyebrow: "Tệp của bạn", text: "Dữ liệu xuất của bạn được lưu và phân tích trên máy của chính chúng tôi. Trước khi bạn gửi bất cứ thứ gì, hai bên thống nhất bằng văn bản về thời gian lưu tệp và thời điểm xóa." },
  },
  work: {
    boot: {
      eyebrow: "Mini bootcamp", title: "Một hoặc hai ngày. Một bản mẫu chạy được.", lead: "Sau buổi đánh giá, chúng tôi chọn cơ hội hàng đầu và xây cùng đội ngũ của bạn, trên chính dữ liệu của bạn.",
      items: [
        { t: "Buổi sáng", b: "Kiến thức AI cơ bản bằng lời dễ hiểu, cùng xem báo cáo và vẽ quy trình đã chọn." },
        { t: "Buổi chiều", b: "Chúng tôi xây bản mẫu từ dữ liệu xuất của bạn ngay trước mắt bạn." },
        { t: "Bạn mang về", b: "Một bản mẫu, một kế hoạch một trang và câu trả lời thẳng thắn: làm tiếp, hay chưa phải lúc." },
      ],
    },
  },
  leaders: {
    title: "Ít việc phải đuổi theo. Một danh sách quyết định.",
    items: [
      { t: "Quyết định, không phải biểu đồ", b: "Mỗi sáng bạn thấy việc cần gật hay lắc, với hành động đã chuẩn bị sẵn." },
      { t: "Công việc tự tiến lên", b: "Nhắc việc, đặt thêm hàng và báo giá đi tiếp ngay khi đội ngũ của bạn duyệt." },
      { t: "Bằng chứng mỗi tháng", b: "Một báo cáo ngắn tính bằng baht và giờ làm, so với con số ghi lại trước khi bắt đầu." },
    ],
    addon: "Bổ sung",
  },
  team: {
    lead: "Reed phụ trách dự án của bạn từ cuộc gọi đầu tiên. Mỗi chuyên gia chịu trách nhiệm một phần.",
    does: [
      "Phụ trách dự án của bạn. Đến tận nơi, tìm hiểu cách công việc thực sự vận hành, rồi thiết kế và xây hệ thống cùng bạn.",
      "Xây các kết nối tới ERP và cơ sở dữ liệu của bạn, để kết quả đã duyệt vào đúng chỗ.",
      "Giải thích công việc của chúng tôi bằng lời dễ hiểu, để bạn biết mình nhận được gì.",
      "Thiết kế màn hình phê duyệt mà đội ngũ của bạn dùng, để mỗi quyết định rõ ràng và nhanh chóng.",
    ],
    check: {
      eyebrow: "Kiểm chứng", title: "Đừng chỉ tin lời chúng tôi.",
      items: [
        { t: "Kiểm tra chứng chỉ", b: "Mỗi chứng chỉ mở ngay trên trang web của đơn vị cấp." },
        { t: "Nói chuyện với kỹ sư", b: "Cuộc gọi đầu tiên là với chính người sẽ xây hệ thống cho bạn." },
        { t: "Xem trên dữ liệu của bạn", b: "Bắt đầu bằng đánh giá dữ liệu. Bạn đọc báo cáo trước khi xây bất cứ thứ gì." },
        { t: "Có văn bản rõ ràng", b: "Mỗi dự án đều có thỏa thuận xử lý dữ liệu, và những gì chúng tôi xây là của bạn." },
      ],
    },
  },
  caseSteps: {
    approve: "Người được chỉ định duyệt từng hành động cho đến khi đủ tin cậy.",
    expand: "Các kết nối, bản đồ và màn hình phê duyệt được dùng lại cho quy trình tiếp theo, nên nhanh hơn và ít tốn kém hơn.",
    expandArtifact: "Quy trình thứ hai trên cùng bản đồ",
  },
};

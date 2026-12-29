import type { SiteText } from "../site";

export const msSite: SiteText = {
  nav: { system: "Sistem", assessment: "Penilaian data" },
  stage: {
    aria: "Model 3D sistem: sistem sedia ada anda di bawah, kemudian penyambung, peta bersama, ejen AI dan skrin kelulusan, dengan tindakan yang diluluskan ditulis semula ke ERP.",
    hint: "Seret untuk memutar",
    labels: {
      erp: "ERP", excel: "Excel", accounting: "Perakaunan", line: "LINE OA", pos: "POS", email: "E-mel",
      customer: "Pelanggan", order: "Pesanan jualan", product: "Barang", stock: "Stok", supplier: "Pembekal", purchase: "Pesanan belian", shipment: "Penghantaran", invoice: "Invois",
      context: "Konteks", tools: "Alatan", guardrails: "Had", rules: "Peraturan anda", log: "Log keputusan", model: "Model AI",
      connectors: "Baca sahaja", writeback: "Ditulis semula ke ERP", learn: "Pembetulan jadi peraturan",
      L0: "Sistem anda", L1: "Penyambung", L2: "Peta bersama", L3: "Ejen AI", L4: "Kelulusan",
    },
    panel: {
      head: "CADANGAN TINDAKAN · DATA CONTOH", title: "Pesan semula pad brek BP-1042",
      rows: [["Stok cukup untuk", "6 hari"], ["Masa hantar pembekal", "10 hari"], ["Pesanan belian terbuka", "Tiada"], ["Cadangan pesanan", "220 unit"]],
      approve: "LULUS", edit: "UBAH", reject: "TOLAK", done: "DILULUSKAN · 180 UNIT · DRAF PO DICIPTA",
    },
  },
  contrast: {
    eyebrow: "ERP dan AI", title: "ERP anda menyimpan rekod. Kami menjadikannya bekerja bersama.",
    lead: "ERP ibarat kabinet fail: jualan, stok, pembelian dan kewangan masing-masing ada laci sendiri. Kami membina lapisan yang membaca merentasi setiap laci, mengesan apa yang bakal bermasalah, menyediakan penyelesaian, dan menulis semula tindakan yang diluluskan. ERP anda kekal sebagai rekod rasmi.",
    a: "Projek ERP biasa", b: "Guidance Innovations",
    rows: [
      ["Anda mengubah perniagaan mengikut perisian", "Kami menyesuaikan AI dengan cara anda bekerja"],
      ["Berbulan-bulan sebelum hasil pertama", "Aliran kerja pertama berjalan dalam 2 hingga 6 minggu"],
      ["Merekod apa yang sudah berlaku", "Menandakan apa yang akan datang dan menyediakan tindakan"],
      ["Menggantikan sistem yang anda ada", "Bekerja di atasnya dan menulis semula hasilnya"],
      ["Tetapan dibuat sekali dan jarang disemak", "Pembetulan pasukan anda menjadi peraturan yang diluluskan, setiap minggu"],
    ],
  },
  model: { pause: "Jeda model", play: "Mainkan model" },
  story: {
    eyebrow: "Bagaimana sistem berfungsi", title: "Daripada satu baris dalam ERP kepada tindakan yang selesai.",
    lead: "Ikuti satu pesanan semula melalui seluruh sistem, daripada angka stok hingga pesanan belian.",
    erp: "Dalam istilah ERP", example: "Contoh · data sampel",
    steps: [
      { name: "Sistem anda", title: "Tiada apa yang diganti.", body: "ERP, perakaunan, Excel, LINE, POS dan e-mel kekal seperti sedia ada. Pasukan anda terus bekerja dengan alat yang mereka kenal.", erp: "Data induk, dokumen dan baki stok kekal di tempatnya. ERP tetap menjadi rekod rasmi.", trace: "Pad brek BP-1042: 38 unit dalam ERP. Masa hantar 10 hari pembekal pula ada dalam Excel." },
      { name: "Hubung", title: "Kami baca hanya apa yang satu aliran kerja perlukan.", body: "Setiap sumber ada penyambung dan kebenarannya sendiri. Setiap penyegerakan menyemak kunci yang hilang, data berganda dan nilai yang mustahil.", erp: "API jika ada, pengguna pangkalan data baca sahaja jika dibenarkan, atau eksport berjadual.", trace: "Stok, jualan dan pesanan belian terbuka dibaca pada 06:00. Tiada kunci hilang." },
      { name: "Peta", title: "Jadual berasingan menjadi satu perniagaan.", body: "Barang, pembekal, pesanan, stok dan pelanggan dihubungkan dalam satu peta bersama, supaya AI boleh melihat merentasi laci. Kami membinanya sekali dan menggunakannya semula untuk setiap aliran kerja seterusnya.", erp: "Data induk dan dokumen menjadi objek yang berkait, dengan kunci yang anda sudah guna.", trace: "BP-1042 → satu pembekal → tiada pesanan belian terbuka → 14 pesanan pelanggan minggu ini." },
      { name: "Ejen", title: "AI bekerja dalam had yang jelas.", body: "Ejen ialah model bersama perisian di sekelilingnya. Perisian itu menentukan apa yang model lihat, alat mana yang boleh digunakan dan apa yang tidak boleh dilakukan sama sekali.", erp: "Ejen ada pengguna dan kebenarannya sendiri. Pada mulanya ia boleh membaca dan mencadang. Ia tidak boleh mengepos.", trace: "Terjual 6 sehari, jadi 38 cukup untuk 6 hari. Masa hantar 10 hari. Cadang 220 unit." },
      { name: "Lulus", title: "Manusia yang membuat keputusan.", body: "Pembeli melihat tindakan, angka di sebaliknya dan sebabnya. Satu ketikan untuk meluluskan, mengubah atau menolak, di web atau di LINE.", erp: "Langkah kelulusan dengan nama pelulus, had jumlah dan sebab yang direkodkan.", trace: "Pembeli menukar 220 kepada 180. Sebab: bengkel tutup semasa Songkran." },
      { name: "Tulis semula", title: "Hasilnya masuk ke ERP anda.", body: "Tindakan yang diluluskan kembali ke sistem asalnya, jadi tiada siapa menaip dua kali dan tiada siapa menyimpan dua versi.", erp: "Melalui API atau fail import yang diterima ERP anda, jadi semakannya sendiri tetap berjalan. Jika gagal, ia dipaparkan sebagai “diluluskan, belum ditulis”.", trace: "Draf pesanan belian 180 unit dicipta. Nama, masa dan sebab direkodkan." },
      { name: "Belajar", title: "Setiap pembetulan menjadikannya lebih baik.", body: "Apabila pembetulan yang sama berulang, sistem mendraf satu peraturan. Pengurus meluluskannya, dan ia diuji dengan keputusan lalu sebelum digunakan.", erp: "Peraturan ada versi, pemilik, tarikh, contoh dan tarikh luput. Mana-mana peraturan boleh dimatikan.", trace: "Perubahan yang sama sebelum tiga cuti. Cadangan peraturan: kurangkan pesanan sebelum cuti panjang." },
    ],
    link: "Lihat butiran untuk pasukan ERP dan IT",
  },
  assess: {
    eyebrow: "Mula di sini", title: "Lihat perniagaan anda dalam data anda sendiri, sebelum kami membina apa-apa.",
    lead: "Hantar eksport daripada sistem yang anda sudah guna. Alat penilaian kami, Guidance Nexus, menyemaknya, mencari bagaimana jabatan anda berkait dan menunjukkan apa yang dinyatakan oleh angka.",
    steps: [
      { t: "Hubungkan fail anda", b: "Kami mencari bagaimana jabatan anda berkait. Seorang manusia meluluskan setiap kaitan." },
      { t: "Apa yang ditunjukkan angka", b: "Setiap angka dikira daripada data anda, dan anda boleh membukanya untuk melihat caranya." },
      { t: "Di mana bertindak dahulu", b: "Dapatan berserta bukti, penjelasan lain dan tahap keyakinan yang jujur." },
      { t: "Laporan anda", b: "Angka yang sama, pelan tindakan, dan data tambahan yang boleh mengesahkan setiap dapatan." },
    ],
    honesty: "Kami beritahu sejauh mana kami yakin. Jika sesuatu corak hanya korelasi, atau data terlalu lama atau terlalu sedikit, laporan akan menyatakannya.",
    button: "Tempah penilaian dengan Guidance Innovations", more: "Bagaimana penilaian berjalan",
  },
  loop: {
    eyebrow: "Gelung pembelajaran", title: "Ia bertambah baik setiap minggu, dan pasukan anda kekal memegang kawalan.",
    lead: "Model AI tidak berubah. Yang bertambah baik ialah pengetahuannya tentang perniagaan anda, dan peraturan yang diluluskan pasukan anda.",
    tag: "Contoh · semakan duti untuk pengimport", item: "Pendakap keluli, asal Vietnam", from: "Duti 5%", to: "Duti 0%", reason: "ASEAN Form D dilampirkan",
    ask: "Pembetulan sama, 5 kali. Simpan sebagai peraturan?", rule: "Jika asal dalam ASEAN dan Form D yang sah dilampirkan, gunakan kadar keutamaan.",
    yes: "Luluskan peraturan", saved: "Peraturan aktif · diuji dengan keputusan lalu dahulu",
    steps: ["AI mencadangkan", "Pasukan anda membetulkan, dengan sebab", "Pengurus meluluskan peraturan"],
  },
  proof: {
    eyebrow: "Bukti", title: "Diukur dalam baht dan jam.",
  },
  ways: { eyebrow: "Cara menjalankannya", title: "Awan, di pejabat anda, atau kedua-duanya.", lead: "Alat kami sudah berfungsi dengan Claude, OpenAI, Gemini, DeepSeek, Qwen dan lain-lain, atau dengan model yang berjalan di pejabat anda. Anda boleh bermula di awan dan berpindah kemudian tanpa membina semula.", link: "Lihat ke mana data anda pergi" },
  workflow: { eyebrow: "Satu aliran kerja, dari mula hingga akhir", title: "Apa yang AI buat, dan siapa yang memutuskan.", labels: { trigger: "Bermula apabila", reads: "AI membaca", prepares: "AI menyediakan", approves: "Siapa meluluskan", writes: "Ditulis semula ke", metric: "Apa yang kami ukur" } },
  workflows: {
    factories: { trigger: "Penghantaran pembekal lewat dan barisan akan kekurangan bahan", reads: "Pesanan belian terbuka, stok, pelan pengeluaran", prepares: "Mesej kepada pembekal dan pelan yang disemak semula", approves: "Pengurus pembelian", writes: "Tarikh jangkaan pada pesanan belian", metric: "Barisan terhenti kerana kekurangan bahan" },
    logistics: { trigger: "Satu perjalanan ketinggalan daripada waktu penghantarannya", reads: "GPS, penghantaran, pesanan pelanggan", prepares: "Susunan hentian baharu dan makluman LINE kepada pelanggan", approves: "Penyelaras penghantaran", writes: "Status perjalanan, dan sembang LINE pelanggan", metric: "Kadar tepat masa dan panggilan aduan" },
    hotels: { trigger: "Tetamu menghantar mesej, siang atau malam", reads: "Tempahan, peraturan hotel, jawapan lalu", prepares: "Jawapan dalam bahasa tetamu, atau serahan kepada staf", approves: "Kaunter hadapan, untuk perkara luar biasa", writes: "Permintaan dalam senarai tugas hotel", metric: "Masa menjawab dan jam kerja kaunter hadapan" },
    travel: { trigger: "Pertanyaan masuk melalui LINE, WeChat atau e-mel", reads: "Senarai harga, musim, nota kekosongan", prepares: "Sebut harga lengkap, sedia dihantar", approves: "Staf jualan", writes: "Sebut harga dan prospek dalam senarai jualan anda", metric: "Masa dari pertanyaan hingga sebut harga" },
    restaurants: { trigger: "Semua cawangan tutup pada waktu malam", reads: "POS, pembelian, pembaziran, resipi", prepares: "Satu perkara untuk dibaiki hari ini bagi setiap pengurus cawangan", approves: "Pengurus kawasan", writes: "Tugas untuk setiap cawangan", metric: "Kos makanan dan pembaziran" },
    importers: { trigger: "Satu penghantaran ditempah", reads: "Data induk barang, pembekal, sijil, ikrar lalu", prepares: "Kod kastam, anggaran duti dan dokumen", approves: "Pegawai kastam atau broker anda", writes: "Kod dan status sijil pada rekod barang", metric: "Jam bagi setiap penghantaran dan duti terlebih bayar" },
  },
  system: {
    eyebrow: "Untuk pasukan ERP dan IT", title: "Dibina di atas ERP anda, bukan sebagai gantinya.",
    lead: "Jika anda mengurus ERP, anda sudah tahu kebanyakannya. Berikut setiap bahagian dalam istilah yang anda guna setiap hari.",
    explore: "Pilih satu lapisan, atau seret untuk memutar model",
    map: {
      eyebrow: "Idea yang sama, lapisan baharu", title: "Apa yang anda kenal, dan menjadi apa ia.", lead: "Tiada apa di sini yang memerlukan anda mengubah tetapan ERP.",
      a: "Dalam ERP anda", b: "Dalam lapisan kami",
      rows: [
        ["Data induk: barang, pelanggan, pembekal", "Objek dalam satu peta bersama, dengan kunci yang anda sudah guna"],
        ["Pesanan jualan, pesanan belian, invois", "Dokumen berkait, diikuti dari pesanan hingga bayaran merentasi setiap sistem"],
        ["Paras pesanan semula dan perancangan", "Dikekalkan. Ejen turut menimbang masa hantar, cuti dan pembetulan lalu, serta menerangkan sebabnya"],
        ["Aliran kelulusan", "Lulus, ubah atau tolak, dengan nama orang dan sebabnya"],
        ["Mengepos dokumen", "Ditulis semula melalui antara muka yang diterima ERP anda, jadi semakannya sendiri tetap berjalan"],
        ["Pengguna dan kebenaran", "Ejen ada penggunanya sendiri, dengan hak membaca dan menulis yang berasingan"],
        ["Log perubahan", "Log keputusan: apa yang dicadangkan, data yang digunakan, siapa memutuskan dan mengapa"],
      ],
    },
    io: {
      eyebrow: "Data masuk, tindakan keluar", title: "Bagaimana kami membaca, dan bagaimana kami menulis.", read: "Membaca", write: "Menulis semula",
      reads: [
        { t: "API", b: "Pilihan pertama jika ERP atau vendornya menyediakannya." },
        { t: "Pengguna pangkalan data baca sahaja", b: "Jika dibenarkan. Ia boleh melihat, tetapi tidak boleh mengubah satu baris pun." },
        { t: "Eksport berjadual", b: "CSV atau Excel mengikut jadual. Sesuai dengan hampir semua sistem." },
      ],
      writes: [
        { t: "API", b: "Mencipta dokumen sebagai draf, di bawah pengguna ejen sendiri." },
        { t: "Fail import", b: "Dalam format yang ERP anda sudah terima." },
        { t: "Tugas untuk manusia", b: "Jika tiada cara selamat untuk menulis, seseorang memasukkannya dengan semuanya sudah disediakan." },
      ],
      fail: "Jika penulisan semula gagal, tindakan itu kekal “diluluskan, belum ditulis” dan naik ke bahagian atas ringkasan harian. Tiada apa yang hilang secara senyap.",
    },
    split: {
      eyebrow: "Sempadan yang jelas", title: "Apa yang kekal, dan apa yang kami tambah.", stays: "Kekal dalam ERP anda", adds: "Lapisan kami menambah",
      staysItems: ["Rekod rasmi setiap transaksi", "Baki dan penilaian stok", "Catatan perakaunan, cukai dan invois", "Pengguna, peranan dan penutupan tempoh"],
      addsItems: ["Satu peta merentasi ERP, Excel, LINE dan perakaunan", "Amaran awal berserta tindakan yang sudah disediakan", "Kelulusan dengan sebab yang direkodkan", "Peraturan yang bertambah baik daripada pembetulan pasukan anda"],
    },
    ladder: {
      eyebrow: "Kepercayaan yang diperoleh", title: "Automasi perlu diperoleh, satu tindakan pada satu masa.", lead: "Setiap jenis tindakan naik tahap hanya apabila angka dan pemiliknya bersetuju. Jika pembetulan meningkat, ia turun semula.",
      steps: [
        { t: "Bayangan", b: "AI mencadang secara senyap. Kami membandingkannya dengan apa yang dibuat oleh staf anda.", up: "Sasaran biasa: 90% sepadan selama 2 minggu" },
        { t: "Lulus", b: "Setiap tindakan memerlukan satu ketikan daripada orang yang dinamakan.", up: "Sasaran biasa: 95% diluluskan tanpa ubah selama 2 hingga 4 minggu" },
        { t: "Automatik, dengan semakan", b: "Tindakan berisiko rendah berjalan sendiri, dan senarai harian menunjukkan apa yang dibuat. Pembayaran tidak sekali-kali.", up: "Pembetulan bertambah? Kembali ke Lulus" },
      ],
    },
    log: {
      eyebrow: "Jejak audit", title: "Setiap keputusan boleh diterangkan kemudian.", lead: "Inilah rekod yang disimpan bagi setiap tindakan, sama ada diluluskan, diubah atau ditolak.", tag: "Log keputusan · rekod contoh",
      rows: [["keputusan", "D-0042 · pesan semula"], ["barang", "BP-1042 pad brek"], ["data digunakan", "stok, jualan 90 hari, masa hantar"], ["dicadangkan", "220 unit"], ["muktamad", "180 unit"], ["diputuskan oleh", "Pembeli · diubah"], ["sebab", "Bengkel tutup semasa Songkran"], ["ditulis semula", "Draf PO · 10:42"]],
    },
    faq: {
      eyebrow: "Soalan daripada pasukan ERP", title: "Apa yang pasukan IT anda akan tanya.",
      items: [
        { q: "ERP kami sudah ada amaran pesanan semula. Mengapa perlu ini?", a: "Jika ia berfungsi dan digunakan, kekalkan, dan kami bermula di tempat lain. Selalunya parasnya ditetapkan sekali dan tidak pernah dikemas kini, atau sebab untuk bertindak berada di luar ERP: mesej pembekal, cuti, helaian Excel. Jurang itulah tempat kami bekerja." },
        { q: "Adakah anda menulis terus ke pangkalan data kami?", a: "Tidak. Kami menulis melalui API atau fail import yang diterima ERP anda, jadi pengesahan, penomboran dan kebenarannya sendiri tetap terpakai. Jika tiada jalan yang selamat, seseorang memasukkan tugas yang sudah disediakan." },
        { q: "ERP mana yang boleh anda gunakan?", a: "Mana-mana sistem yang ada API, pengguna pangkalan data baca sahaja atau eksport. SAP Business One, Odoo dan Express biasa digunakan di Thailand. Kami mengesahkan laluan sebenar untuk sistem anda sebelum skop dipersetujui." },
        { q: "Bagaimana jika AI salah?", a: "Pada mulanya tiada apa yang ditulis tanpa kelulusan manusia. Cadangan yang salah dibetulkan dengan sebab, dan pembetulan itu digunakan untuk memperbaiki peraturan." },
        { q: "Perlukah gudang data atau projek pembersihan dahulu?", a: "Tidak. Kami menghubungkan hanya apa yang diperlukan aliran kerja pertama, biasanya 5 hingga 10 jenis rekod, dan membaiki masalah data yang menjejaskan aliran kerja itu." },
        { q: "Apa yang kami simpan jika berhenti bekerjasama?", a: "ERP dan datanya tidak disentuh. Anda juga menyimpan dokumentasi peta, peraturan, log keputusan dan panduan pentadbir." },
      ],
    },
  },
  assessPage: {
    eyebrow: "Penilaian data", title: "Lihat bagaimana perniagaan anda sebenarnya berjalan.",
    lead: "Sebelum membina apa-apa, kami membaca eksport daripada sistem yang anda sudah guna dan menunjukkan apa yang dinyatakannya, sejauh mana kami yakin, dan di mana patut bertindak dahulu.",
    send: {
      eyebrow: "Apa yang perlu dihantar", title: "Eksport yang boleh anda buat hari ini.", items: ["Jualan dan pesanan", "Stok dan barang", "Pembelian dan pembekal", "Invois dan bayaran", "Pemulangan atau aduan", "Penghantaran"],
      note: "CSV atau Excel, terus daripada ERP, POS atau sistem perakaunan anda. Tidak perlu semuanya. Kami menetapkan senarainya dalam panggilan pertama.",
    },
    how: { eyebrow: "Bagaimana ia berjalan", title: "Empat langkah. Setiap satu disemak oleh manusia." },
    ai: {
      eyebrow: "Apa yang AI lihat", title: "AI melihat bentuk data anda, bukan baris datanya.", lead: "Angka dikira oleh perisian, bukan AI. AI membantu membaca nama lajur dan mendraf dapatan, dan tidak pernah mengira atau mengubah angka.",
      seesT: "Dihantar, hanya dengan kebenaran", sees: ["Nama set data dan lajur", "Jenis, julat tarikh dan kadar pengisian", "Corak yang disamarkan, seperti AAA-99999", "Jumlah yang disemak, untuk mendraf dapatan"],
      neverT: "Tidak pernah dihantar", never: ["Baris data anda", "Fail anda", "Nama syarikat anda", "Nota kami"],
      foot: "Setiap permintaan ditunjukkan sebelum dihantar, kemudian direkodkan. Penilaian juga boleh berjalan tanpa AI langsung.",
    },
    next: {
      eyebrow: "Apa seterusnya", title: "Daripada laporan kepada prototaip yang berfungsi.",
      steps: [
        { t: "Kami menerangkan laporan", b: "Apa yang kami temui, apa yang belum dapat dipastikan, dan tindakan mana yang perlu dibuat dahulu." },
        { t: "Bootcamp 1 hingga 2 hari", b: "Kami membina prototaip tindakan itu, pada data anda, bersama pasukan anda." },
        { t: "Cadangan dengan skop jelas", b: "Skop dan garis masa untuk aliran kerja pertama anda. Jika AI bukan penyelesaian yang betul, kami akan memberitahu." },
      ],
    },
    data: { eyebrow: "Fail anda", text: "Eksport anda disimpan dan dianalisis pada mesin kami sendiri. Sebelum anda menghantar apa-apa, kami bersetuju secara bertulis berapa lama fail disimpan dan bila ia dipadamkan." },
  },
  work: {
    boot: {
      eyebrow: "Mini bootcamp", title: "Satu atau dua hari. Satu prototaip yang berfungsi.", lead: "Selepas penilaian, kami mengambil peluang teratas dan membinanya bersama pasukan anda, pada data anda sendiri.",
      items: [
        { t: "Pagi", b: "Asas AI dalam bahasa mudah, semakan laporan anda, dan peta aliran kerja yang dipilih." },
        { t: "Petang", b: "Kami membina prototaip daripada eksport anda sambil anda melihat." },
        { t: "Anda pulang dengan", b: "Prototaip, pelan satu halaman dan jawapan jujur: teruskan, atau belum lagi." },
      ],
    },
  },
  leaders: {
    title: "Kurang perkara untuk dikejar. Satu senarai keputusan.",
    items: [
      { t: "Keputusan, bukan carta", b: "Setiap pagi anda melihat apa yang memerlukan ya atau tidak daripada anda, dengan tindakannya sudah disediakan." },
      { t: "Kerja yang bergerak sendiri", b: "Peringatan, pesanan semula dan sebut harga bergerak sebaik sahaja pasukan anda meluluskannya." },
      { t: "Bukti setiap bulan", b: "Laporan ringkas dalam baht dan jam, dibandingkan dengan angka yang dicatat sebelum kami bermula." },
    ],
    addon: "Tambahan",
  },
  team: {
    lead: "Reed mengetuai projek anda sejak panggilan pertama. Setiap pakar bertanggungjawab atas satu bahagian.",
    does: [
      "Mengetuai projek anda. Masuk ke operasi anda, memahami cara ia sebenarnya berjalan, kemudian mereka bentuk dan membina sistem bersama anda.",
      "Membina sambungan ke ERP dan pangkalan data anda, supaya hasil yang diluluskan masuk ke tempat yang betul.",
      "Menerangkan kerja kami dalam bahasa mudah, supaya anda tahu apa yang anda dapat.",
      "Mereka bentuk skrin kelulusan yang digunakan pasukan anda, supaya setiap keputusan jelas dan pantas.",
    ],
    check: {
      eyebrow: "Semak kami", title: "Jangan percaya kata-kata kami sahaja.",
      items: [
        { t: "Semak sijil", b: "Setiap satu dibuka di laman web pengeluarnya sendiri." },
        { t: "Bercakap dengan jurutera", b: "Panggilan pertama anda ialah dengan orang yang akan membina sistem anda." },
        { t: "Lihat pada data anda sendiri", b: "Mulakan dengan penilaian data. Anda membaca laporan sebelum apa-apa dibina." },
        { t: "Dapatkan secara bertulis", b: "Setiap projek ada perjanjian pemprosesan data, dan apa yang kami bina adalah milik anda." },
      ],
    },
  },
  caseSteps: {
    approve: "Orang yang dinamakan meluluskan setiap tindakan sehingga ia dipercayai.",
    expand: "Sambungan, peta dan skrin kelulusan digunakan semula untuk aliran kerja seterusnya, jadi ia lebih cepat dan lebih murah.",
    expandArtifact: "Aliran kerja kedua pada peta yang sama",
  },
};

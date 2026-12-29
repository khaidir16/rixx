import type { ServiceId } from "@/data/services";

type ServiceDetail = { lead: string; work: readonly string[]; prepare: readonly string[] };

export const SERVICE_DETAILS: Readonly<Record<ServiceId, ServiceDetail>> = {
  website: {
    lead: "Website untuk usaha, organisasi, tugas, atau acara, dari satu halaman sampai sistem dengan basis data.",
    work: [
      "Profil usaha atau organisasi",
      "Toko online dengan katalog dan keranjang",
      "Sistem informasi dengan login dan basis data",
      "Landing page untuk promosi atau pendaftaran",
      "Perbaikan website yang sudah ada",
    ],
    prepare: ["Tujuan website dan siapa pengunjungnya", "Teks, logo, dan foto yang ingin ditampilkan", "Contoh website yang Anda suka", "Nama domain, kalau sudah punya"],
  },
  paper: {
    lead: "Pendampingan naskah informatika untuk jurnal SINTA atau Scopus. Anda tetap penulis dan pemegang keputusan ilmiahnya.",
    work: [
      "Mencari celah penelitian dan jurnal yang cakupannya cocok",
      "Menyiapkan data, melatih model, dan menguji hasilnya",
      "Menyunting alur, tata bahasa, dan bahasa Inggris akademik",
      "Menyesuaikan template jurnal dan sitasi Mendeley",
      "Menata kode dan data supaya hasilnya bisa diulang",
      "Membantu menanggapi komentar reviewer",
    ],
    prepare: ["Topik atau naskah yang sudah ada", "Data penelitian, kalau sudah tersedia", "Jurnal tujuan dan panduan penulisnya", "Komentar reviewer, untuk naskah yang sedang direvisi"],
  },
  dokumen: {
    lead: "Pengetikan dan perapian dokumen dari foto, tulisan tangan, atau file yang formatnya berantakan.",
    work: [
      "Mengetik ulang dari foto, hasil pindai, atau tulisan tangan",
      "Merapikan makalah: margin, penomoran, daftar isi, dan daftar pustaka",
      "Menyusun laporan kegiatan atau kantor dari data dan catatan Anda",
      "Merapikan tabel, gambar, dan rumus",
      "Membuat proposal, surat, CV, dan slide presentasi",
    ],
    prepare: ["Foto atau file bahan yang terbaca jelas", "Panduan format dari kampus, sekolah, atau kantor", "Jumlah halaman dan bentuk file yang diminta", "Untuk tugas kuliah atau sekolah: isi dan gagasan dari Anda sendiri"],
  },
  mobile: {
    lead: "Aplikasi untuk Android dan iPhone yang bisa berbagi kode dengan versi webnya.",
    work: ["Aplikasi Android dalam bentuk file APK", "Aplikasi iPhone dalam bentuk file IPA", "Aplikasi dari website yang sudah ada", "Aplikasi yang terhubung ke basis data"],
    prepare: ["Daftar fitur yang paling penting", "Gambar atau contoh tampilan yang Anda suka", "Logo dan warna yang dipakai", "Akun pengembang Google Play atau Apple, kalau aplikasinya akan masuk toko aplikasi"],
  },
  data: {
    lead: "Data mentah diolah menjadi grafik, peta, atau model prediksi yang bisa dijelaskan.",
    work: ["Membersihkan dan menggabungkan data", "Membuat dasbor atau peta interaktif", "Melatih dan menguji model machine learning", "Menjelaskan hasil model dengan SHAP", "Menyiapkan grafik untuk laporan atau paper"],
    prepare: ["Data dalam bentuk Excel, CSV, atau basis data", "Pertanyaan yang ingin dijawab dengan data itu", "Penjelasan arti tiap kolom", "Aturan kerahasiaan data, kalau ada"],
  },
  belajar: {
    lead: "Situs belajar yang bisa dipakai siswa di kelas dan dipantau pengajarnya.",
    work: ["Materi yang dibaca langkah demi langkah", "Kuis, pretest, dan posttest dengan nilai otomatis", "Lembar kerja yang bisa diisi di browser", "Permainan kelas, seperti mencocokkan kartu", "Mode dosen atau guru untuk melihat hasil"],
    prepare: ["Materi dan tujuan pembelajaran", "Model pembelajaran yang dipakai", "Soal dan kunci jawaban", "Jenjang dan jumlah peserta"],
  },
  undangan: {
    lead: "Undangan dalam bentuk halaman web. Tiap tamu mendapat tautan dengan namanya sendiri.",
    work: ["Nama tamu di sampul undangan", "Hitung mundur menuju hari acara", "Jadwal acara yang bisa disimpan ke kalender", "Konfirmasi kehadiran lewat WhatsApp", "Foto kedua mempelai dan galeri foto",
      "Lagu pilihan, ilustrasi, dan warna yang disesuaikan dengan tema acara"],
    prepare: ["Nama lengkap yang ditulis di undangan", "Tanggal, jam, dan tempat acara", "Daftar tamu", "Foto, kalau ingin ditampilkan"],
  },
  lain: {
    lead: "Pekerjaan digital lain yang belum ada di daftar. Ceritakan dulu kebutuhannya, nanti saya jawab bisa atau tidak.",
    work: ["Skrip untuk pekerjaan yang berulang", "Bot untuk mengirim atau mencatat pesan", "Mengubah format banyak file sekaligus", "Mengambil data dari situs yang mengizinkannya"],
    prepare: ["Langkah kerja yang sekarang dilakukan secara manual", "Contoh masukan dan hasil yang diinginkan", "Aplikasi atau akun yang dipakai"],
  },
};

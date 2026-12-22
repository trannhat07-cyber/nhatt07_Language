# Language Learning Hub (Chinese & English)

Trang web cá nhân quản lý tiến độ tự học **Tiếng Trung (Giáo trình Hán Ngữ Quyển 1 + HSK 1)** và **Tiếng Anh (IT / Networking)**.

🌐 **Web UI (GitHub Pages):** https://trannhat07-cyber.github.io/nhatt07_Language/

---

## Tính Năng Chính
- **Tổng quan & Lịch 7/7 ngày:** Tự động nổi bật lịch học hôm nay (đồng bộ Google Calendar) và tiến độ hoàn thành 15 bài Hán Ngữ Quyển 1.
- **Checklist 15 bài + Ghi chú:** Tích từng mục (*Video*, *Từ vựng & Viết*, *Bài tập & Nghe*) và lưu ghi chú riêng từng bài ngay trên trình duyệt.
- **Flashcard & Nghe phát âm (`zh-CN`):** Lật thẻ từ vựng Hán Ngữ, bấm nghe phát âm chuẩn và tự thêm thẻ mới cho ca ôn 35 phút mỗi tối.
- **Sổ từ Tiếng Anh IT / Networking:** Lưu & tìm nhanh thuật ngữ từ *Learning Modern Linux* và tài liệu mạng.
- **Đồng hồ học (35p / 25p / 15p)** + **Chế độ Sáng / Tối** + **Xuất / Nhập JSON sao lưu**.

---

## Cấu Trúc Thư Mục

```text
Language/
├── index.html                         # Giao diện chính Web UI
├── styles.css                         # Giao diện responsive + Dark Mode
├── app.js                             # Logic checklist, flashcard, audio, timer & localStorage
├── README.md
├── Chinese/
│   ├── 00_Lo_Trinh_Han_Ngu_Q1.md      # Lộ trình 8 tuần + checklist 15 bài + link Drive
│   └── 00_Mau_Ghi_Chu_Bai_Hoc.md      # Mẫu ghi chú từ vựng, ngữ pháp & đặt câu
└── English/
    └── 00_Lo_Trinh_Tieng_Anh.md       # Lộ trình Tiếng Anh IT/Networking & link Slide
```

*(Các file nặng như `.pdf`, `.mp3`, `.mp4` được loại trừ trong `.gitignore` và lưu trên Google Drive `H:\My Drive\Language\`.)*

// Bộ 8 Đề Thi Học Kì I Toán Lớp 3 + Đề 9 Luyện Thêm (từ file ĐỀ THI TOÁN 3 của Sữa)
// Mọi câu hỏi, hình ảnh và phép tính đã được kiểm toán chính xác 100%
const EXAM_SETS = [
  {
    id: "de1",
    title: "Đề số 1",
    subtitle: "8 câu Trắc nghiệm + 8 câu Tự luận • Nhiệt kế, Trung điểm, Gạo 2 buổi",
    emoji: "📘",
    questions: [
      {
        id: "d1_1", part: "Phần I • Trắc nghiệm",
        q: "Bài 1: Số “Bảy trăm linh ba” viết là:",
        options: ["7 003", "73", "703", "730"],
        answer: 2,
        exp: "“Bảy trăm linh ba” gồm 7 trăm, 0 chục, 3 đơn vị → viết là 703."
      },
      {
        id: "d1_2", part: "Phần I • Trắc nghiệm",
        q: "Bài 2: 1/4 của 28 kg là:",
        options: ["21 kg", "112 kg", "7 kg", "8 kg"],
        answer: 2,
        exp: "Muốn tìm 1/4 của 28 kg, ta lấy 28 : 4 = 7 (kg)."
      },
      {
        id: "d1_3", part: "Phần I • Trắc nghiệm",
        q: "Bài 3: Quan sát hình dưới đây. Trung điểm của đoạn thẳng AB là điểm nào?",
        img: "toan-de-images/image1.png",
        options: ["Điểm I", "Điểm H", "Điểm B", "Điểm K"],
        answer: 0,
        exp: "Đoạn thẳng AB dài 8 vạch (8 cm). Điểm I nằm ở vạch thứ 4 (AI = IB = 4 cm) nên I là trung điểm của AB."
      },
      {
        id: "d1_4", part: "Phần I • Trắc nghiệm",
        q: "Bài 4: Gấp 6 lên 9 lần được:",
        options: ["60", "45", "54", "15"],
        answer: 2,
        exp: "Gấp 6 lên 9 lần ta nhân: 6 × 9 = 54."
      },
      {
        id: "d1_5", part: "Phần I • Trắc nghiệm",
        q: "Bài 5: Quan sát hình, nhiệt kế dưới đây chỉ bao nhiêu độ?",
        img: "toan-de-images/image2.jpeg",
        options: ["34 °C", "42 °C", "32 °C", "30 °C"],
        answer: 2,
        exp: "Mỗi vạch nhỏ ứng với 2 °C. Cột đỏ cao hơn vạch 30 đúng 1 vạch nhỏ → 30 + 2 = 32 °C."
      },
      {
        id: "d1_6", part: "Phần I • Trắc nghiệm",
        q: "Bài 6: Giá trị của biểu thức 48 : 8 × 5 là:",
        options: ["240", "11", "38", "30"],
        answer: 3,
        exp: "Biểu thức chỉ có chia và nhân nên tính từ trái sang phải: 48 : 8 = 6; rồi 6 × 5 = 30."
      },
      {
        id: "d1_7", part: "Phần I • Trắc nghiệm",
        q: "Bài 7: Kết quả của phép tính 105 × 4 là:",
        options: ["109", "430", "420", "416"],
        answer: 2,
        exp: "105 × 4 = 420 (vì 100 × 4 = 400 và 5 × 4 = 20; 400 + 20 = 420)."
      },
      {
        id: "d1_8", part: "Phần I • Trắc nghiệm",
        q: "Bài 8: Số bé nhất có ba chữ số khác nhau là:",
        options: ["102", "123", "101", "100"],
        answer: 0,
        exp: "Hàng trăm bé nhất là 1, hàng chục bé nhất khác 1 là 0, hàng đơn vị bé nhất khác 1 và 0 là 2 → số 102."
      },
      {
        id: "d1_9", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1a: Đặt tính rồi tính: 576 + 288 = ?",
        options: ["864", "854", "764", "874"],
        answer: 0,
        exp: "576 + 288 = 864 (6+8=14 viết 4 nhớ 1; 7+8+1=16 viết 6 nhớ 1; 5+2+1=8)."
      },
      {
        id: "d1_10", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1b: Đặt tính rồi tính: 511 - 176 = ?",
        options: ["335", "345", "435", "325"],
        answer: 0,
        exp: "511 - 176 = 335 (kiểm tra lại: 335 + 176 = 511)."
      },
      {
        id: "d1_11", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1c & 1d: Kết quả của 240 × 2 và 570 : 5 lần lượt là:",
        options: ["480 và 114", "480 và 112", "460 và 114", "480 và 104"],
        answer: 0,
        exp: "240 × 2 = 480; 570 : 5 = 114 (vì 5:5=1; 7:5=1 dư 2; 20:5=4)."
      },
      {
        id: "d1_12", part: "Phần II • Tự luận (Đổi đơn vị)",
        q: "Bài 2a: Đổi đơn vị: 1 kg 700 g = ... g và 2 m 9 dm = ... dm",
        options: ["1 700 g và 29 dm", "170 g và 29 dm", "1 700 g và 209 dm", "1 070 g và 29 dm"],
        answer: 0,
        exp: "1 kg = 1 000 g → 1 000 + 700 = 1 700 g. 2 m = 20 dm → 20 + 9 = 29 dm."
      },
      {
        id: "d1_13", part: "Phần II • Tự luận (Đổi đơn vị)",
        q: "Bài 2b: Đổi đơn vị: 2 l = ... ml và 2 dm = ... mm",
        options: ["2 000 ml và 200 mm", "200 ml và 200 mm", "2 000 ml và 20 mm", "2 000 ml và 2 000 mm"],
        answer: 0,
        exp: "1 l = 1 000 ml → 2 l = 2 000 ml. 1 dm = 100 mm → 2 dm = 200 mm."
      },
      {
        id: "d1_14", part: "Phần II • Tự luận (Toán 2 lời giải)",
        q: "Bài 3: Buổi sáng cửa hàng bán được 151 kg gạo, buổi chiều bán được số gạo gấp đôi buổi sáng. Hỏi cả ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?",
        options: ["453 kg", "302 kg", "451 kg", "353 kg"],
        answer: 0,
        exp: "Lời giải 1: Buổi chiều bán được là: 151 × 2 = 302 (kg). Lời giải 2: Cả ngày bán được là: 151 + 302 = 453 (kg). Đáp số: 453 kg gạo."
      },
      {
        id: "d1_15", part: "Phần II • Tự luận (Tìm ?)",
        q: "Bài 4: Tìm số thích hợp thay cho dấu ? trong: a) 520 - ? = 177 và b) ? + 238 = 696",
        options: ["a) 343 và b) 458", "a) 353 và b) 458", "a) 343 và b) 468", "a) 697 và b) 458"],
        answer: 0,
        exp: "a) Tìm số trừ: 520 - 177 = 343. b) Tìm số hạng: 696 - 238 = 458."
      },
      {
        id: "d1_16", part: "Phần II • Tự luận (Nâng cao)",
        q: "Bài 5: Năm nay con 7 tuổi, tuổi bố gấp 4 lần tuổi con. Hỏi bố hơn con bao nhiêu tuổi?",
        options: ["21 tuổi", "28 tuổi", "35 tuổi", "11 tuổi"],
        answer: 0,
        exp: "Tuổi bố năm nay là: 7 × 4 = 28 (tuổi). Bố hơn con số tuổi là: 28 - 7 = 21 (tuổi)."
      }
    ]
  },

  {
    id: "de2",
    title: "Đề số 2",
    subtitle: "8 câu Trắc nghiệm + 8 câu Tự luận • Hình tròn, Tô màu 1/4, Trung điểm NB",
    emoji: "📗",
    questions: [
      {
        id: "d2_1", part: "Phần I • Trắc nghiệm",
        q: "Bài 1: Số 671 gồm:",
        options: [
          "7 trăm, 6 chục, 1 đơn vị",
          "1 trăm, 7 chục, 6 đơn vị",
          "6 trăm, 7 chục, 1 đơn vị",
          "6 trăm, 1 chục, 7 đơn vị"
        ],
        answer: 2,
        exp: "Số 671 có chữ số hàng trăm là 6, hàng chục là 7, hàng đơn vị là 1."
      },
      {
        id: "d2_2", part: "Phần I • Trắc nghiệm",
        q: "Bài 2: Hình nào dưới đây đã tô màu 1/4 hình?",
        options: [
          { text: "Hình A", img: "toan-de-images/image3.png" },
          { text: "Hình B", img: "toan-de-images/image4.png" },
          { text: "Hình C", img: "toan-de-images/image5.png" },
          { text: "Hình D", img: "toan-de-images/image6.png" }
        ],
        answer: 0,
        exp: "Hình A được chia làm 4 phần bằng nhau và tô màu 1 phần → đã tô màu 1/4 hình (B là 1/2, C là 1/5, D là 1/6)."
      },
      {
        id: "d2_3", part: "Phần I • Trắc nghiệm",
        q: "Bài 3: Bán kính của hình tròn dưới đây dài bao nhiêu?",
        img: "toan-de-images/image7.jpeg",
        options: ["6 cm", "10 cm", "24 cm", "12 cm"],
        answer: 0,
        exp: "Đường kính CD dài 12 cm → Bán kính bằng một nửa đường kính: 12 : 2 = 6 (cm)."
      },
      {
        id: "d2_4", part: "Phần I • Trắc nghiệm",
        q: "Bài 4: Giảm 36 đi 6 lần được:",
        options: ["42", "30", "6", "7"],
        answer: 2,
        exp: "Giảm đi 6 lần ta chia cho 6: 36 : 6 = 6."
      },
      {
        id: "d2_5", part: "Phần I • Trắc nghiệm",
        q: "Bài 5: 3 l = ... ml. Số thích hợp điền vào chỗ chấm là:",
        options: ["3 000", "300", "30 000", "30"],
        answer: 0,
        exp: "Vì 1 l = 1 000 ml nên 3 l = 3 000 ml."
      },
      {
        id: "d2_6", part: "Phần I • Trắc nghiệm",
        q: "Bài 6: Giá trị của biểu thức (15 + 34) × 4 là:",
        options: ["151", "196", "192", "94"],
        answer: 1,
        exp: "Tính trong ngoặc trước: 15 + 34 = 49. Sau đó nhân: 49 × 4 = 196."
      },
      {
        id: "d2_7", part: "Phần I • Trắc nghiệm",
        q: "Bài 7: Kết quả của phép chia 76 : 8 là:",
        options: ["8 (dư 12)", "10 (dư 4)", "9 (dư 4)", "9 (dư 5)"],
        answer: 2,
        exp: "8 × 9 = 72; 76 - 72 = 4 (4 < 8) → 76 : 8 = 9 (dư 4)."
      },
      {
        id: "d2_8", part: "Phần I • Trắc nghiệm",
        q: "Bài 8: Năm nay con 6 tuổi, tuổi mẹ gấp 5 lần tuổi con. Hỏi mẹ hơn con bao nhiêu tuổi?",
        options: ["24 tuổi", "36 tuổi", "30 tuổi", "11 tuổi"],
        answer: 0,
        exp: "Tuổi mẹ là: 6 × 5 = 30 (tuổi). Mẹ hơn con là: 30 - 6 = 24 (tuổi)."
      },
      {
        id: "d2_9", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1a & 1b: Kết quả của 418 + 144 và 902 - 217 lần lượt là:",
        options: ["562 và 685", "552 và 685", "562 và 695", "562 và 785"],
        answer: 0,
        exp: "418 + 144 = 562; 902 - 217 = 685 (kiểm tra: 685 + 217 = 902)."
      },
      {
        id: "d2_10", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1c & 1d: Kết quả của 169 × 2 và 664 : 4 lần lượt là:",
        options: ["338 và 166", "328 và 166", "338 và 164", "338 và 156"],
        answer: 0,
        exp: "169 × 2 = 338; 664 : 4 = 166 (6:4=1 dư 2; 26:4=6 dư 2; 24:4=6)."
      },
      {
        id: "d2_11", part: "Phần II • Tự luận (So sánh)",
        q: "Bài 2a & 2b: Điền dấu >, <, = vào chỗ chấm: a) 1 kg ... 900 g và b) 5 cm ... 54 mm",
        options: ["a) > và b) <", "a) > và b) >", "a) < và b) <", "a) = và b) <"],
        answer: 0,
        exp: "a) 1 kg = 1 000 g > 900 g → điền >. b) 5 cm = 50 mm < 54 mm → điền <."
      },
      {
        id: "d2_12", part: "Phần II • Tự luận (So sánh)",
        q: "Bài 2c & 2d: Điền dấu >, <, = vào chỗ chấm: c) 49 : 7 ... 6 và d) 387 g + 246 g ... 633 g",
        options: ["c) > và d) =", "c) < và d) =", "c) > và d) >", "c) = và d) ="],
        answer: 0,
        exp: "c) 49 : 7 = 7 > 6 → điền >. d) 387 + 246 = 633 g = 633 g → điền =."
      },
      {
        id: "d2_13", part: "Phần II • Tự luận (Toán 2 lời giải)",
        q: "Bài 3: Một sợi dây dài 72 m, người ta cắt đi 1/4 sợi dây. Hỏi sợi dây còn lại dài bao nhiêu mét?",
        options: ["54 m", "18 m", "68 m", "56 m"],
        answer: 0,
        exp: "Lời giải 1: Độ dài sợi dây đã cắt là: 72 : 4 = 18 (m). Lời giải 2: Sợi dây còn lại dài là: 72 - 18 = 54 (m). Đáp số: 54 m."
      },
      {
        id: "d2_14", part: "Phần II • Tự luận (Tìm ?)",
        q: "Bài 4: Tìm số thay cho dấu ? trong: a) ? + 136 = 729 và b) ? : 4 = 6",
        options: ["a) 593 và b) 24", "a) 583 và b) 24", "a) 593 và b) 10", "a) 693 và b) 24"],
        answer: 0,
        exp: "a) Tìm số hạng: 729 - 136 = 593. b) Tìm số bị chia: 6 × 4 = 24."
      },
      {
        id: "d2_15", part: "Phần II • Tự luận (Nâng cao)",
        q: "Bài 5: Đoạn thẳng AB dài 16 cm. M là trung điểm của AB, N là trung điểm của AM. Tính độ dài đoạn thẳng NB.",
        img: "toan-de-images/image8.png",
        options: ["12 cm", "8 cm", "4 cm", "10 cm"],
        answer: 0,
        exp: "M là trung điểm AB → AM = MB = 16 : 2 = 8 (cm). N là trung điểm AM → NM = 8 : 2 = 4 (cm). Vậy NB = NM + MB = 4 + 8 = 12 (cm)."
      }
    ]
  },

  {
    id: "de3",
    title: "Đề số 3",
    subtitle: "8 câu Trắc nghiệm + 8 câu Tự luận • Góc vuông, Thước đo mm, Rút về đơn vị",
    emoji: "📙",
    questions: [
      {
        id: "d3_1", part: "Phần I • Trắc nghiệm",
        q: "Bài 1: Số lớn nhất trong các số 581; 158; 185; 815 là:",
        options: ["158", "815", "581", "185"],
        answer: 1,
        exp: "So sánh hàng trăm: 8 > 5 > 1 → số lớn nhất là 815."
      },
      {
        id: "d3_2", part: "Phần I • Trắc nghiệm",
        q: "Bài 2: Kết quả của phép tính 7 × 9 là:",
        options: ["16", "70", "54", "63"],
        answer: 3,
        exp: "Bảng nhân 7: 7 × 9 = 63."
      },
      {
        id: "d3_3", part: "Phần I • Trắc nghiệm",
        q: "Bài 3: Góc nào dưới đây là góc vuông?",
        options: [
          { text: "Góc A", img: "toan-de-images/image9.jpeg" },
          { text: "Góc B", img: "toan-de-images/image10.jpeg" },
          { text: "Góc C", img: "toan-de-images/image11.jpeg" },
          { text: "Góc D", img: "toan-de-images/image12.jpeg" }
        ],
        answer: 2,
        exp: "Góc C là góc vuông (có ký hiệu ô vuông ở đỉnh góc)."
      },
      {
        id: "d3_4", part: "Phần I • Trắc nghiệm",
        q: "Bài 4: Số 56 gấp mấy lần số 8?",
        options: ["7 lần", "8 lần", "64 lần", "48 lần"],
        answer: 0,
        exp: "Muốn biết 56 gấp mấy lần 8 ta chia: 56 : 8 = 7 (lần)."
      },
      {
        id: "d3_5", part: "Phần I • Trắc nghiệm",
        q: "Bài 5: Quan sát thước đo, đoạn thẳng AB dài bao nhiêu mi-li-mét?",
        img: "toan-de-images/image13.jpeg",
        options: ["5 mm", "75 mm", "67 mm", "57 mm"],
        answer: 3,
        exp: "Điểm A ở vạch 0 cm, điểm B ở vạch 5 cm 7 mm = 57 mm."
      },
      {
        id: "d3_6", part: "Phần I • Trắc nghiệm",
        q: "Bài 6: Giá trị của biểu thức 40 : 8 × 6 là:",
        options: ["30", "240", "38", "11"],
        answer: 0,
        exp: "Tính từ trái sang phải: 40 : 8 = 5; rồi 5 × 6 = 30."
      },
      {
        id: "d3_7", part: "Phần I • Trắc nghiệm",
        q: "Bài 7: Kết quả của phép tính 860 : 5 là:",
        options: ["272", "172", "182", "171"],
        answer: 1,
        exp: "860 : 5 = 172 (8:5=1 dư 3; 36:5=7 dư 1; 10:5=2)."
      },
      {
        id: "d3_8", part: "Phần I • Trắc nghiệm",
        q: "Bài 8: Có 32 học sinh đi tham quan, mỗi xe chở được nhiều nhất 7 học sinh. Cần ít nhất bao nhiêu xe để chở hết số học sinh đó?",
        options: ["6 xe", "5 xe", "4 xe", "3 xe"],
        answer: 1,
        exp: "32 : 7 = 4 (dư 4 học sinh). Cần thêm 1 xe nữa để chở 4 bạn còn dư → 4 + 1 = 5 (xe)."
      },
      {
        id: "d3_9", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1a & 1b: Kết quả của 536 + 236 và 762 - 485 lần lượt là:",
        options: ["772 và 277", "762 và 277", "772 và 287", "772 và 377"],
        answer: 0,
        exp: "536 + 236 = 772; 762 - 485 = 277 (kiểm tra: 277 + 485 = 762)."
      },
      {
        id: "d3_10", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1c & 1d: Kết quả của 156 × 4 và 499 : 4 lần lượt là:",
        options: ["624 và 124 (dư 3)", "624 và 124 (dư 1)", "614 và 124 (dư 3)", "624 và 125 (dư 3)"],
        answer: 0,
        exp: "156 × 4 = 624. 499 : 4 = 124 (dư 3) vì 124 × 4 = 496 và 499 - 496 = 3."
      },
      {
        id: "d3_11", part: "Phần II • Tự luận (Biểu thức)",
        q: "Bài 2a: Tính giá trị biểu thức: 484 - 72 : 6 = ?",
        options: ["472", "462", "68", "482"],
        answer: 0,
        exp: "Nhân chia trước: 72 : 6 = 12. Sau đó trừ: 484 - 12 = 472."
      },
      {
        id: "d3_12", part: "Phần II • Tự luận (Biểu thức)",
        q: "Bài 2b: Tính giá trị biểu thức: (49 + 35) × 6 = ?",
        options: ["504", "259", "494", "514"],
        answer: 0,
        exp: "Tính trong ngoặc trước: 49 + 35 = 84. Sau đó nhân: 84 × 6 = 504."
      },
      {
        id: "d3_13", part: "Phần II • Tự luận (Toán 2 lời giải)",
        q: "Bài 3: Có 96 cái bánh xếp đều vào 8 hộp. Hỏi 4 hộp như thế có bao nhiêu cái bánh?",
        options: ["48 cái bánh", "12 cái bánh", "36 cái bánh", "52 cái bánh"],
        answer: 0,
        exp: "Lời giải 1: Mỗi hộp có số cái bánh là: 96 : 8 = 12 (cái). Lời giải 2: 4 hộp có số cái bánh là: 12 × 4 = 48 (cái). Đáp số: 48 cái bánh."
      },
      {
        id: "d3_14", part: "Phần II • Tự luận (Tìm ?)",
        q: "Bài 4: Tìm số thay cho dấu ? trong: a) 20 : ? = 4 và b) ? - 183 = 426",
        options: ["a) 5 và b) 609", "a) 80 và b) 609", "a) 5 và b) 243", "a) 5 và b) 509"],
        answer: 0,
        exp: "a) Tìm số chia: 20 : 4 = 5. b) Tìm số bị trừ: 426 + 183 = 609."
      },
      {
        id: "d3_15", part: "Phần II • Tự luận (Nâng cao)",
        q: "Bài 5: Tìm số có hai chữ số, biết chữ số hàng chục gấp 3 lần chữ số hàng đơn vị và tổng hai chữ số bằng 8.",
        options: ["62", "26", "31", "71"],
        answer: 0,
        exp: "Thử hàng đơn vị = 2 → hàng chục = 2 × 3 = 6. Kiểm tra tổng: 6 + 2 = 8 (đúng!). Vậy số đó là 62."
      }
    ]
  },

  {
    id: "de4",
    title: "Đề số 4",
    subtitle: "8 câu Trắc nghiệm + 8 câu Tự luận • Đĩa cân, Bán kính OA, Thùng sữa",
    emoji: "📕",
    questions: [
      {
        id: "d4_1", part: "Phần I • Trắc nghiệm",
        q: "Bài 1: Số liền sau của số 899 là:",
        options: ["909", "889", "898", "900"],
        answer: 3,
        exp: "Số liền sau của 899 là 899 + 1 = 900."
      },
      {
        id: "d4_2", part: "Phần I • Trắc nghiệm",
        q: "Bài 2: Đã tô màu vào một phần mấy của hình dưới đây?",
        img: "toan-de-images/image14.jpeg",
        options: ["1/6", "1/2", "1/5", "1/7"],
        answer: 0,
        exp: "Hình tròn chia làm 6 phần bằng nhau và tô màu 1 phần → đã tô màu 1/6 hình."
      },
      {
        id: "d4_3", part: "Phần I • Trắc nghiệm",
        q: "Bài 3: Trong hình tròn tâm O dưới đây, đoạn thẳng nào là bán kính?",
        img: "toan-de-images/image15.jpeg",
        options: ["OA", "MN", "AD", "CD"],
        answer: 0,
        exp: "Bán kính là đoạn thẳng nối tâm O với một điểm trên đường tròn → đoạn OA (còn CD là đường kính)."
      },
      {
        id: "d4_4", part: "Phần I • Trắc nghiệm",
        q: "Bài 4: Gấp 6 lên 7 lần rồi giảm đi 2 lần được:",
        options: ["23", "42", "21", "84"],
        answer: 2,
        exp: "Gấp 6 lên 7 lần: 6 × 7 = 42. Giảm đi 2 lần: 42 : 2 = 21."
      },
      {
        id: "d4_5", part: "Phần I • Trắc nghiệm",
        q: "Bài 5: Quả cam trên đĩa cân dưới đây cân nặng bao nhiêu?",
        img: "toan-de-images/image16.jpeg",
        options: ["7 kg", "600 g", "700 g", "800 g"],
        answer: 2,
        exp: "Đĩa cân thăng bằng với 3 quả cân: 500 g + 100 g + 100 g = 700 g."
      },
      {
        id: "d4_6", part: "Phần I • Trắc nghiệm",
        q: "Bài 6: Giá trị của biểu thức 66 + 33 × 5 là:",
        options: ["231", "495", "104", "241"],
        answer: 0,
        exp: "Nhân trước: 33 × 5 = 165. Sau đó cộng: 66 + 165 = 231."
      },
      {
        id: "d4_7", part: "Phần I • Trắc nghiệm",
        q: "Bài 7: Mỗi hộp có 18 cái bút. Hỏi 4 hộp như thế có bao nhiêu cái bút?",
        options: ["72 cái bút", "90 cái bút", "22 cái bút", "62 cái bút"],
        answer: 0,
        exp: "4 hộp có số cái bút là: 18 × 4 = 72 (cái bút)."
      },
      {
        id: "d4_8", part: "Phần I • Trắc nghiệm",
        q: "Bài 8: Hiệu của số lớn nhất có ba chữ số và số bé nhất có ba chữ số là:",
        options: ["900", "999", "889", "899"],
        answer: 3,
        exp: "Số lớn nhất có 3 chữ số là 999; số bé nhất có 3 chữ số là 100. Hiệu: 999 - 100 = 899."
      },
      {
        id: "d4_9", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1a & 1b: Kết quả của 506 + 258 và 900 - 256 lần lượt là:",
        options: ["764 và 644", "754 và 644", "764 và 654", "764 và 744"],
        answer: 0,
        exp: "506 + 258 = 764; 900 - 256 = 644 (kiểm tra: 644 + 256 = 900)."
      },
      {
        id: "d4_10", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1c & 1d: Kết quả của 160 × 2 và 624 : 6 lần lượt là:",
        options: ["320 và 104", "320 và 14", "310 và 104", "320 và 114"],
        answer: 0,
        exp: "160 × 2 = 320; 624 : 6 = 104 (6:6=1; 2:6=0; hạ 4 được 24:6=4 → nhớ số 0 ở giữa nhé!)."
      },
      {
        id: "d4_11", part: "Phần II • Tự luận (Đổi đơn vị)",
        q: "Bài 2a: Đổi đơn vị: 80 mm = ... cm và 5 l = ... ml",
        options: ["8 cm và 5 000 ml", "800 cm và 5 000 ml", "8 cm và 500 ml", "8 cm và 50 000 ml"],
        answer: 0,
        exp: "10 mm = 1 cm → 80 mm = 8 cm. 1 l = 1 000 ml → 5 l = 5 000 ml."
      },
      {
        id: "d4_12", part: "Phần II • Tự luận (Đổi đơn vị)",
        q: "Bài 2b: Đổi đơn vị: 5 cm 7 mm = ... mm và 2 m = ... cm",
        options: ["57 mm và 200 cm", "507 mm và 200 cm", "57 mm và 20 cm", "57 mm và 2 000 cm"],
        answer: 0,
        exp: "5 cm = 50 mm → 50 + 7 = 57 mm. 1 m = 100 cm → 2 m = 200 cm."
      },
      {
        id: "d4_13", part: "Phần II • Tự luận (Toán 2 lời giải)",
        q: "Bài 3: Một cửa hàng có 5 thùng sữa, mỗi thùng có 124 hộp. Cửa hàng đã bán 376 hộp sữa. Hỏi cửa hàng còn lại bao nhiêu hộp sữa?",
        options: ["244 hộp sữa", "620 hộp sữa", "254 hộp sữa", "344 hộp sữa"],
        answer: 0,
        exp: "Lời giải 1: Lúc đầu có số hộp sữa là: 124 × 5 = 620 (hộp). Lời giải 2: Còn lại số hộp sữa là: 620 - 376 = 244 (hộp). Đáp số: 244 hộp sữa."
      },
      {
        id: "d4_14", part: "Phần II • Tự luận (Tìm ?)",
        q: "Bài 4: Tìm số thay cho dấu ? trong: a) ? × 7 = 49 và b) ? : 3 = 6",
        options: ["a) 7 và b) 18", "a) 6 và b) 18", "a) 7 và b) 2", "a) 8 và b) 18"],
        answer: 0,
        exp: "a) Tìm thừa số: 49 : 7 = 7. b) Tìm số bị chia: 6 × 3 = 18."
      },
      {
        id: "d4_15", part: "Phần II • Tự luận (Nâng cao)",
        q: "Bài 5: Có 45 học sinh đi tham quan, mỗi xe chở được nhiều nhất 8 học sinh. Hỏi cần ít nhất bao nhiêu xe để chở hết số học sinh?",
        options: ["6 xe", "5 xe", "7 xe", "4 xe"],
        answer: 0,
        exp: "45 : 8 = 5 (dư 5 học sinh). Cần thêm 1 xe nữa cho 5 bạn còn dư → 5 + 1 = 6 (xe)."
      }
    ]
  },

  {
    id: "de5",
    title: "Đề số 5",
    subtitle: "8 câu Trắc nghiệm + 8 câu Tự luận • Hình vuông, 3 hình tròn O-I-K",
    emoji: "📒",
    questions: [
      {
        id: "d5_1", part: "Phần I • Trắc nghiệm",
        q: "Bài 1: Tổng của 226 và 278 là:",
        options: ["494", "504", "604", "404"],
        answer: 1,
        exp: "226 + 278 = 504 (6+8=14 viết 4 nhớ 1; 2+7+1=10 viết 0 nhớ 1; 2+2+1=5)."
      },
      {
        id: "d5_2", part: "Phần I • Trắc nghiệm",
        q: "Bài 2: Số thích hợp thay cho dấu ? trong phép tính ? × 9 = 81 là:",
        options: ["72", "9", "10", "90"],
        answer: 1,
        exp: "Tìm thừa số: 81 : 9 = 9."
      },
      {
        id: "d5_3", part: "Phần I • Trắc nghiệm",
        q: "Bài 3: Hình nào dưới đây là hình vuông?",
        options: [
          { text: "Hình A", img: "toan-de-images/image17.jpeg" },
          { text: "Hình B", img: "toan-de-images/image18.jpeg" },
          { text: "Hình C", img: "toan-de-images/image19.jpeg" },
          { text: "Hình D", img: "toan-de-images/image20.jpeg" }
        ],
        answer: 2,
        exp: "Hình C có 4 góc vuông và 4 cạnh bằng nhau là hình vuông (A: tam giác, B: hình chữ nhật, D: hình thoi)."
      },
      {
        id: "d5_4", part: "Phần I • Trắc nghiệm",
        q: "Bài 4: Trong phép chia cho 5, số dư lớn nhất có thể là:",
        options: ["1", "4", "6", "5"],
        answer: 1,
        exp: "Số dư luôn bé hơn số chia → chia cho 5 thì số dư lớn nhất là 4."
      },
      {
        id: "d5_5", part: "Phần I • Trắc nghiệm",
        q: "Bài 5: Một quả trứng gà nặng khoảng:",
        options: ["5 kg", "50 kg", "50 g", "500 kg"],
        answer: 2,
        exp: "Một quả trứng gà nhẹ, nặng khoảng 50 g."
      },
      {
        id: "d5_6", part: "Phần I • Trắc nghiệm",
        q: "Bài 6: Giá trị của biểu thức (34 + 41) × 3 là:",
        options: ["143", "222", "157", "225"],
        answer: 3,
        exp: "Tính trong ngoặc trước: 34 + 41 = 75. Sau đó nhân: 75 × 3 = 225."
      },
      {
        id: "d5_7", part: "Phần I • Trắc nghiệm",
        q: "Bài 7: Kết quả của phép tính 166 × 3 là:",
        options: ["495", "498", "169", "508"],
        answer: 1,
        exp: "166 × 3 = 498 (6×3=18 viết 8 nhớ 1; 6×3+1=19 viết 9 nhớ 1; 1×3+1=4)."
      },
      {
        id: "d5_8", part: "Phần I • Trắc nghiệm",
        q: "Bài 8: Số tiếp theo của dãy số 5; 10; 15; 20; ... là:",
        options: ["24", "25", "26", "30"],
        answer: 1,
        exp: "Mỗi số tăng thêm 5 đơn vị: 20 + 5 = 25."
      },
      {
        id: "d5_9", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1a & 1b: Kết quả của 405 + 389 và 520 - 284 lần lượt là:",
        options: ["794 và 236", "784 và 236", "794 và 246", "794 và 336"],
        answer: 0,
        exp: "405 + 389 = 794; 520 - 284 = 236 (kiểm tra: 236 + 284 = 520)."
      },
      {
        id: "d5_10", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1c & 1d: Kết quả của 302 × 2 và 688 : 4 lần lượt là:",
        options: ["604 và 172", "604 và 162", "640 và 172", "604 và 174"],
        answer: 0,
        exp: "302 × 2 = 604; 688 : 4 = 172 (6:4=1 dư 2; 28:4=7; 8:4=2)."
      },
      {
        id: "d5_11", part: "Phần II • Tự luận (So sánh)",
        q: "Bài 2a & 2b: Điền dấu >, <, = vào: a) 422 g + 286 g ... 658 g và b) 2 kg ... 2 050 g",
        options: ["a) > và b) <", "a) = và b) <", "a) > và b) >", "a) < và b) <"],
        answer: 0,
        exp: "a) 422 + 286 = 708 g > 658 g → điền >. b) 2 kg = 2 000 g < 2 050 g → điền <."
      },
      {
        id: "d5_12", part: "Phần II • Tự luận (So sánh)",
        q: "Bài 2c & 2d: Điền dấu >, <, = vào: c) 6 cm ... 64 mm và d) 2 × 4 ... 7",
        options: ["c) < và d) >", "c) > và d) >", "c) < và d) <", "c) = và d) >"],
        answer: 0,
        exp: "c) 6 cm = 60 mm < 64 mm → điền <. d) 2 × 4 = 8 > 7 → điền >."
      },
      {
        id: "d5_13", part: "Phần II • Tự luận (Toán 2 lời giải)",
        q: "Bài 3: Thùng thứ nhất có 117 l nước, thùng thứ hai có số nước gấp 3 lần thùng thứ nhất. Hỏi cả hai thùng có bao nhiêu lít nước?",
        options: ["468 l", "351 l", "458 l", "478 l"],
        answer: 0,
        exp: "Lời giải 1: Thùng thứ hai có số lít nước là: 117 × 3 = 351 (l). Lời giải 2: Cả hai thùng có là: 117 + 351 = 468 (l). Đáp số: 468 l nước."
      },
      {
        id: "d5_14", part: "Phần II • Tự luận (Tìm ?)",
        q: "Bài 4: Tìm số thay cho dấu ? trong: a) ? : 8 = 9 và b) ? + 346 = 756",
        options: ["a) 72 và b) 410", "a) 64 và b) 410", "a) 72 và b) 400", "a) 72 và b) 420"],
        answer: 0,
        exp: "a) Tìm số bị chia: 9 × 8 = 72. b) Tìm số hạng: 756 - 346 = 410."
      },
      {
        id: "d5_15", part: "Phần II • Tự luận (Nâng cao)",
        q: "Bài 5: Ba hình tròn bằng nhau, mỗi hình có bán kính 3 cm, xếp thẳng hàng và chạm vào nhau (như hình). Tính khoảng cách từ tâm O đến tâm K.",
        img: "toan-de-images/image21.jpeg",
        options: ["12 cm", "9 cm", "18 cm", "6 cm"],
        answer: 0,
        exp: "Từ O đến I bằng 2 bán kính (3 + 3 = 6 cm); từ I đến K bằng 2 bán kính (3 + 3 = 6 cm) → từ O đến K = 6 + 6 = 12 (cm)."
      }
    ]
  },

  {
    id: "de6",
    title: "Đề số 6",
    subtitle: "8 câu Trắc nghiệm + 8 câu Tự luận • Đếm tam giác, Nhiệt kế, Nhãn vở",
    emoji: "📓",
    questions: [
      {
        id: "d6_1", part: "Phần I • Trắc nghiệm",
        q: "Bài 1: Số “Năm trăm linh tám” viết là:",
        options: ["5 008", "58", "580", "508"],
        answer: 3,
        exp: "“Năm trăm linh tám” gồm 5 trăm, 0 chục, 8 đơn vị → viết là 508."
      },
      {
        id: "d6_2", part: "Phần I • Trắc nghiệm",
        q: "Bài 2: Hình nào dưới đây đã tô màu 1/4 hình?",
        options: [
          { text: "Hình A", img: "toan-de-images/image22.jpeg" },
          { text: "Hình B", img: "toan-de-images/image6.png" },
          { text: "Hình C", img: "toan-de-images/image23.jpeg" },
          { text: "Hình D", img: "toan-de-images/image24.png" }
        ],
        answer: 2,
        exp: "Hình C là hình tròn chia 4 phần bằng nhau, tô màu 1 phần → đã tô màu 1/4 hình."
      },
      {
        id: "d6_3", part: "Phần I • Trắc nghiệm",
        q: "Bài 3: Hình dưới đây có mấy hình tam giác?",
        img: "toan-de-images/image25.png",
        options: ["3 hình tam giác", "2 hình tam giác", "4 hình tam giác", "1 hình tam giác"],
        answer: 0,
        exp: "Gồm 2 hình tam giác nhỏ bên trong và 1 hình tam giác lớn ghép bởi cả hai → tất cả 3 hình tam giác."
      },
      {
        id: "d6_4", part: "Phần I • Trắc nghiệm",
        q: "Bài 4: Gấp 5 lên 8 lần được:",
        options: ["13", "40", "45", "32"],
        answer: 1,
        exp: "5 × 8 = 40."
      },
      {
        id: "d6_5", part: "Phần I • Trắc nghiệm",
        q: "Bài 5: Quan sát hình, nhiệt kế dưới đây chỉ bao nhiêu độ?",
        img: "toan-de-images/image26.jpeg",
        options: ["38 °C", "46 °C", "34 °C", "36 °C"],
        answer: 3,
        exp: "Mỗi vạch nhỏ bằng 2 °C. Cột đỏ ở vạch thứ 3 trên 30 → 30 + 6 = 36 °C."
      },
      {
        id: "d6_6", part: "Phần I • Trắc nghiệm",
        q: "Bài 6: Giá trị của biểu thức 91 - 56 : 8 là:",
        options: ["94", "98", "35", "84"],
        answer: 3,
        exp: "Chia trước: 56 : 8 = 7. Sau đó trừ: 91 - 7 = 84."
      },
      {
        id: "d6_7", part: "Phần I • Trắc nghiệm",
        q: "Bài 7: Kết quả của phép chia 33 : 7 là:",
        options: ["5 (dư 5)", "4 (dư 5)", "4 (dư 6)", "3 (dư 12)"],
        answer: 1,
        exp: "7 × 4 = 28; 33 - 28 = 5 (5 < 7) → 33 : 7 = 4 (dư 5)."
      },
      {
        id: "d6_8", part: "Phần I • Trắc nghiệm",
        q: "Bài 8: Có 44 học sinh đi tham quan, mỗi xe chở được nhiều nhất 8 học sinh. Cần ít nhất bao nhiêu xe để chở hết số học sinh đó?",
        options: ["5 xe", "4 xe", "6 xe", "7 xe"],
        answer: 2,
        exp: "44 : 8 = 5 (dư 4 học sinh). Cần thêm 1 xe cho 4 bạn dư → 5 + 1 = 6 (xe)."
      },
      {
        id: "d6_9", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1a & 1b: Kết quả của 568 + 257 và 702 - 364 lần lượt là:",
        options: ["825 và 338", "815 và 338", "825 và 348", "825 và 438"],
        answer: 0,
        exp: "568 + 257 = 825; 702 - 364 = 338 (kiểm tra: 338 + 364 = 702)."
      },
      {
        id: "d6_10", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1c & 1d: Kết quả của 156 × 4 và 858 : 7 lần lượt là:",
        options: ["624 và 122 (dư 4)", "624 và 122 (dư 2)", "614 và 122 (dư 4)", "624 và 123 (dư 1)"],
        answer: 0,
        exp: "156 × 4 = 624. 858 : 7 = 122 (dư 4) vì 122 × 7 = 854 và 858 - 854 = 4."
      },
      {
        id: "d6_11", part: "Phần II • Tự luận (Biểu thức)",
        q: "Bài 2a: Tính giá trị biểu thức: 4 × (38 - 20) = ?",
        options: ["72", "132", "68", "82"],
        answer: 0,
        exp: "Tính trong ngoặc trước: 38 - 20 = 18. Sau đó nhân: 4 × 18 = 72."
      },
      {
        id: "d6_12", part: "Phần II • Tự luận (Biểu thức)",
        q: "Bài 2b: Tính giá trị biểu thức: 321 + 37 × 5 = ?",
        options: ["506", "496", "516", "1 790"],
        answer: 0,
        exp: "Nhân trước: 37 × 5 = 185. Sau đó cộng: 321 + 185 = 506."
      },
      {
        id: "d6_13", part: "Phần II • Tự luận (Toán 2 lời giải)",
        q: "Bài 3: Thùng thứ nhất có 317 l dầu, thùng thứ hai có ít hơn thùng thứ nhất 90 l dầu. Hỏi cả hai thùng có bao nhiêu lít dầu?",
        options: ["544 l", "227 l", "534 l", "407 l"],
        answer: 0,
        exp: "Lời giải 1: Thùng thứ hai có là: 317 - 90 = 227 (l). Lời giải 2: Cả hai thùng có là: 317 + 227 = 544 (l). Đáp số: 544 l dầu."
      },
      {
        id: "d6_14", part: "Phần II • Tự luận (Tìm ?)",
        q: "Bài 4: Tìm số thay cho dấu ? trong: a) ? : 8 = 7 và b) ? - 254 = 500",
        options: ["a) 56 và b) 754", "a) 48 và b) 754", "a) 56 và b) 246", "a) 64 và b) 754"],
        answer: 0,
        exp: "a) Tìm số bị chia: 7 × 8 = 56. b) Tìm số bị trừ: 500 + 254 = 754."
      },
      {
        id: "d6_15", part: "Phần II • Tự luận (Nâng cao)",
        q: "Bài 5: Lan có 24 nhãn vở, Hà có số nhãn vở gấp 3 lần của Lan. Hỏi Hà phải cho Lan bao nhiêu nhãn vở để số nhãn vở của hai bạn bằng nhau?",
        options: ["24 nhãn vở", "48 nhãn vở", "12 nhãn vở", "36 nhãn vở"],
        answer: 0,
        exp: "Hà có: 24 × 3 = 72 (nhãn vở). Hà hơn Lan: 72 - 24 = 48 (nhãn vở). Để bằng nhau, Hà cho Lan một nửa phần hơn: 48 : 2 = 24 (nhãn vở)."
      }
    ]
  },

  {
    id: "de7",
    title: "Đề số 7",
    subtitle: "8 câu Trắc nghiệm + 8 câu Tự luận • Khối lập phương, Thước mm, Phép chia dư",
    emoji: "📔",
    questions: [
      {
        id: "d7_1", part: "Phần I • Trắc nghiệm",
        q: "Bài 1: Số 632 gồm:",
        options: [
          "3 trăm, 6 chục, 2 đơn vị",
          "6 trăm, 3 chục, 2 đơn vị",
          "2 trăm, 3 chục, 6 đơn vị",
          "6 trăm, 2 chục, 3 đơn vị"
        ],
        answer: 1,
        exp: "Số 632 gồm 6 trăm, 3 chục và 2 đơn vị."
      },
      {
        id: "d7_2", part: "Phần I • Trắc nghiệm",
        q: "Bài 2: 1/6 của 54 m là:",
        options: ["10 m", "9 m", "324 m", "45 m"],
        answer: 1,
        exp: "1/6 của 54 m là: 54 : 6 = 9 (m)."
      },
      {
        id: "d7_3", part: "Phần I • Trắc nghiệm",
        q: "Bài 3: Hình dưới đây có bao nhiêu khối lập phương?",
        img: "toan-de-images/image27.png",
        options: ["5 khối", "4 khối", "6 khối", "7 khối"],
        answer: 0,
        exp: "Cột bên trái xếp chồng 3 khối + cột bên phải xếp chồng 2 khối = 5 khối lập phương."
      },
      {
        id: "d7_4", part: "Phần I • Trắc nghiệm",
        q: "Bài 4: Số 36 gấp mấy lần số 6?",
        options: ["7 lần", "6 lần", "42 lần", "30 lần"],
        answer: 1,
        exp: "36 : 6 = 6 (lần)."
      },
      {
        id: "d7_5", part: "Phần I • Trắc nghiệm",
        q: "Bài 5: Quan sát thước đo, đoạn thẳng AB dài bao nhiêu mi-li-mét?",
        img: "toan-de-images/image28.jpeg",
        options: ["15 mm", "5 mm", "61 mm", "51 mm"],
        answer: 3,
        exp: "Điểm A ở vạch 0 cm, điểm B ở vạch 5 cm 1 mm = 51 mm."
      },
      {
        id: "d7_6", part: "Phần I • Trắc nghiệm",
        q: "Bài 6: Giá trị của biểu thức 415 - 127 × 2 là:",
        options: ["161", "576", "286", "261"],
        answer: 0,
        exp: "Nhân trước: 127 × 2 = 254. Sau đó trừ: 415 - 254 = 161."
      },
      {
        id: "d7_7", part: "Phần I • Trắc nghiệm",
        q: "Bài 7: Kết quả của phép tính 240 : 2 là:",
        options: ["120", "119", "130", "220"],
        answer: 0,
        exp: "240 : 2 = 120."
      },
      {
        id: "d7_8", part: "Phần I • Trắc nghiệm",
        q: "Bài 8: Số lớn nhất có ba chữ số khác nhau là:",
        options: ["989", "987", "978", "999"],
        answer: 1,
        exp: "Ba chữ số lớn nhất khác nhau xếp từ lớn đến bé là 9, 8, 7 → số 987."
      },
      {
        id: "d7_9", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1a & 1b: Kết quả của 359 + 143 và 660 - 179 lần lượt là:",
        options: ["502 và 481", "492 và 481", "502 và 491", "502 và 581"],
        answer: 0,
        exp: "359 + 143 = 502; 660 - 179 = 481 (kiểm tra: 481 + 179 = 660)."
      },
      {
        id: "d7_10", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1c & 1d: Kết quả của 111 × 2 và 342 : 3 lần lượt là:",
        options: ["222 và 114", "222 và 112", "220 và 114", "222 và 104"],
        answer: 0,
        exp: "111 × 2 = 222; 342 : 3 = 114 (3:3=1; 4:3=1 dư 1; 12:3=4)."
      },
      {
        id: "d7_11", part: "Phần II • Tự luận (Đổi đơn vị)",
        q: "Bài 2a: Đổi đơn vị: 2 l 350 ml = ... ml và 4 m = ... cm",
        options: ["2 350 ml và 400 cm", "235 ml và 400 cm", "2 350 ml và 40 cm", "2 350 ml và 4 000 cm"],
        answer: 0,
        exp: "2 l = 2 000 ml → 2 000 + 350 = 2 350 ml. 4 m = 400 cm."
      },
      {
        id: "d7_12", part: "Phần II • Tự luận (Đổi đơn vị)",
        q: "Bài 2b: Đổi đơn vị: 4 m 2 dm = ... dm và 2 cm 3 mm = ... mm",
        options: ["42 dm và 23 mm", "402 dm và 23 mm", "42 dm và 203 mm", "420 dm và 23 mm"],
        answer: 0,
        exp: "4 m = 40 dm → 40 + 2 = 42 dm. 2 cm = 20 mm → 20 + 3 = 23 mm."
      },
      {
        id: "d7_13", part: "Phần II • Tự luận (Toán 2 lời giải)",
        q: "Bài 3: Một trang trại có 9 con bò, số gà gấp 9 lần số bò. Hỏi số gà nhiều hơn số bò bao nhiêu con?",
        options: ["72 con", "81 con", "90 con", "63 con"],
        answer: 0,
        exp: "Lời giải 1: Số con gà là: 9 × 9 = 81 (con). Lời giải 2: Số gà nhiều hơn số bò là: 81 - 9 = 72 (con). Đáp số: 72 con."
      },
      {
        id: "d7_14", part: "Phần II • Tự luận (Tìm ?)",
        q: "Bài 4: Tìm số thay cho dấu ? trong: a) 584 - ? = 310 và b) ? + 230 = 732",
        options: ["a) 274 và b) 502", "a) 264 và b) 502", "a) 274 và b) 512", "a) 894 và b) 502"],
        answer: 0,
        exp: "a) Tìm số trừ: 584 - 310 = 274. b) Tìm số hạng: 732 - 230 = 502."
      },
      {
        id: "d7_15", part: "Phần II • Tự luận (Nâng cao)",
        q: "Bài 5: Một số chia cho 9 được thương là 12 và số dư là 2. Tìm số đó.",
        options: ["110", "108", "106", "112"],
        answer: 0,
        exp: "Số bị chia = Thương × Số chia + Số dư = 12 × 9 + 2 = 108 + 2 = 110."
      }
    ]
  },

  {
    id: "de8",
    title: "Đề số 8",
    subtitle: "8 câu Trắc nghiệm + 8 câu Tự luận • Tô màu 1/8, Trung điểm G, Cân 4 gói kẹo",
    emoji: "📚",
    questions: [
      {
        id: "d8_1", part: "Phần I • Trắc nghiệm",
        q: "Bài 1: Số bé nhất trong các số 152; 125; 512; 251 là:",
        options: ["251", "125", "152", "512"],
        answer: 1,
        exp: "So sánh 125 < 152 < 251 < 512 → số bé nhất là 125."
      },
      {
        id: "d8_2", part: "Phần I • Trắc nghiệm",
        q: "Bài 2: Đã tô màu vào một phần mấy của hình dưới đây?",
        img: "toan-de-images/image29.png",
        options: ["1/7", "1/2", "1/8", "1/9"],
        answer: 2,
        exp: "Hình tròn chia làm 8 phần bằng nhau và tô màu 1 phần → đã tô màu 1/8 hình."
      },
      {
        id: "d8_3", part: "Phần I • Trắc nghiệm",
        q: "Bài 3: Quan sát hình dưới đây. Trung điểm của đoạn thẳng MN là điểm nào?",
        img: "toan-de-images/image30.png",
        options: ["Điểm N", "Điểm H", "Điểm G", "Điểm E"],
        answer: 2,
        exp: "Đoạn thẳng MN dài 10 vạch (10 cm). Điểm G nằm ở vạch thứ 5 (MG = GN = 5 cm) → G là trung điểm của MN."
      },
      {
        id: "d8_4", part: "Phần I • Trắc nghiệm",
        q: "Bài 4: Giảm 81 đi 9 lần được:",
        options: ["9", "90", "10", "72"],
        answer: 0,
        exp: "81 : 9 = 9."
      },
      {
        id: "d8_5", part: "Phần I • Trắc nghiệm",
        q: "Bài 5: Quả cam trên đĩa cân dưới đây cân nặng bao nhiêu?",
        img: "toan-de-images/image16.jpeg",
        options: ["7 kg", "600 g", "700 g", "800 g"],
        answer: 2,
        exp: "Đĩa cân phải có: 500 g + 100 g + 100 g = 700 g."
      },
      {
        id: "d8_6", part: "Phần I • Trắc nghiệm",
        q: "Bài 6: Giá trị của biểu thức (34 + 46) × 4 là:",
        options: ["320", "218", "182", "316"],
        answer: 0,
        exp: "Tính trong ngoặc trước: 34 + 46 = 80. Sau đó nhân: 80 × 4 = 320."
      },
      {
        id: "d8_7", part: "Phần I • Trắc nghiệm",
        q: "Bài 7: Mỗi hộp có 21 cái bút. Hỏi 3 hộp như thế có bao nhiêu cái bút?",
        options: ["53 cái bút", "63 cái bút", "84 cái bút", "24 cái bút"],
        answer: 1,
        exp: "21 × 3 = 63 (cái bút)."
      },
      {
        id: "d8_8", part: "Phần I • Trắc nghiệm",
        q: "Bài 8: Năm nay con 7 tuổi, tuổi mẹ gấp 5 lần tuổi con. Hỏi mẹ hơn con bao nhiêu tuổi?",
        options: ["12 tuổi", "28 tuổi", "35 tuổi", "42 tuổi"],
        answer: 1,
        exp: "Tuổi mẹ là: 7 × 5 = 35 (tuổi). Mẹ hơn con là: 35 - 7 = 28 (tuổi)."
      },
      {
        id: "d8_9", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1a & 1b: Kết quả của 364 + 287 và 636 - 397 lần lượt là:",
        options: ["651 và 239", "641 và 239", "651 và 249", "651 và 339"],
        answer: 0,
        exp: "364 + 287 = 651; 636 - 397 = 239 (kiểm tra: 239 + 397 = 636)."
      },
      {
        id: "d8_10", part: "Phần II • Tự luận (Đặt tính)",
        q: "Bài 1c & 1d: Kết quả của 263 × 2 và 780 : 5 lần lượt là:",
        options: ["526 và 156", "516 và 156", "526 và 154", "526 và 146"],
        answer: 0,
        exp: "263 × 2 = 526; 780 : 5 = 156 (7:5=1 dư 2; 28:5=5 dư 3; 30:5=6)."
      },
      {
        id: "d8_11", part: "Phần II • Tự luận (So sánh)",
        q: "Bài 2a & 2b: Điền dấu >, <, = vào: a) 571 g + 255 g ... 826 g và b) 25 : 5 ... 6",
        options: ["a) = và b) <", "a) > và b) <", "a) = và b) >", "a) < và b) <"],
        answer: 0,
        exp: "a) 571 + 255 = 826 g = 826 g → điền =. b) 25 : 5 = 5 < 6 → điền <."
      },
      {
        id: "d8_12", part: "Phần II • Tự luận (So sánh)",
        q: "Bài 2c & 2d: Điền dấu >, <, = vào: c) 3 cm ... 27 mm và d) 1 l ... 1 200 ml",
        options: ["c) > và d) <", "c) < và d) <", "c) > và d) >", "c) = và d) <"],
        answer: 0,
        exp: "c) 3 cm = 30 mm > 27 mm → điền >. d) 1 l = 1 000 ml < 1 200 ml → điền <."
      },
      {
        id: "d8_13", part: "Phần II • Tự luận (Toán 2 lời giải)",
        q: "Bài 3: Mẹ có 1 kg đường. Mẹ dùng 250 g đường để làm bánh và 120 g đường để nấu chè. Hỏi mẹ còn lại bao nhiêu gam đường?",
        options: ["630 g", "370 g", "730 g", "650 g"],
        answer: 0,
        exp: "Đổi: 1 kg = 1 000 g. Lời giải 1: Mẹ đã dùng tất cả là: 250 + 120 = 370 (g). Lời giải 2: Mẹ còn lại là: 1 000 - 370 = 630 (g). Đáp số: 630 g đường."
      },
      {
        id: "d8_14", part: "Phần II • Tự luận (Tìm ?)",
        q: "Bài 4: Tìm số thay cho dấu ? trong: a) 40 : ? = 5 và b) ? × 7 = 56",
        options: ["a) 8 và b) 8", "a) 8 và b) 7", "a) 9 và b) 8", "a) 200 và b) 8"],
        answer: 0,
        exp: "a) 40 : 5 = 8. b) 56 : 7 = 8."
      },
      {
        id: "d8_15", part: "Phần II • Tự luận (Nâng cao)",
        q: "Bài 5: 4 gói kẹo như nhau và 1 hộp bánh nặng 920 g cân bằng với quả cân 1 kg (như hình). Hỏi mỗi gói kẹo nặng bao nhiêu gam?",
        img: "toan-de-images/image31.jpeg",
        options: ["20 g", "80 g", "25 g", "40 g"],
        answer: 0,
        exp: "Đổi: 1 kg = 1 000 g. Cân nặng 4 gói kẹo là: 1 000 - 920 = 80 (g). Mỗi gói kẹo nặng là: 80 : 4 = 20 (g)."
      }
    ]
  },

  {
    id: "de9",
    title: "Đề luyện thêm (Tự luận)",
    subtitle: "10 câu tổng hợp cuối file • Biểu thức, Đổi đơn vị, 2 bài Toán lời văn & Đố vui",
    emoji: "⭐",
    questions: [
      {
        id: "d9_1", part: "Tự luận • Biểu thức",
        q: "Tính giá trị biểu thức: 120 : 3 × 4 = ?",
        options: ["160", "10", "120", "180"],
        answer: 0,
        exp: "Tính từ trái sang phải: 120 : 3 = 40; rồi 40 × 4 = 160."
      },
      {
        id: "d9_2", part: "Tự luận • Biểu thức",
        q: "Tính giá trị biểu thức: 189 + 36 × 3 = ?",
        options: ["297", "675", "287", "307"],
        answer: 0,
        exp: "Nhân trước: 36 × 3 = 108. Sau đó cộng: 189 + 108 = 297."
      },
      {
        id: "d9_3", part: "Tự luận • Đặt tính",
        q: "Đặt tính rồi tính: a) 533 + 197 và b) 711 - 138 lần lượt là:",
        options: ["730 và 573", "720 và 573", "730 và 583", "730 và 673"],
        answer: 0,
        exp: "533 + 197 = 730; 711 - 138 = 573 (kiểm tra: 573 + 138 = 711)."
      },
      {
        id: "d9_4", part: "Tự luận • Đặt tính",
        q: "Đặt tính rồi tính: c) 260 × 3 và d) 888 : 8 lần lượt là:",
        options: ["780 và 111", "760 và 111", "780 và 101", "680 và 111"],
        answer: 0,
        exp: "260 × 3 = 780; 888 : 8 = 111."
      },
      {
        id: "d9_5", part: "Tự luận • Đổi đơn vị",
        q: "Đổi đơn vị: 4 l = ... ml và 5 kg 200 g = ... g",
        options: ["4 000 ml và 5 200 g", "400 ml và 5 200 g", "4 000 ml và 520 g", "4 000 ml và 5 020 g"],
        answer: 0,
        exp: "4 l = 4 000 ml; 5 kg 200 g = 5 000 g + 200 g = 5 200 g."
      },
      {
        id: "d9_6", part: "Tự luận • Đổi đơn vị",
        q: "Đổi đơn vị: 4 l 300 ml = ... ml và 3 cm 3 mm = ... mm",
        options: ["4 300 ml và 33 mm", "430 ml và 33 mm", "4 300 ml và 303 mm", "4 030 ml và 33 mm"],
        answer: 0,
        exp: "4 l 300 ml = 4 000 + 300 = 4 300 ml; 3 cm 3 mm = 30 + 3 = 33 mm."
      },
      {
        id: "d9_7", part: "Tự luận • Toán 2 lời giải",
        q: "Một người nuôi 54 con gà. Người đó bán đi 1/6 số gà, sau đó mua thêm 16 con gà. Hỏi bây giờ người đó có bao nhiêu con gà?",
        options: ["61 con gà", "45 con gà", "63 con gà", "51 con gà"],
        answer: 0,
        exp: "B1: Số gà bán đi là: 54 : 6 = 9 (con). B2: Còn lại sau khi bán: 54 - 9 = 45 (con). B3: Sau khi mua thêm có: 45 + 16 = 61 (con gà)."
      },
      {
        id: "d9_8", part: "Tự luận • Toán 2 lời giải",
        q: "Có 60 quyển vở chia đều cho 4 tổ, mỗi tổ lại chia đều cho 3 bạn. Hỏi mỗi bạn được mấy quyển vở?",
        options: ["5 quyển vở", "15 quyển vở", "20 quyển vở", "4 quyển vở"],
        answer: 0,
        exp: "Lời giải 1: Mỗi tổ được số quyển vở là: 60 : 4 = 15 (quyển). Lời giải 2: Mỗi bạn được là: 15 : 3 = 5 (quyển). Đáp số: 5 quyển vở."
      },
      {
        id: "d9_9", part: "Tự luận • Tìm ?",
        q: "Tìm số thay cho dấu ? trong: a) ? × 5 = 35 và b) 819 - ? = 176",
        options: ["a) 7 và b) 643", "a) 6 và b) 643", "a) 7 và b) 653", "a) 7 và b) 995"],
        answer: 0,
        exp: "a) 35 : 5 = 7. b) 819 - 176 = 643 (kiểm tra: 643 + 176 = 819)."
      },
      {
        id: "d9_10", part: "Tự luận • Nâng cao",
        q: "Tìm số lớn nhất có ba chữ số khác nhau mà tổng các chữ số bằng 12.",
        options: ["930", "921", "840", "931"],
        answer: 0,
        exp: "Để số lớn nhất, chọn hàng trăm lớn nhất là 9. Còn lại tổng 2 chữ số sau = 12 - 9 = 3. Chọn hàng chục lớn nhất là 3 và hàng đơn vị là 0 (9, 3, 0 khác nhau) → số 930!"
      }
    ]
  }
];

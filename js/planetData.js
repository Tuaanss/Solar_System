// Dữ liệu về các hành tinh trong hệ mặt trời
export const planetData = {
  sun: {
    name: "Mặt trời",
    description: "Ngôi sao trung tâm của hệ mặt trời, cung cấp ánh sáng và nhiệt cho các hành tinh. Lực hấp dẫn mạnh mẽ của nó giữ toàn bộ hệ mặt trời.",
    gravity: 274.0,
    stats: {
      "Đường kính": "1,392,000 km",
      "Nhiệt độ bề mặt": "5,500°C",
      "Tuổi": "4.6 tỷ năm",
      "Khối lượng": "1.989 × 10³⁰ kg",
      "Gia tốc trọng trường": "274.0 m/s²"
    }
  },
  mercury: {
    name: "Sao Thủy",
    description: "Hành tinh nhỏ nhất và gần Mặt trời nhất. Có lực hấp dẫn yếu do khối lượng nhỏ, nhiệt độ cực đoan.",
    gravity: 3.7,
    stats: {
      "Đường kính": "4,879 km",
      "Khoảng cách từ Mặt trời": "57.9 triệu km",
      "Chu kỳ quỹ đạo": "88 ngày Trái đất",
      "Chu kỳ tự quay": "59 ngày Trái đất",
      "Gia tốc trọng trường": "3.7 m/s²"
    }
  },
  venus: {
    name: "Sao Kim",
    description: "Hành tinh nóng nhất trong hệ mặt trời do hiệu ứng nhà kính. Lực hấp dẫn gần bằng Trái đất.",
    gravity: 8.87,
    stats: {
      "Đường kính": "12,104 km",
      "Khoảng cách từ Mặt trời": "108.2 triệu km",
      "Chu kỳ quỹ đạo": "225 ngày Trái đất",
      "Chu kỳ tự quay": "243 ngày Trái đất",
      "Gia tốc trọng trường": "8.87 m/s²"
    }
  },
  earth: {
    name: "Trái đất",
    description: "Hành tinh duy nhất được biết đến có sự sống. Lực hấp dẫn 9.8 m/s² tạo điều kiện lý tưởng cho sự sống.",
    gravity: 9.8,
    stats: {
      "Đường kính": "12,742 km",
      "Khoảng cách từ Mặt trời": "149.6 triệu km",
      "Chu kỳ quỹ đạo": "365.25 ngày",
      "Chu kỳ tự quay": "24 giờ",
      "Vệ tinh": "1 (Mặt trăng)",
      "Gia tốc trọng trường": "9.8 m/s²"
    }
  },
  moon: {
    name: "Mặt trăng",
    description: "Vệ tinh tự nhiên của Trái đất. Lực hấp dẫn yếu (1/6 Trái đất) cho phép các phi hành gia nhảy cao.",
    gravity: 1.62,
    stats: {
      "Đường kính": "3,474 km",
      "Khoảng cách từ Trái đất": "384,400 km",
      "Chu kỳ quỹ đạo": "27.3 ngày",
      "Nhiệt độ bề mặt": "-173°C đến 127°C",
      "Gia tốc trọng trường": "1.62 m/s²"
    }
  },
  mars: {
    name: "Sao Hỏa",
    description: "Hành tinh đỏ với lực hấp dẫn yếu hơn Trái đất. Điều này sẽ ảnh hưởng đến cơ thể con người trong các sứ mệnh tương lai.",
    gravity: 3.71,
    stats: {
      "Đường kính": "6,779 km",
      "Khoảng cách từ Mặt trời": "227.9 triệu km",
      "Chu kỳ quỹ đạo": "687 ngày Trái đất",
      "Chu kỳ tự quay": "24.6 giờ",
      "Vệ tinh": "2 (Phobos, Deimos)",
      "Gia tốc trọng trường": "3.71 m/s²"
    }
  },
  jupiter: {
    name: "Sao Mộc",
    description: "Hành tinh lớn nhất với lực hấp dẫn mạnh nhất. Đóng vai trò như 'máy hút bụi' bảo vệ các hành tinh trong.",
    gravity: 24.79,
    stats: {
      "Đường kính": "139,820 km",
      "Khoảng cách từ Mặt trời": "778.5 triệu km",
      "Chu kỳ quỹ đạo": "12 năm Trái đất",
      "Chu kỳ tự quay": "9.9 giờ",
      "Vệ tinh": "95 mặt trăng",
      "Gia tốc trọng trường": "24.79 m/s²"
    }
  },
  saturn: {
    name: "Sao Thổ",
    description: "Hành tinh có vành đai nổi tiếng. Mật độ thấp nhưng lực hấp dẫn vẫn mạnh do kích thước lớn.",
    gravity: 10.44,
    stats: {
      "Đường kính": "116,460 km",
      "Khoảng cách từ Mặt trời": "1.43 tỷ km",
      "Chu kỳ quỹ đạo": "29 năm Trái đất",
      "Chu kỳ tự quay": "10.7 giờ",
      "Vệ tinh": "146 mặt trăng",
      "Gia tốc trọng trường": "10.44 m/s²"
    }
  },
  uranus: {
    name: "Sao Thiên Vương",
    description: "Hành tinh băng giá quay nghiêng 98°. Lực hấp dẫn gần bằng Trái đất nhưng thành phần khí quyển khác biệt.",
    gravity: 8.69,
    stats: {
      "Đường kính": "50,724 km",
      "Khoảng cách từ Mặt trời": "2.87 tỷ km",
      "Chu kỳ quỹ đạo": "84 năm Trái đất",
      "Chu kỳ tự quay": "17.2 giờ",
      "Vệ tinh": "27 mặt trăng",
      "Gia tốc trọng trường": "8.69 m/s²"
    }
  },
  neptune: {
    name: "Sao Hải Vương",
    description: "Hành tinh xa nhất với gió mạnh nhất trong hệ mặt trời. Lực hấp dẫn mạnh hơn Trái đất một chút.",
    gravity: 11.15,
    stats: {
      "Đường kính": "49,244 km",
      "Khoảng cách từ Mặt trời": "4.5 tỷ km",
      "Chu kỳ quỹ đạo": "165 năm Trái đất",
      "Chu kỳ tự quay": "16.1 giờ",
      "Vệ tinh": "16 mặt trăng",
      "Gia tốc trọng trường": "11.15 m/s²"
    }
  }
};


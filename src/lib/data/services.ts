export type ServiceStep = {
    title: string;
    description: string;
    duration?: string;
};

export type PricingOption = {
    title: string;
    price: string;
    duration: string;
    description?: string;
};

export type FAQ = {
    question: string;
    answer: string;
};

export type ServiceDetail = {
    id: string;
    slug: string;
    title: string;
    shortDescription: string;
    richDescription: string;
    heroImage: string;
    gallery: string[];
    steps: ServiceStep[];
    pricing: PricingOption[];
    faqs: FAQ[];
    benefits: string[];
};

export const SERVICES_DATA: ServiceDetail[] = [
    {
        id: "hair-care",
        slug: "goi-dau-duong-sinh",
        title: "Gội Đầu Dưỡng Sinh Trung Hoa",
        shortDescription: "Liệu trình thư giãn chuyên sâu kết hợp thảo dược phương Đông.",
        richDescription: "Gội đầu dưỡng sinh không chỉ là làm sạch tóc mà là một nghệ thuật chăm sóc sức khỏe. Tại Thanh Tuyền Spa, chúng tôi kết hợp kỹ thuật massage bấm huyệt cổ truyền Trung Hoa với 12 loại thảo dược quý hiếm, giúp đả thông kinh lạc, giảm đau đầu, mất ngủ và mang lại mái tóc suôn mượt, chắc khỏe.",
        heroImage: "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?auto=format&fit=crop&q=80&w=2070",
        gallery: [
            "https://images.unsplash.com/photo-1519823551278-64ac927ac4ad?w=1000",
            "https://images.unsplash.com/photo-1620331313174-8718a638706e?w=1000"
        ],
        steps: [
            { title: "Khai Huyệt", description: "Massage bấm huyệt vùng đầu, cổ, vai gáy để thả lỏng cơ bắp.", duration: "10p" },
            { title: "Gội Thảo Dược Lần 1", description: "Làm sạch sâu da đầu với nước nấu từ bồ kết, hương nhu, mần trầu.", duration: "10p" },
            { title: "Massage Đầu Chuyên Sâu", description: "Kỹ thuật day ấn huyệt vùng đầu giúp lưu thông máu não.", duration: "20p" },
            { title: "Gội Dưỡng Sinh Lần 2", description: "Ủ tóc bằng dưỡng chất thảo mộc và xông hơi vùng đầu.", duration: "15p" },
            { title: "Sấy & Tạo Kiểu", description: "Sấy khô tóc nhẹ nhàng và thoa tinh dầu dưỡng tóc.", duration: "5p" }
        ],
        pricing: [
            { title: "Gội Thư Giãn", price: "199.000đ", duration: "60 phút", description: "Quy trình cơ bản 60 phút." },
            { title: "Gội Chuyên Sâu", price: "299.000đ", duration: "90 phút", description: "Thêm massage tay và đắp mặt nạ." }
        ],
        faqs: [
            { question: "Gội đầu dưỡng sinh có đau không?", answer: "Không, kỹ thuật viên sẽ điều chỉnh lực bấm huyệt phù hợp với cảm nhận của bạn để đảm bảo sự thư giãn." },
            { question: "Nên gội bao lâu một lần?", answer: "Tốt nhất là 1-2 lần/tuần để duy trì sức khỏe da đầu và giảm stress." }
        ],
        benefits: [
            "Giảm đau đầu, căng thẳng",
            "Cải thiện giấc ngủ",
            "Kích thích mọc tóc",
            "Lưu thông khí huyết"
        ]
    },
    {
        id: "skin-care",
        slug: "cham-soc-da-chuyen-sau",
        title: "Chăm Sóc Da Chuyên Sâu",
        shortDescription: "Đánh thức vẻ đẹp rạng ngời với công nghệ trẻ hóa da hiện đại.",
        richDescription: "Làn da của bạn xứng đáng được nâng niu. Liệu trình chăm sóc da chuyên sâu tại Thanh Tuyền Spa sử dụng các dòng sản phẩm Organic cao cấp kết hợp với máy móc công nghệ cao như Oxy Jet, RF Lifting để làm sạch sâu, cấp ẩm và tái tạo collagen, giúp da căng bóng, mịn màng ngay sau buổi đầu tiên.",
        heroImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=2070",
        gallery: [
            "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1000",
            "https://images.unsplash.com/photo-1598440947619-2c35fc9dd758?w=1000"
        ],
        steps: [
            { title: "Tẩy Trang & Rửa Mặt", description: "Làm sạch lớp trang điểm và bụi bẩn.", duration: "5p" },
            { title: "Tẩy Da Chết", description: "Loại bỏ tế bào chết giúp da sáng mịn.", duration: "5p" },
            { title: "Xông Hơi & Hút Dầu", description: "Làm sạch sâu lỗ chân lông.", duration: "10p" },
            { title: "Massage Nâng Cơ", description: "Kích thích tuần hoàn máu và nâng cơ mặt.", duration: "20p" },
            { title: "Điện Di Tinh Chất", description: "Đẩy dưỡng chất sâu vào da bằng máy.", duration: "20p" },
            { title: "Đắp Mặt Nạ", description: "Khóa ẩm và làm dịu da.", duration: "15p" }
        ],
        pricing: [
            { title: "Cấp Ẩm Đa Tầng", price: "499.000đ", duration: "75 phút", description: "Da thường, da khô." },
            { title: "Trị Mụn Y Khoa", price: "599.000đ", duration: "90 phút", description: "Lấy nhân mụn chuẩn y khoa + ánh sáng sinh học." }
        ],
        faqs: [
            { question: "Da nhạy cảm có làm được không?", answer: "Được, chúng tôi sử dụng dòng sản phẩm chuyên biệt cho da nhạy cảm." },
            { question: "Sau khi làm có cần nghỉ dưỡng không?", answer: "Không, bạn có thể sinh hoạt bình thường ngay sau liệu trình." }
        ],
        benefits: [
            "Da sáng mịn, đều màu",
            "Se khít lỗ chân lông",
            "Ngăn ngừa mụn",
            "Trẻ hóa da"
        ]
    },
    {
        id: "massage",
        slug: "massage-body-da-nong",
        title: "Massage Body Đá Nóng",
        shortDescription: "Tan biến mệt mỏi với liệu pháp đá nóng núi lửa tự nhiên.",
        richDescription: "Sự kết hợp hoàn hảo giữa kỹ thuật massage Thụy Điển êm ái và nhiệt lượng từ những viên đá nóng bazan tự nhiên. Hơi nóng len lỏi vào từng thớ cơ, giúp giãn cơ, giảm đau nhức xương khớp và đào thải độc tố ra khỏi cơ thể qua tuyến mồ hôi.",
        heroImage: "https://images.unsplash.com/photo-1519415510236-85592ac59c97?auto=format&fit=crop&q=80&w=2070",
        gallery: [
            "https://images.unsplash.com/photo-1600334129128-f85237472467?w=1000",
            "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1000"
        ],
        steps: [
            { title: "Khởi Động", description: "Ấn huyệt toàn thân qua khăn.", duration: "10p" },
            { title: "Massage Tinh Dầu", description: "Thoa tinh dầu và massage thụy điển.", duration: "20p" },
            { title: "Chườm Đá Nóng", description: "Đặt đá nóng lên các huyệt đạo dọc sống lưng.", duration: "15p" },
            { title: "Massage Với Đá", description: "Dùng đá nóng massage chuyên sâu vùng lưng và chân.", duration: "20p" },
            { title: "Lau Khăn Ấm", description: "Làm sạch cơ thể bằng khăn ấm.", duration: "10p" }
        ],
        pricing: [
            { title: "Thư Giãn", price: "350.000đ", duration: "75 phút", description: "Massage toàn thân." },
            { title: "Trị Liệu Cổ Vai Gáy", price: "450.000đ", duration: "90 phút", description: "Tập trung chuyên sâu vùng vai gáy." }
        ],
        faqs: [
            { question: "Đá có quá nóng không?", answer: "Nhiệt độ đá được kiểm soát ở mức an toàn, ấm nóng dễ chịu." },
            { question: "Phụ nữ mang thai có nên làm không?", answer: "Không nên massage đá nóng trong 3 tháng đầu thai kỳ." }
        ],
        benefits: [
            "Giảm đau nhức cơ bắp",
            "Đào thải độc tố",
            "Ngủ ngon hơn",
            "Tăng cường lưu thông máu"
        ]
    }
];

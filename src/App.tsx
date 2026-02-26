/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  MapPin, 
  Coffee, 
  Utensils, 
  Waves, 
  Home, 
  ShoppingBag, 
  Sun, 
  Moon, 
  ChevronRight,
  Camera,
  Info,
  Car
} from 'lucide-react';

interface Activity {
  time: string;
  title: string;
  location?: string;
  description?: string;
  details?: string[];
  tips?: string;
  icon: React.ReactNode;
}

interface DayPlan {
  day: number;
  title: string;
  activities: Activity[];
}

const itinerary: DayPlan[] = [
  {
    day: 1,
    title: "Ẩm Thực & Hoàng Hôn Biển",
    activities: [
      {
        time: "07:00",
        title: "Xuất phát từ Quận 9",
        location: "Q9 → Cao tốc Long Thành → Nguyễn Văn Linh → Huỳnh Tấn Phát → Phà Bình Khánh",
        description: "Bắt đầu hành trình hướng về lá phổi xanh của Sài Gòn.",
        tips: "Dự kiến đến Cần Giờ khoảng 8:30 – 9:00.",
        icon: <Car className="w-5 h-5" />
      },
      {
        time: "09:00 – 10:15",
        title: "Dạo biển 30/4",
        location: "Bãi biển 30/4 – Thị trấn Cần Thạnh",
        details: ["Uống dừa", "Hai bé chơi cát", "Chụp hình gia đình", "Đi bộ thư giãn"],
        icon: <Waves className="w-5 h-5" />
      },
      {
        time: "10:30 – 11:30",
        title: "Bánh Canh Tôm Tít Cây Bàng",
        location: "Đường Duyên Hải, Cần Thạnh",
        description: "Thưởng thức đặc sản nổi tiếng nhất Cần Giờ.",
        details: ["2 tô tôm tít đầy đủ", "1 tô đặc biệt", "Gọi thêm chả cá / topping thêm"],
        tips: "Nên đi sớm trước 11h để tránh đông. Tô khá to, có thể chia cho bé 10 tuổi.",
        icon: <Utensils className="w-5 h-5" />
      },
      {
        time: "12:00",
        title: "Check-in Ruby Homestay",
        description: "Nhận phòng, nghỉ trưa và thư giãn sau chặng đường di chuyển.",
        icon: <Home className="w-5 h-5" />
      },
      {
        time: "15:30 – 16:30",
        title: "Tham quan Chợ Hàng Dương",
        location: "Đường Thạnh Thới",
        details: ["Xem và chọn hải sản tươi", "Hỏi giá trước khi mua", "Có thể nhờ chế biến tại chỗ hoặc mua về"],
        tips: "Gợi ý: Ghẹ, Tôm, Mực, Hàu.",
        icon: <ShoppingBag className="w-5 h-5" />
      },
      {
        time: "17:00 – 18:00",
        title: "Café biển ngắm hoàng hôn",
        location: "Gió Lộng Coffee hoặc 1982 Coffee & Tea",
        description: "Khoảnh khắc thư giãn nhất trong ngày.",
        tips: "Hoàng hôn đẹp nhất: 17:15 – 17:45.",
        icon: <Sun className="w-5 h-5" />
      },
      {
        time: "18:30",
        title: "Tối hải sản tại homestay",
        description: "Thưởng thức hải sản mua từ Chợ Hàng Dương trong không gian riêng tư, ấm cúng.",
        icon: <Utensils className="w-5 h-5" />
      },
      {
        time: "20:30",
        title: "Nghỉ ngơi",
        details: ["Trái cây", "Trò chuyện gia đình", "Nghỉ sớm"],
        icon: <Moon className="w-5 h-5" />
      }
    ]
  },
  {
    day: 2,
    title: "Sáng Thư Giãn",
    activities: [
      {
        time: "06:45 – 07:30",
        title: "Đi bộ biển sáng",
        location: "Bãi biển 30/4",
        description: "Tận hưởng không khí trong lành, mát mẻ đầu ngày.",
        icon: <Waves className="w-5 h-5" />
      },
      {
        time: "07:45 – 08:45",
        title: "Ăn sáng tại Ruby Homestay",
        details: ["Bánh mì ốp la", "Trứng + xúc xích", "Trái cây", "Café / sữa"],
        tips: "Nên mua nguyên liệu tối hôm trước.",
        icon: <Utensils className="w-5 h-5" />
      },
      {
        time: "09:00 – 10:00",
        title: "Nghỉ ngơi & Dọn hành lý",
        description: "Thư giãn cuối cùng trước khi rời homestay.",
        icon: <Home className="w-5 h-5" />
      },
      {
        time: "10:00",
        title: "Check-out & Về TP.HCM",
        description: "Kết thúc hành trình 2 ngày 1 đêm.",
        tips: "Dự kiến về Q9: 12:00 – 12:30.",
        icon: <Car className="w-5 h-5" />
      }
    ]
  }
];

export default function App() {
  const [activeDay, setActiveDay] = useState(1);

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <header className="relative h-[60vh] overflow-hidden">
        <img 
          src="https://picsum.photos/seed/cangio/1920/1080?blur=2" 
          alt="Can Gio Landscape" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#f5f5f0]" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white/80 uppercase tracking-[0.3em] text-sm font-semibold mb-4 block">Hành Trình Gia Đình</span>
            <h1 className="serif text-6xl md:text-8xl text-white font-light mb-6 tracking-tight">Cần Giờ</h1>
            <div className="flex items-center gap-4 text-white/90 font-medium">
              <span className="px-4 py-1 border border-white/30 rounded-full backdrop-blur-sm">2 NGÀY 1 ĐÊM</span>
              <span className="w-1.5 h-1.5 bg-white rounded-full" />
              <span className="serif italic text-xl">Ruby Homestay</span>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 -mt-12 relative z-10">
        {/* Day Selector */}
        <div className="flex justify-center mb-12">
          <div className="glass p-1.5 rounded-full flex gap-1 shadow-xl shadow-black/5">
            {[1, 2].map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeDay === day 
                    ? 'bg-[#5A5A40] text-white shadow-lg' 
                    : 'text-[#5A5A40] hover:bg-[#5A5A40]/5'
                }`}
              >
                NGÀY {day}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            <div className="text-center mb-12">
              <h2 className="serif text-4xl font-medium text-[#5A5A40] mb-2">
                {itinerary[activeDay - 1].title}
              </h2>
              <div className="w-12 h-0.5 bg-[#5A5A40]/20 mx-auto" />
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-[#5A5A40]/30 via-[#5A5A40]/10 to-transparent hidden md:block" />

              <div className="space-y-12">
                {itinerary[activeDay - 1].activities.map((activity, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative md:pl-20"
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-4 md:left-4 top-1.5 w-4 h-4 rounded-full border-2 border-[#5A5A40] bg-[#f5f5f0] z-10 hidden md:block" />
                    
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-32 flex-shrink-0">
                        <div className="flex items-center gap-2 text-[#5A5A40] font-bold text-lg">
                          <Clock className="w-4 h-4 opacity-60" />
                          {activity.time}
                        </div>
                      </div>

                      <div className="flex-grow bg-white rounded-3xl p-8 shadow-sm border border-[#5A5A40]/5 hover:shadow-md transition-shadow duration-300">
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="serif text-2xl font-semibold text-[#1a1a1a]">
                            {activity.title}
                          </h3>
                          <div className="p-2 bg-[#5A5A40]/5 rounded-xl text-[#5A5A40]">
                            {activity.icon}
                          </div>
                        </div>

                        {activity.location && (
                          <div className="flex items-start gap-2 text-[#5A5A40] text-sm mb-4 font-medium">
                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <span>{activity.location}</span>
                          </div>
                        )}

                        {activity.description && (
                          <p className="text-[#4a4a4a] leading-relaxed mb-4">
                            {activity.description}
                          </p>
                        )}

                        {activity.details && (
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                            {activity.details.map((detail, dIdx) => (
                              <li key={dIdx} className="flex items-center gap-2 text-sm text-[#666]">
                                <div className="w-1 h-1 bg-[#5A5A40]/40 rounded-full" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                        )}

                        {activity.tips && (
                          <div className="mt-4 pt-4 border-t border-[#5A5A40]/5 flex items-start gap-3">
                            <div className="p-1.5 bg-amber-50 rounded-lg text-amber-600">
                              <Info className="w-3.5 h-3.5" />
                            </div>
                            <p className="text-xs italic text-amber-700/80 leading-relaxed">
                              {activity.tips}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Summary Card */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 bg-[#5A5A40] rounded-[2.5rem] p-10 md:p-16 text-white overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="serif text-4xl md:text-5xl mb-8">Tại sao lịch trình này lý tưởng?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                "Thưởng thức Bánh Canh Tôm Tít Cây Bàng đặc sản",
                "Trải nghiệm Chợ Hàng Dương hải sản tươi sống",
                "Ngắm hoàng hôn tuyệt đẹp tại café ven biển",
                "Nhịp độ thư giãn, không chạy quá nhiều",
                "Phù hợp hoàn hảo cho gia đình có 2 bé"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                  <span className="text-lg font-light opacity-90">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <footer className="mt-20 text-center text-[#5A5A40]/40 text-sm serif italic">
          Chúc gia đình có một chuyến đi Cần Giờ thật trọn vẹn và ý nghĩa.
        </footer>
      </main>
    </div>
  );
}

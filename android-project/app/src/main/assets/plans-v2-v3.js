// Các Phiên Bản Tập Nâng Cao Dành Cho AI Tự Động Kích Hoạt - Ảnh Thực Tế Chuẩn Xác
const v2HypertrophyWeeklyData = {
  mon: {
    dayName: "Thứ Hai",
    focus: "Hypertrophy Push (Đẩy Ngực Nặng & Vai Vuông Thiết Bị Gym)",
    meals: {
      bf: "2 quả trứng ốp la + 2 lát bánh mì đen ngũ cốc + 1 ly sữa đậu nành. ~420 kcal",
      coffee: "Americano đá + 1 gói đường ăn kiêng. ~2 kcal",
      fruit10h: "1 quả chuối + 15 hạt hạnh nhân. ~150 kcal",
      lunch: "Cơm bò xào cải thìa (1 chén cơm đầy, 150g thịt bò nạc, nhiều rau). ~620 kcal",
      snack15h: "1 hộp sữa chua Hy Lạp + 1 quả ổi. ~130 kcal",
      pre: "1 củ khoai lang nhỏ luộc + 1 quả trứng luộc. ~180 kcal",
      dinner: "Cá hồi áp chảo hoặc ức gà áp chảo sốt tiêu + khoai tây nghiền. ~580 kcal"
    },
    gym: [
      { name: "Barbell Flat Bench Press", target: "Toàn bộ cơ ngực dày khỏe", machine: "Đòn tạ Olympic & Ghế phẳng", weight: "45kg - 55kg (tăng dần)", sets: "4 hiệp x 8-10 reps", rest: "90s", img: "assets/exercises/barbell_bench_press/0.jpg", imgEnd: "assets/exercises/barbell_bench_press/1.jpg", detailId: "barbell_bench_press", tip: "Hạ đòn chạm xương ức, khóa vai ép chân xuống sàn đẩy bùng nổ.", setupAngle: "Ghế phẳng 180°", mistake: "Không nhấc mông khỏi ghế." },
      { name: "Heavy Incline Dumbbell Press", target: "Dày khối ngực trên", machine: "Ghế nghiêng 30° - Tạ đơn nặng", weight: "14kg - 18kg/bên", sets: "4 hiệp x 8-10 reps", rest: "75s", img: "assets/exercises/incline_dumbbell_press/0.jpg", imgEnd: "assets/exercises/incline_dumbbell_press/1.jpg", detailId: "incline_dumbbell_press", tip: "Mức tạ nặng kích hoạt sợi cơ dày, hạ chậm 3 giây siết đỉnh 1 giây.", setupAngle: "Ghế nghiêng 30°", mistake: "Không để tạ rơi tự do khi hạ." },
      { name: "Machine Shoulder Press (Máy đẩy vai)", target: "Toàn bộ cơ vai vuông vức", machine: "Máy đẩy vai ngồi cố định", weight: "40kg - 50kg (tăng dần)", sets: "4 hiệp x 8-10 reps", rest: "75s", img: "assets/exercises/machine_shoulder_press/0.jpg", imgEnd: "assets/exercises/machine_shoulder_press/1.jpg", detailId: "machine_shoulder_press", tip: "Đẩy thẳng lên có kiểm soát, khóa chặt lưng dưới vào đệm ghế.", setupAngle: "Tay nắm ngang vai", mistake: "Không nhấc lưng dưới khỏi đệm." },
      { name: "Máy Xà Kép Trợ Lực (Assisted Dips)", target: "Ngực dưới & Tay sau dày", machine: "Máy Assisted Dips / Đai tạ", weight: "Trợ lực nhẹ hoặc +5kg", sets: "3 hiệp x 10-12 reps", rest: "60s", img: "assets/exercises/dips_triceps/0.jpg", imgEnd: "assets/exercises/dips_triceps/1.jpg", detailId: "dips_triceps", tip: "Nghiêng người về trước 15° để ăn ngực, hạ cùi chỏ góc 90 độ.", setupAngle: "Thân người hơi đổ trước", mistake: "Không hạ quá sâu gây chấn thương vai." },
      { name: "Cardio Dốc Nhẹ Giữ Nét", target: "Duy trì tim mạch", machine: "Máy chạy bộ", weight: "Dốc: 6% | Tốc độ: 5.0 km/h", sets: "12 phút", rest: "Hạ nhiệt", img: "assets/exercises/incline_treadmill/0.jpg", imgEnd: "assets/exercises/incline_treadmill/1.jpg", detailId: "incline_treadmill", tip: "Giữ 12 phút nhẹ nhàng để không dị hóa cơ bắp.", setupAngle: "Dốc nhẹ 6%", mistake: "Không chạy gắng sức quá 15 phút." }
    ]
  },
  tue: {
    dayName: "Thứ Ba",
    focus: "Hypertrophy Pull (Lưng Xô V-Taper Khối Dày & Bụng Cáp)",
    meals: {
      bf: "1 tô phở bò tái bắp (nhiều thịt, 1 chén bánh phở, giá trụng). ~480 kcal",
      coffee: "Cà phê đen mộc + đường ăn kiêng. ~2 kcal",
      fruit10h: "1 quả táo đỏ + 1 hộp sữa tươi ít béo. ~160 kcal",
      lunch: "Cơm gà nướng sốt mật ong (1 chén cơm, 180g gà nạc, salad dưa leo). ~640 kcal",
      snack15h: "1 quả chuối tiêu + hạt điều. ~140 kcal",
      pre: "1 lát bánh mì phết bơ đậu phộng. ~160 kcal",
      dinner: "Tôm hấp sả + canh rong biển thịt băm + 1 củ khoai lang. ~520 kcal"
    },
    gym: [
      { name: "Lat Pulldown Wide Grip", target: "Lưng xô V-Taper vĩ đại", machine: "Máy kéo xô thẳng đứng", weight: "45kg - 55kg", sets: "4 hiệp x 8-10 reps", rest: "90s", img: "assets/exercises/lat_pulldown/0.jpg", imgEnd: "assets/exercises/lat_pulldown/1.jpg", detailId: "lat_pulldown", tip: "Kéo thanh đòn về chạm quai xanh, ép 2 bả vai mở rộng xô chữ V.", setupAngle: "Cầm rộng hơn vai 1 gang tay", mistake: "Không ngửa người lấy đà." },
      { name: "Seated Cable Row", target: "Dày bản lưng giữa", machine: "Máy cáp ngang V-Bar", weight: "40kg - 50kg", sets: "4 hiệp x 8-10 reps", rest: "75s", img: "assets/exercises/seated_cable_row/0.jpg", imgEnd: "assets/exercises/seated_cable_row/1.jpg", detailId: "seated_cable_row", tip: "Kéo đòn chạm bụng dưới siết lưng dày cộm chống gù lưng.", setupAngle: "Tay nắm chữ V kéo về rốn", mistake: "Cấm cong gù thắt lưng." },
      { name: "Dumbbell Incline Row", target: "Lưng trên & Vai sau dày khỏe", machine: "Ghế dốc 30° & 2 Tạ đơn", weight: "12kg - 16kg/bên", sets: "3 hiệp x 12 reps", rest: "60s", img: "assets/exercises/dumbbell_incline_row/0.jpg", imgEnd: "assets/exercises/dumbbell_incline_row/1.jpg", detailId: "dumbbell_incline_row", tip: "Nằm úp ngực lên ghế dốc kéo 2 tạ đơn trị dứt điểm cổ rùa.", setupAngle: "Ngực dán sát ghế dốc", mistake: "Không nhấc ngực rời đệm." },
      { name: "Machine Preacher Curls (Máy tập tay trước)", target: "Đỉnh chóp bắp tay trước", machine: "Máy tập tay trước đệm dốc", weight: "25kg - 35kg", sets: "3 hiệp x 10 reps", rest: "60s", img: "assets/exercises/machine_preacher_curls/0.jpg", imgEnd: "assets/exercises/machine_preacher_curls/1.jpg", detailId: "machine_preacher_curls", tip: "Đệm dốc khóa chặt vai, cuộn dứt khoát và hạ chậm 3 giây.", setupAngle: "Nách tỳ sát đỉnh đệm dốc", mistake: "Không duỗi bật khớp cùi chỏ." },
      { name: "Decline Bench Crunch (Ghế dốc gập bụng)", target: "Cơ bụng 6 múi dày nét", machine: "Ghế dốc gập bụng + Đĩa tạ", weight: "Bodyweight / +Đĩa tạ 5-10kg", sets: "4 hiệp x 15 reps", rest: "60s", img: "assets/exercises/decline_crunch/0.jpg", imgEnd: "assets/exercises/decline_crunch/1.jpg", detailId: "decline_crunch", tip: "Móc chân lên ghế dốc cuộn bụng dứt khoát, ôm đĩa tạ trước ngực khi muốn tăng độ nặng.", setupAngle: "Ghế dốc 15-30°", mistake: "Không dùng tay kéo ghì cổ." }
    ]
  },
  wed: defaultWeeklyData.wed,
  thu: defaultWeeklyData.thu,
  fri: defaultWeeklyData.fri,
  sat: defaultWeeklyData.sat,
  sun: defaultWeeklyData.sun
};

const v3HomeWeeklyData = {
  mon: {
    dayName: "Thứ Hai",
    focus: "Home Full Body Circuit (30 Phút Tại Nhà Không Máy)",
    gymTitle: "Vận Động Tại Nhà (Không Cần Máy)",
    gymDesc: "Giáo án tại nhà linh hoạt khi trời mưa hoặc bận việc.",
    meals: defaultWeeklyData.mon.meals,
    gym: [
      { name: "Push-ups (Hít đất)", target: "Ngực & Tay sau", machine: "Tại nhà / Thảm tập", weight: "Bodyweight", sets: "4 hiệp x 15 cái", rest: "45s", img: "assets/exercises/pushups/0.jpg", imgEnd: "assets/exercises/pushups/1.jpg", detailId: "pushups", tip: "Siết cứng thân như tấm ván, có thể chống gối nếu thấy nặng.", setupAngle: "Thân thẳng tắp", mistake: "Không chùng mông hay cong lưng." },
      { name: "Dumbbell Lateral Raise", target: "Cơ vai giữa", machine: "2 Tạ đơn nhỏ", weight: "5kg - 7kg/bên", sets: "4 hiệp x 15 reps", rest: "45s", img: "assets/exercises/dumbbell_lateral_raise/0.jpg", imgEnd: "assets/exercises/dumbbell_lateral_raise/1.jpg", detailId: "dumbbell_lateral_raise", tip: "Nâng ngang vai, cùi chỏ hơi cong tạo bờ vai vuông.", setupAngle: "Cùi chỏ dẫn hướng", mistake: "Không nhún người lấy đà." },
      { name: "Single-Arm Dumbbell Row", target: "Lưng xô chống gù", machine: "Ghế & Tạ đơn", weight: "12kg - 14kg", sets: "4 hiệp x 12 cái/bên", rest: "45s", img: "assets/exercises/single_arm_dumbbell_row/0.jpg", imgEnd: "assets/exercises/single_arm_dumbbell_row/1.jpg", detailId: "single_arm_dumbbell_row", tip: "Kéo tạ sát hông, siết cơ xô ở đỉnh.", setupAngle: "Lưng song song sàn", mistake: "Không xoay vặn thân." },
      { name: "Mountain Climbers", target: "Cơ bụng dưới & Tim phổi", machine: "Thảm tập", weight: "Bodyweight", sets: "4 hiệp x 30 giây", rest: "30s", img: "assets/exercises/mountain_climbers/0.jpg", imgEnd: "assets/exercises/mountain_climbers/1.jpg", detailId: "mountain_climbers", tip: "Kéo gối đều có kiểm soát, giữ hông thấp siết bụng.", setupAngle: "Tay chống thẳng vai", mistake: "Không nhổm mông quá cao." },
      { name: "Bicycle Crunch", target: "Cơ liên sườn múi bụng", machine: "Thảm tập", weight: "Bodyweight", sets: "3 hiệp x 20 cái", rest: "45s", img: "assets/exercises/bicycle_crunch/0.jpg", imgEnd: "assets/exercises/bicycle_crunch/1.jpg", detailId: "bicycle_crunch", tip: "Xoay vai đưa cùi chỏ về phía đầu gối ép tan mỡ liên sườn.", setupAngle: "Nằm thảm", mistake: "Không kéo giật cổ." }
    ]
  },
  tue: defaultWeeklyData.tue,
  wed: defaultWeeklyData.wed,
  thu: defaultWeeklyData.thu,
  fri: defaultWeeklyData.fri,
  sat: defaultWeeklyData.sat,
  sun: defaultWeeklyData.sun
};

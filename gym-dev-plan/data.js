// Data Lịch Trình ThienQuangFit - Tuần 100% Thiết Bị Gym (Tăng Tạ Dần) & Cuối Tuần Không Dụng Cụ
const waterSchedule = [
  { time: "06:30", amount: "300ml", label: "Nước ấm chanh thức dậy" },
  { time: "08:30", amount: "300ml", label: "Nước cùng cữ cà phê" },
  { time: "10:00", amount: "300ml", label: "Giải lao cùng trái cây" },
  { time: "11:30", amount: "300ml", label: "30p trước bữa trưa" },
  { time: "14:00", amount: "300ml", label: "Tỉnh táo code đầu giờ chiều" },
  { time: "15:30", amount: "300ml", label: "Xế chiều đứng dậy đi lại" },
  { time: "17:00", amount: "300ml", label: "Trước khi đi gym" },
  { time: "18:00 - 19:15", amount: "500ml", label: "Nhấp từng ngụm trong tập" },
  { time: "20:00", amount: "250ml", label: "Sau bữa tối" },
  { time: "21:30", amount: "150ml", label: "Trước khi ngủ 1 tiếng" }
];

const morningCardio15m = [
  { id: 'cat_cow', min: "06:35 - 06:38", timing: "Tập 2p30s • Nghỉ 30s", workSec: 150, restSec: 30, name: "Xoay khớp & Mèo - Bò (Cat-Cow)", target: "Cột sống & Cổ vai gáy", machine: "Thảm tập - Quỳ 4 điểm", sets: "2p30s tập + 30s nghỉ", weight: "Bodyweight", img: "assets/exercises/cat_stretch/0.jpg", imgEnd: "assets/exercises/cat_stretch/1.jpg", detailId: "cat_cow", setupAngle: "Chống tay thẳng dưới vai, gối dưới hông", tip: "Đánh thức cột sống và cổ vai gáy sau đêm ngủ.", mistake: "Khóa cứng khớp cùi chỏ hoặc giật cục cổ." },
  { id: 'jumping_jacks', min: "06:38 - 06:41", timing: "Tập 2p30s • Nghỉ 30s", workSec: 150, restSec: 30, name: "Jumping Jacks / Bước nhịp", target: "Nhịp tim Zone 2 đốt mỡ", machine: "Bodyweight tại nhà", sets: "2p30s tập + 30s nghỉ", weight: "Mũi chân êm", img: "assets/exercises/jumping_jacks/0.jpg", imgEnd: "assets/exercises/jumping_jacks/1.jpg", detailId: "jumping_jacks", setupAngle: "Đứng thẳng, tiếp đất bằng mũi chân", tip: "Kích hoạt nhịp tim vào vùng đốt mỡ nhẹ.", mistake: "Tiếp đất bằng gót chân gây chấn động cột sống." },
  { id: 'high_knees', min: "06:41 - 06:44", timing: "Tập 2p30s • Nghỉ 30s", workSec: 150, restSec: 30, name: "High Knees & Shadow Boxing", target: "Cơ bụng dưới & Vai", machine: "Thế đứng đấm bốc", sets: "2p30s tập + 30s nghỉ", weight: "Thủ cằm", img: "assets/exercises/high_knees/0.jpg", imgEnd: "assets/exercises/high_knees/1.jpg", detailId: "high_knees", setupAngle: "Tay che cằm, nâng đùi ngang hông", tip: "Đấm gió nhịp nhàng kết hợp thở đều.", mistake: "Hạ tay phòng thủ hoặc ngửa người ra sau." },
  { id: 'mountain_climbers', min: "06:44 - 06:47", timing: "Tập 2p30s • Nghỉ 30s", workSec: 150, restSec: 30, name: "Slow Mountain Climbers", target: "Cơ lõi & Bụng dưới", machine: "Tư thế High Plank", sets: "2p30s tập + 30s nghỉ", weight: "Gồng bụng", img: "assets/exercises/mountain_climbers/0.jpg", imgEnd: "assets/exercises/mountain_climbers/1.jpg", detailId: "mountain_climbers", setupAngle: "Cổ tay dưới vai, lưng thẳng", tip: "Gồng chặt cơ bụng dưới, không võng lưng.", mistake: "Nhổm mông quá cao làm mất lực siết cơ bụng." },
  { id: 'glute_bridge', min: "06:47 - 06:50", timing: "Tập 2p30s • Nghỉ 30s", workSec: 150, restSec: 30, name: "Glute Bridge & Thở sâu", target: "Cơ mông & Đùi sau", machine: "Thảm tập nằm ngửa", sets: "2p30s tập + 30s hạ nhiệt", weight: "Gót chân", img: "assets/exercises/glute_bridge/0.jpg", imgEnd: "assets/exercises/glute_bridge/1.jpg", detailId: "glute_bridge", setupAngle: "Gối co 90°, chân rộng bằng vai", tip: "Siết mông ở đỉnh 1 giây, hít sâu thở chậm.", mistake: "Ưỡn cong thắt lưng thay vì dùng lực cơ mông." }
];

const defaultWeeklyData = {
  mon: {
    dayName: "Thứ Hai",
    focus: "Push Nặng (Đòn Tạ Ngực Trên - Máy Ép - Vai - Tay Sau)",
    meals: {
      bf: "1 ổ bánh mì ốp la (không bơ, không pate, nhiều dưa ngò). ~320 kcal",
      coffee: "Americano đá / Cà phê đen phin + đường ăn kiêng. ~2 kcal",
      fruit10h: "1 quả ổi vừa (giàu vitamin C, no lâu) hoặc 3 múi bưởi. ~60 kcal",
      lunch: "Cơm sườn nướng (1/2 cơm, sườn nạc, KHÔNG mỡ hành, bỏ trứng chiên). ~550 kcal",
      snack15h: "1 cốc nước dừa tươi hoặc 1 quả táo xanh. ~50 kcal",
      pre: "1 quả chuối tiêu vừa + 250ml nước. ~95 kcal",
      dinner: "Cơm gà xé nạc bỏ da (1/2 cơm) hoặc hủ tiếu nạc nước trong. ~450 kcal"
    },
    gym: [
      { name: "Barbell Incline Bench Press", target: "Ngực trên dày & Vai trước", machine: "Khung đòn Olympic & Ghế dốc 30°", weight: "35kg - 45kg (tăng dần)", sets: "4 hiệp x 8-10 reps", rest: "90s", img: "assets/exercises/barbell_incline_bench/0.jpg", imgEnd: "assets/exercises/barbell_incline_bench/1.jpg", detailId: "barbell_incline_bench", tip: "Khóa bả vai, hạ thanh đòn chạm ngực trên rồi đẩy dứt khoát. Nếu nhẹ hãy tăng tạ!", setupAngle: "Ghế dốc 30°, tay rộng hơn vai", mistake: "Không banh cùi chỏ 90° hay nảy thanh đòn khỏi ngực." },
      { name: "Pec Deck Fly (Ép ngực máy)", target: "Rãnh ngực & Ngực trong", machine: "Máy ép bướm cố định", weight: "35kg - 45kg (nặng vừa sức)", sets: "3 hiệp x 12 reps", rest: "60s", img: "assets/exercises/pec_deck_fly/0.jpg", imgEnd: "assets/exercises/pec_deck_fly/1.jpg", detailId: "pec_deck_fly", tip: "Ưỡn ngực ép 2 tay vào giữa giữ 1 giây, thả chậm 2 giây cho căng rãnh ngực.", setupAngle: "Tay nắm ngang ngực giữa", mistake: "Không co vai hay nhô người về trước." },
      { name: "Machine Shoulder Press (Máy đẩy vai)", target: "Cơ vai trước & Vai giữa dày", machine: "Máy đẩy vai ngồi cố định", weight: "35kg - 45kg (tăng dần)", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/machine_shoulder_press/0.jpg", imgEnd: "assets/exercises/machine_shoulder_press/1.jpg", detailId: "machine_shoulder_press", tip: "Đẩy trên máy cực kỳ đầm vai, dễ tăng tạ nặng mà không sợ mất thăng bằng.", setupAngle: "Ghế chỉnh tay nắm ngang vai", mistake: "Không nhấc lưng dưới khỏi đệm." },
      { name: "Tricep Rope Pushdown", target: "Bắp tay sau cắt nét", machine: "Máy kéo cáp - Dây thừng", weight: "20kg - 30kg", sets: "3 hiệp x 12-15 reps", rest: "60s", img: "assets/exercises/tricep_rope_pushdown/0.jpg", imgEnd: "assets/exercises/tricep_rope_pushdown/1.jpg", detailId: "tricep_rope_pushdown", tip: "Khóa chặt cùi chỏ sát sườn, kéo xuống tách 2 đầu dây siết căng.", setupAngle: "Dây thừng cao ngang trán", mistake: "Không vung cùi chỏ ra trước khi kéo." },
      { name: "Incline Treadmill Fat Burner", target: "Mỡ nội tạng & Toàn thân", machine: "Máy chạy bộ leo dốc", weight: "Dốc: 10-12% | Tốc độ: 5.2 km/h", sets: "20 phút liên tục", rest: "Uống ngụm nước", img: "assets/exercises/incline_treadmill/0.jpg", imgEnd: "assets/exercises/incline_treadmill/1.jpg", detailId: "incline_treadmill", tip: "Không vịn tay vào máy! Đánh tay tự nhiên ép đốt mỡ bụng tối đa.", setupAngle: "Độ dốc 10-12%", mistake: "Cấm bám tay vào thanh vịn của máy." }
    ]
  },
  tue: {
    dayName: "Thứ Ba",
    focus: "Pull Nặng (Máy Kéo Xô - Cáp Lưng - Tay Trước - Bụng Cáp)",
    meals: {
      bf: "1 tô bún riêu (1/2 bún, nhiều rau muống trụng, không húp hết nước lèo). ~380 kcal",
      coffee: "Cà phê đen mộc đá hoặc pha hòa tan + đường ăn kiêng. ~2 kcal",
      fruit10h: "1 quả táo xanh giòn. ~75 kcal",
      lunch: "Cơm chay: Đậu hũ sốt cà ít dầu + nấm kho + canh rong biển (1/2 cơm). ~480 kcal",
      snack15h: "1 nắm hạt hạnh nhân (10 hạt) hoặc 2 múi bưởi. ~70 kcal",
      pre: "1 quả chuối tiêu + nước lọc. ~95 kcal",
      dinner: "Cá nướng/hấp cuốn bánh tráng rau sống dưa leo. ~460 kcal"
    },
    gym: [
      { name: "Lat Pulldown Wide Grip", target: "Lưng xô tạo lưng chữ V", machine: "Máy kéo xô thẳng đứng", weight: "40kg - 50kg (tăng dần)", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/lat_pulldown/0.jpg", imgEnd: "assets/exercises/lat_pulldown/1.jpg", detailId: "lat_pulldown", tip: "Ngực ưỡn nhẹ, kéo thanh đòn chạm quai xanh mở rộng xô chữ V.", setupAngle: "Cầm rộng hơn vai 1.5 gang tay", mistake: "Không ngửa người quá 15° ra sau." },
      { name: "Seated Cable Row", target: "Lưng giữa dày & Chống gù", machine: "Máy cáp ngang V-Bar", weight: "35kg - 45kg (tăng dần)", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/seated_cable_row/0.jpg", imgEnd: "assets/exercises/seated_cable_row/1.jpg", detailId: "seated_cable_row", tip: "Lưng thẳng tắp, kéo tay nắm sát bụng dưới trị dứt điểm gù lưng dev.", setupAngle: "Tay nắm chữ V kéo về rốn", mistake: "Không cong gù lưng hoặc giật lưng." },
      { name: "Dumbbell Incline Row", target: "Lưng trên & Vai sau (Chống gù)", machine: "Ghế dốc 30° & 2 Tạ đơn", weight: "10kg - 14kg/bên (tăng dần)", sets: "3 hiệp x 12-15 reps", rest: "60s", img: "assets/exercises/dumbbell_incline_row/0.jpg", imgEnd: "assets/exercises/dumbbell_incline_row/1.jpg", detailId: "dumbbell_incline_row", tip: "Nằm úp ngực lên ghế dốc kéo 2 tạ đơn, rất dễ tập và không đau thắt lưng.", setupAngle: "Ngực dán sát ghế dốc 30-45°", mistake: "Không nhấc ngực rời khỏi mặt đệm." },
      { name: "Machine Preacher Curls (Máy tập tay trước)", target: "Chuột bắp tay trước dày nét", machine: "Máy tập tay trước đệm dốc", weight: "25kg - 35kg (tăng dần)", sets: "3 hiệp x 10-12 reps", rest: "60s", img: "assets/exercises/machine_preacher_curls/0.jpg", imgEnd: "assets/exercises/machine_preacher_curls/1.jpg", detailId: "machine_preacher_curls", tip: "Đệm dốc khóa chết vai giúp cô lập 100% bắp tay trước cực dễ tập.", setupAngle: "Nách tỳ sát đỉnh đệm dốc", mistake: "Không nhổm mông hay bật khớp chỏ." },
      { name: "Decline Bench Crunch (Ghế dốc gập bụng)", target: "Múi bụng trên & giữa", machine: "Ghế dốc gập bụng + Đĩa tạ", weight: "Bodyweight / +Đĩa tạ 5-10kg", sets: "4 hiệp x 15 reps", rest: "60s", img: "assets/exercises/decline_crunch/0.jpg", imgEnd: "assets/exercises/decline_crunch/1.jpg", detailId: "decline_crunch", tip: "Móc chân chắc lên đệm ghế dốc, cuộn bụng lên 45° thở hết hơi, quen rồi ôm thêm đĩa tạ.", setupAngle: "Ghế dốc vừa 15-30°", mistake: "Không dùng tay ghì kéo đầu cổ." }
    ]
  },
  wed: {
    dayName: "Thứ Tư",
    focus: "Legs Nặng (Máy Đạp Đùi 45° - Squat Tạ - RDL - Leo Dốc)",
    meals: {
      bf: "2 quả trứng luộc + 1 củ khoai lang nhỏ. ~340 kcal",
      coffee: "Cà phê đen đá mộc + 50ml sữa tươi không đường. ~30 kcal",
      fruit10h: "1 quả ổi vừa hoặc 1/2 quả bưởi. ~60 kcal",
      lunch: "Cơm gà xào sả hoặc thịt nạc kho trứng (1/2 cơm, nhiều rau). ~520 kcal",
      snack15h: "1 hộp sữa chua không đường. ~60 kcal",
      pre: "1 quả chuối tiêu + nước lọc. ~95 kcal",
      dinner: "1 tô phở bò tái nạc (nước trong, 1/2 bánh phở, nhiều giá). ~480 kcal"
    },
    gym: [
      { name: "Leg Press 45°", target: "Toàn bộ cơ đùi & Cơ mông nặng", machine: "Máy đạp đùi nghiêng 45°", weight: "60kg - 90kg (tăng dần)", sets: "4 hiệp x 10-12 reps", rest: "90s", img: "assets/exercises/leg_press/0.jpg", imgEnd: "assets/exercises/leg_press/1.jpg", detailId: "leg_press", tip: "Đặt chân giữa bàn đạp, hạ sâu 90° rồi đạp mạnh — KHÔNG khóa khớp gối.", setupAngle: "Lưng & mông dán chặt đệm", mistake: "Không duỗi thẳng khóa chết khớp gối." },
      { name: "Goblet Squat", target: "Đùi trước & Cơ lõi vững", machine: "Tạ đơn nặng ôm trước ngực", weight: "16kg - 22kg", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/goblet_squat/0.jpg", imgEnd: "assets/exercises/goblet_squat/1.jpg", detailId: "goblet_squat", tip: "Ôm tạ nặng sát ngực, ngồi sâu ngang gối đẩy gót đứng lên dứt khoát.", setupAngle: "Chân rộng hơn vai mũi chân mở 30°", mistake: "Không sụp khớp gối vào trong." },
      { name: "Leg Extensions (Máy đá đùi trước)", target: "Cơ đùi trước 4 đầu sắc nét", machine: "Máy tập chân trước Leg Extension", weight: "40kg - 60kg (tăng dần)", sets: "3 hiệp x 12-15 reps", rest: "60s", img: "assets/exercises/leg_extensions/0.jpg", imgEnd: "assets/exercises/leg_extensions/1.jpg", detailId: "leg_extensions", tip: "Đá thẳng hết biên độ giữ 1 giây ở đỉnh, hạ chậm bảo vệ khớp gối.", setupAngle: "Đệm đặt ngay trên cổ chân", mistake: "Không nhấc mông khỏi ghế." },
      { name: "Lying Leg Curls (Máy móc đùi sau)", target: "Đùi sau săn chắc & Mông", machine: "Máy móc đùi sau nằm sấp", weight: "30kg - 45kg (tăng dần)", sets: "3 hiệp x 12-15 reps", rest: "60s", img: "assets/exercises/lying_leg_curls/0.jpg", imgEnd: "assets/exercises/lying_leg_curls/1.jpg", detailId: "lying_leg_curls", tip: "Ép sát xương chậu xuống đệm, móc gót chân về mông dứt khoát.", setupAngle: "Đầu gối ngay mép đệm ghế", mistake: "Không nhổm mông lên khi kéo tạ." },
      { name: "Incline Treadmill Steep Hike", target: "Đốt calo & Mỡ nội tạng", machine: "Máy chạy bộ leo dốc", weight: "Dốc: 12% | Tốc độ: 5.0 km/h", sets: "20 phút liên tục", rest: "Uống nước", img: "assets/exercises/incline_treadmill/0.jpg", imgEnd: "assets/exercises/incline_treadmill/1.jpg", detailId: "incline_treadmill", tip: "Đốt mỡ nội tạng mạnh nhất tuần mà bảo vệ khớp gối.", setupAngle: "Độ dốc cao 12%", mistake: "Không vịn tay vào máy chạy." }
    ]
  },
  thu: {
    dayName: "Thứ Năm",
    focus: "Upper Power (Đòn Tạ Ngực - Xô Đơn - Vai Giữa - Xà Kép Máy)",
    meals: {
      bf: "40g yến mạch ngâm sữa chua + 1/2 quả chuối + hạt hạnh nhân. ~330 kcal",
      coffee: "Americano đá + đường ăn kiêng. ~2 kcal",
      fruit10h: "1 quả ổi hoặc 3 múi bưởi. ~60 kcal",
      lunch: "Cơm chay: Đậu hũ luộc chấm tương + nấm kho + canh chua (1/2 cơm). ~470 kcal",
      snack15h: "1 quả táo xanh giòn. ~75 kcal",
      pre: "1 quả chuối tiêu + nước lọc. ~95 kcal",
      dinner: "Cơm bò xào cải thìa (nhiều thịt bò nạc và rau, 1/2 cơm). ~490 kcal"
    },
    gym: [
      { name: "Barbell Flat Bench Press", target: "Dày toàn bộ cơ ngực & Tay sau", machine: "Đòn tạ Olympic & Ghế phẳng", weight: "40kg - 50kg (tính cả đòn)", sets: "4 hiệp x 8-10 reps", rest: "90s", img: "assets/exercises/barbell_bench_press/0.jpg", imgEnd: "assets/exercises/barbell_bench_press/1.jpg", detailId: "barbell_bench_press", tip: "Chân đạp sàn chắc chắn, hạ thanh đòn chạm ngực giữa rồi đẩy mạnh lên.", setupAngle: "Ghế phẳng 180°, khóa bả vai", mistake: "Không nhấc mông khỏi mặt ghế." },
      { name: "Single-Arm Dumbbell Row", target: "Cơ lưng xô từng bên nặng", machine: "Ghế phẳng & Tạ đơn nặng", weight: "14kg - 18kg/bên", sets: "4 hiệp x 10-12 reps/bên", rest: "60s", img: "assets/exercises/single_arm_dumbbell_row/0.jpg", imgEnd: "assets/exercises/single_arm_dumbbell_row/1.jpg", detailId: "single_arm_dumbbell_row", tip: "Kéo tạ về phía hông, siết cơ lưng xô ở đỉnh 1 giây.", setupAngle: "Lưng song song mặt đất", mistake: "Không xoay vặn thân người khi kéo." },
      { name: "Dumbbell Lateral Raise", target: "Cơ vai giữa tạo khung vai rộng", machine: "2 Tạ đơn", weight: "6kg - 8kg/bên", sets: "4 hiệp x 12-15 reps", rest: "45s", img: "assets/exercises/dumbbell_lateral_raise/0.jpg", imgEnd: "assets/exercises/dumbbell_lateral_raise/1.jpg", detailId: "dumbbell_lateral_raise", tip: "Nâng ngang vai, cùi chỏ dẫn hướng hơi cong tạo bờ vai vuông.", setupAngle: "Cùi chỏ hơi gập 15°", mistake: "Không nhún người lấy đà." },
      { name: "Máy Xà Kép Tay Sau (Assisted Dips)", target: "Tay sau dày & Ngực dưới", machine: "Máy tập Dips có trợ lực / Ghế", weight: "Chỉnh mức trợ lực vừa 10-12 rep", sets: "3 hiệp x 10-12 reps", rest: "60s", img: "assets/exercises/dips_triceps/0.jpg", imgEnd: "assets/exercises/dips_triceps/1.jpg", detailId: "dips_triceps", tip: "Nếu phòng có máy Assisted Dips, chỉnh tạ đỡ để hạ sâu 90° rất êm khớp.", setupAngle: "Cùi chỏ khép dọc thân", mistake: "Không rụt cổ hay hạ vai quá sâu." },
      { name: "Incline Treadmill Fat Burner", target: "Đốt mỡ & Giãn cơ tim mạch", machine: "Máy chạy bộ leo dốc", weight: "Dốc: 10% | Tốc độ: 5.2 km/h", sets: "15 - 20 phút liên tục", rest: "Uống nước", img: "assets/exercises/incline_treadmill/0.jpg", imgEnd: "assets/exercises/incline_treadmill/1.jpg", detailId: "incline_treadmill", tip: "Giữ nhịp tim đều 125-138 bpm cuối buổi để tối đa hóa đốt mỡ.", setupAngle: "Độ dốc 10%", mistake: "Không vịn tay vào máy." }
    ]
  },
  fri: {
    dayName: "Thứ Sáu",
    focus: "Full Gym Conditioning (Thiết Bị Toàn Thân + Bụng Cáp + Biến Tốc)",
    meals: {
      bf: "1 tô bún bò Huế (bắp bò nạc, không giò mỡ, 1/2 bún, nhiều rau). ~400 kcal",
      coffee: "Cà phê đen phin đá mộc + đường ăn kiêng. ~2 kcal",
      fruit10h: "1/2 quả bưởi da xanh hoặc 1 quả ổi. ~60 kcal",
      lunch: "Cơm sườn nướng (sườn nạc, 1/2 cơm, không mỡ hành, bỏ trứng chiên). ~520 kcal",
      snack15h: "1 quả táo xanh giòn. ~75 kcal",
      pre: "1 quả chuối tiêu + nước lọc. ~95 kcal",
      dinner: "Gỏi cuốn tôm thịt (4 cuốn chấm ít tương) hoặc salad ức gà nướng. ~430 kcal"
    },
    gym: [
      { name: "Incline Dumbbell Press", target: "Ngực trên & Tay sau", machine: "Ghế dốc 30° - Tạ đơn nặng", weight: "12kg - 16kg/bên", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/incline_dumbbell_press/0.jpg", imgEnd: "assets/exercises/incline_dumbbell_press/1.jpg", detailId: "incline_dumbbell_press", tip: "Hạ tạ sâu cạnh ngực trên 2 giây, đẩy bùng nổ lên siết ngực.", setupAngle: "Ghế dốc 30° chuẩn", mistake: "Không banh cùi chỏ 90°." },
      { name: "Lat Pulldown Wide Grip", target: "Lưng xô chữ V & Bắp tay", machine: "Máy kéo xô thẳng đứng", weight: "40kg - 50kg", sets: "4 hiệp x 10-12 reps", rest: "60s", img: "assets/exercises/lat_pulldown/0.jpg", imgEnd: "assets/exercises/lat_pulldown/1.jpg", detailId: "lat_pulldown", tip: "Kéo mượt về xương quai xanh, siết 2 bả vai dứt khoát.", setupAngle: "Cầm rộng hơn vai 1.5 gang", mistake: "Không đung đưa thân quá 15°." },
      { name: "Kettlebell Swing", target: "Mông đùi sau & Tim phổi", machine: "Tạ chuông (Kettlebell)", weight: "16kg - 20kg", sets: "4 hiệp x 15-20 cái", rest: "60s", img: "assets/exercises/kettlebell_swing/0.jpg", imgEnd: "assets/exercises/kettlebell_swing/1.jpg", detailId: "kettlebell_swing", tip: "Dùng lực đẩy bùng nổ của hông vung tạ lên ngang ngực, rất dễ tập.", setupAngle: "Gập hông thẳng lưng", mistake: "Không dùng tay kéo tạ thay cho lực hông." },
      { name: "Dumbbell Side Bend (Nghiêng eo tạ đơn)", target: "Cơ liên sườn & Giảm mỡ hông", machine: "1 Quả tạ đơn nặng vừa", weight: "10kg - 14kg", sets: "3 hiệp x 15 lần/bên", rest: "45s", img: "assets/exercises/dumbbell_side_bend/0.jpg", imgEnd: "assets/exercises/dumbbell_side_bend/1.jpg", detailId: "dumbbell_side_bend", tip: "Đứng thẳng cầm 1 tạ đơn bên hông, nghiêng người sang 1 bên rồi kéo thẳng lại bằng eo.", setupAngle: "Đứng thẳng lưng, tay kia chống hông", mistake: "Không gập người về trước hay ngửa ra sau." },
      { name: "Treadmill Interval", target: "Xả sạch calo cuối tuần làm việc", machine: "Máy chạy bộ biến tốc", weight: "2p dốc 10% (5km/h) + 1p đi nhanh 6.5km/h", sets: "20 phút (6-7 chu kỳ)", rest: "Hạ nhiệt", img: "assets/exercises/incline_treadmill/0.jpg", imgEnd: "assets/exercises/incline_treadmill/1.jpg", detailId: "incline_treadmill", tip: "Không nhảy bật gây hại gối — đi bộ biến tốc dốc cực êm và đốt mỡ mạnh.", setupAngle: "Xen kẽ dốc & tốc độ", mistake: "Không bám tay vào thanh vịn." }
    ]
  },
  sat: {
    dayName: "Thứ Bảy",
    focus: "Saturday Gym Sculpt (Máy Ngực Cáp - Đùi Máy - Tay Máy - Đốt Mỡ)",
    meals: {
      bf: "Phở gà nạc (bỏ da, nước trong, nhiều rau thơm) hoặc bánh mì ốp la sạch. ~380 kcal",
      coffee: "1 ly cà phê đen mộc pha phin thư giãn cuối tuần. ~5 kcal",
      fruit10h: "1 đĩa dưa hấu hoặc ổi tươi. ~80 kcal",
      lunch: "Cơm gia đình: Cá hấp cuốn bánh tráng rau sống, canh cua rau đay. ~550 kcal",
      snack15h: "1 quả táo xanh hoặc 1 hộp sữa chua không đường. ~70 kcal",
      pre: "1 quả chuối tiêu vừa + 250ml nước lọc. ~95 kcal",
      dinner: "Lẩu gà lá é hoặc lẩu bò nạc (ăn thịt nạc và rau nấm, không ăn mì chiên). ~500 kcal"
    },
    gym: [
      { name: "Cable Chest Press", target: "Ngực giữa & Ngực trong săn nét", machine: "Máy kéo cáp ngồi đẩy ngực", weight: "25kg - 35kg/bên (tăng dần)", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/cable_chest_press/0.jpg", imgEnd: "assets/exercises/cable_chest_press/1.jpg", detailId: "cable_chest_press", tip: "Đẩy thẳng 2 tay cáp về trước chạm nhẹ nhau trước ngực, siết căng 1 giây.", setupAngle: "Ròng rọc ngang tầm ngực", mistake: "Không nhô vai về phía trước." },
      { name: "Machine Shoulder Press (Máy đẩy vai)", target: "Bờ vai vuông & Săn chắc", machine: "Máy đẩy vai ngồi cố định", weight: "35kg - 45kg (tăng dần)", sets: "3 hiệp x 10-12 reps", rest: "60s", img: "assets/exercises/machine_shoulder_press/0.jpg", imgEnd: "assets/exercises/machine_shoulder_press/1.jpg", detailId: "machine_shoulder_press", tip: "Ngồi áp lưng vào đệm máy đẩy thẳng lên, giữ lực căng liên tục ở vai.", setupAngle: "Ghế chỉnh tay nắm ngang vai", mistake: "Không ưỡn cong thắt lưng." },
      { name: "Lying Leg Curls (Máy móc đùi sau)", target: "Đùi sau săn chắc & Mông", machine: "Máy móc đùi sau nằm sấp", weight: "30kg - 45kg (tăng dần)", sets: "3 hiệp x 12-15 reps", rest: "60s", img: "assets/exercises/lying_leg_curls/0.jpg", imgEnd: "assets/exercises/lying_leg_curls/1.jpg", detailId: "lying_leg_curls", tip: "Ép sát xương chậu xuống đệm, móc gót chân về mông dứt khoát.", setupAngle: "Đầu gối ngay mép đệm ghế", mistake: "Không nhổm mông lên khi kéo tạ." },
      { name: "Dumbbell Bicep Curl (Cuốn tạ đơn tay trước)", target: "Bắp tay trước dày & Đầm cơ", machine: "2 Quả tạ đơn", weight: "10kg - 14kg/bên (tăng dần)", sets: "3 hiệp x 10-12 reps", rest: "60s", img: "assets/exercises/dumbbell_bicep_curl/0.jpg", imgEnd: "assets/exercises/dumbbell_bicep_curl/1.jpg", detailId: "dumbbell_bicep_curl", tip: "Cuộn tạ xoay ngửa cổ tay ở đỉnh siết 1 giây, hạ chậm 3 giây kiểm soát.", setupAngle: "Đứng thẳng cố định cùi chỏ", mistake: "Không đung đưa người lấy đà." },
      { name: "Incline Treadmill Fat Burner", target: "Đốt mỡ cuối tuần & Sức bền", machine: "Máy chạy bộ leo dốc", weight: "Dốc: 10-12% | Tốc độ: 5.2 km/h", sets: "20 phút liên tục", rest: "Uống nước", img: "assets/exercises/incline_treadmill/0.jpg", imgEnd: "assets/exercises/incline_treadmill/1.jpg", detailId: "incline_treadmill", tip: "Xả năng lượng cuối tuần gọn nhẹ để tối ăn cùng gia đình thoải mái hơn.", setupAngle: "Độ dốc 10-12%", mistake: "Không vịn tay vào thanh vịn." }
    ]
  },
  sun: {
    dayName: "Chủ Nhật",
    focus: "Chủ Nhật Không Thiết Bị (Tại Nhà / Công Viên) & Phục Hồi",
    gymTitle: "Vận Động Không Thiết Bị & Phục Hồi",
    gymDesc: "Toàn bộ bài Bodyweight nhẹ nhàng tại nhà hoặc công viên.",
    meals: {
      bf: "Phở gà nạc (bỏ da, nước trong, nhiều rau thơm) hoặc bánh mì ốp la sạch. ~380 kcal",
      coffee: "1 ly cà phê đen mộc pha phin thư giãn Chủ Nhật. ~5 kcal",
      fruit10h: "1 đĩa dưa hấu hoặc ổi tươi. ~80 kcal",
      lunch: "Cơm gia đình: Cá hấp cuốn bánh tráng rau sống, canh cua rau đay. ~550 kcal",
      snack15h: "Uống đủ nước lọc + nghỉ ngơi thư giãn. ~0 kcal",
      pre: "Đi dạo bộ công viên 30-45 phút thả lỏng tinh thần.",
      dinner: "Canh rau nấu thịt băm + đậu hũ hấp hoặc lẩu nấm thanh đạm. ~460 kcal"
    },
    gym: [
      { name: "Push-ups (Hít đất tại nhà)", target: "Ngực & Tay sau (Không thiết bị)", machine: "Thảm tại nhà (hoặc chống gối)", weight: "Bodyweight", sets: "3 hiệp x 12-15 cái", rest: "60s", img: "assets/exercises/pushups/0.jpg", imgEnd: "assets/exercises/pushups/1.jpg", detailId: "pushups", tip: "Nếu thấy nặng có thể chống đầu gối xuống thảm hoặc chống tay lên mép bàn.", setupAngle: "Thân thẳng như tấm ván", mistake: "Không võng thắt lưng xuống sàn." },
      { name: "Slow Mountain Climbers", target: "Cơ bụng dưới & Core", machine: "Thảm tại nhà (Không thiết bị)", weight: "Bodyweight", sets: "3 hiệp x 30 giây", rest: "45s", img: "assets/exercises/mountain_climbers/0.jpg", imgEnd: "assets/exercises/mountain_climbers/1.jpg", detailId: "mountain_climbers", tip: "Kéo gối chậm đều có kiểm soát, không cần chạy nhanh mất sức.", setupAngle: "Chống tay thẳng dưới vai", mistake: "Không nhổm mông quá cao." },
      { name: "Bicycle Crunch (Đạp xe siết eo)", target: "Cơ liên sườn thắt eo V-Cut", machine: "Thảm tại nhà (Không thiết bị)", weight: "Bodyweight", sets: "3 hiệp x 20 cái", rest: "45s", img: "assets/exercises/bicycle_crunch/0.jpg", imgEnd: "assets/exercises/bicycle_crunch/1.jpg", detailId: "bicycle_crunch", tip: "Xoay vai đưa cùi chỏ về phía đầu gối đối diện siết mỡ hông.", setupAngle: "Nằm thảm gồng bụng", mistake: "Không dùng tay kéo giật cổ." },
      { name: "Glute Bridge (Nâng hông siết mông)", target: "Mông & Giải tỏa thắt lưng", machine: "Thảm tại nhà (Không thiết bị)", weight: "Bodyweight", sets: "3 hiệp x 20 cái", rest: "45s", img: "assets/exercises/glute_bridge/0.jpg", imgEnd: "assets/exercises/glute_bridge/1.jpg", detailId: "glute_bridge", tip: "Rất tốt cho dân ngồi code nhiều để kích hoạt cơ mông và giảm đau lưng.", setupAngle: "Gối co 90° đạp gót", mistake: "Không ưỡn quá mức thắt lưng." },
      { name: "Đi dạo công viên & Giãn cơ đùi", target: "Hạ Cortisol & Phục hồi khớp", machine: "Ngoài trời / Thảm tập", weight: "Thư giãn nhẹ nhàng", sets: "30p đi dạo + 10p giãn cơ", rest: "Thở sâu", img: "assets/exercises/outdoor_walk/0.jpg", imgEnd: "assets/exercises/quad_stretch/1.jpg", detailId: "outdoor_walk", tip: "Đi bộ thả lỏng và ép giãn cơ đùi trước, lưng cột sống để tuần mới nâng tạ khỏe hơn.", setupAngle: "Hít thở sâu nhịp nhàng", mistake: "Không xem điện thoại khi đi dạo." }
    ]
  }
};

function getActiveWeeklyData() {
  const custom = localStorage.getItem('tqfit_custom_schedule');
  if (custom) {
    try { return JSON.parse(custom); } catch (e) {}
  }
  if (typeof ProfileManager !== 'undefined') {
    const active = ProfileManager.getActiveProfile();
    if (active && active.schedule) return active.schedule;
  }
  return defaultWeeklyData;
}

function getActiveWaterSchedule() {
  if (typeof ProfileManager !== 'undefined') {
    const active = ProfileManager.getActiveProfile();
    if (active && active.waterSchedule && active.waterSchedule.length) return active.waterSchedule;
  }
  return waterSchedule;
}

function getActiveWaterGoal() {
  if (typeof ProfileManager !== 'undefined') {
    const active = ProfileManager.getActiveProfile();
    if (active && active.metrics && active.metrics.waterGoal) return active.metrics.waterGoal;
  }
  return 3000;
}

function saveCustomWeeklyData(data) { localStorage.setItem('tqfit_custom_schedule', JSON.stringify(data)); }
function resetToDefaultWeeklyData() { localStorage.removeItem('tqfit_custom_schedule'); }

function getDayMilestones(data) {
  return [
    { id: 'wake', time: '06:30', title: 'Khởi Động Ngày Mới', badge: '300ml chanh ấm', desc: 'Uống 1 cốc nước ấm thanh lọc tiêu hóa.' },
    { id: 'cardio', time: '06:35 - 06:50', title: '15 Phút Cardio Tại Nhà', badge: 'Đốt 100 kcal', desc: '5 động tác đánh thức cơ thể khi bụng rỗng:', isCardio: true },
    { id: 'bf', time: '07:00', title: 'Bữa Sáng Sạch', badge: 'Đạm nạc', desc: data.meals.bf },
    { id: 'coffee', time: '08:30', title: 'Cà Phê Dev 0 Calo', badge: '+300ml nước', desc: data.meals.coffee },
    { id: 'fruit', time: '10:00', title: 'Trái Cây Giải Lao', badge: '+300ml nước', desc: data.meals.fruit10h },
    { id: 'lunch', time: '12:00', title: 'Bữa Trưa Văn Phòng', badge: '1/2 cơm', desc: data.meals.lunch },
    { id: 'snack', time: '15:30', title: 'Xế Chiều Đi Lại', badge: '+300ml nước', desc: data.meals.snack15h },
    { id: 'pre', time: '17:15', title: 'Nạp Trước Tập', badge: 'Chuối + Nước', desc: data.meals.pre },
    { id: 'gym', time: '18:00 - 19:15', title: data.gymTitle || 'Buổi Tập Gym Thiết Bị', badge: '+500ml nước', desc: data.gymDesc || '100% máy & tạ phòng gym 45p ➔ Đi bộ dốc 20p.', isGym: true },
    { id: 'dinner', time: '19:45', title: 'Bữa Tối Sau Tập', badge: '+250ml nước', desc: data.meals.dinner },
    { id: 'sleep', time: '23:00', title: 'Đi Ngủ Sâu Đốt Mỡ', badge: 'Hạ Cortisol', desc: 'Ngủ 7-8 tiếng phục hồi cơ thể.' }
  ];
}

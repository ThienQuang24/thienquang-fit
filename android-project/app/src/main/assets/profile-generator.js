// Bộ Sinh Lộ Trình & Dinh Dưỡng Khoa Học Cá Nhân Hoá (ThienQuangFit Smart Generator)
const ProfileGenerator = {
  calculateMetrics(data) {
    const h = parseFloat(data.height) || 170;
    const w = parseFloat(data.weight) || 70;
    const age = parseInt(data.age, 10) || 25;
    const isFemale = data.gender === 'female';

    const bmi = (w / ((h / 100) * (h / 100))).toFixed(1);
    const bmr = isFemale
      ? Math.round(10 * w + 6.25 * h - 5 * age - 161)
      : Math.round(10 * w + 6.25 * h - 5 * age + 5);

    const multMap = { desk: 1.35, active: 1.55, labor: 1.75 };
    const tdee = Math.round(bmr * (multMap[data.lifestyle] || 1.35));

    let targetCalo = tdee - 500;
    if (data.goal === 'hypertrophy') targetCalo = tdee + 300;
    else if (data.goal === 'endurance') targetCalo = tdee - 200;
    else if (data.goal === 'posture') targetCalo = tdee - 350;
    targetCalo = Math.max(isFemale ? 1300 : 1550, targetCalo);

    const waterGoal = Math.max(2000, Math.min(4000, Math.round((w * 40) / 100) * 100));
    return { bmi, bmr, tdee, targetCalo, waterGoal };
  },

  generateWaterSchedule(totalMl) {
    const slots = [
      { time: "06:30", label: "Nước ấm chanh thức dậy" },
      { time: "08:30", label: "Nước cùng cữ cà phê" },
      { time: "10:00", label: "Giải lao cùng trái cây" },
      { time: "11:30", label: "30p trước bữa trưa" },
      { time: "14:00", label: "Tỉnh táo làm việc đầu giờ chiều" },
      { time: "15:30", label: "Xế chiều đứng dậy đi lại" },
      { time: "17:00", label: "Trước khi tập luyện" },
      { time: "18:00 - 19:15", label: "Nhấp từng ngụm trong tập" },
      { time: "20:00", label: "Sau bữa tối" },
      { time: "21:30", label: "Trước khi ngủ 1 tiếng" }
    ];
    const portion = Math.round(totalMl / slots.length / 50) * 50;
    return slots.map((s, idx) => ({
      time: s.time,
      amount: (idx === 7 ? (portion + 150) : portion) + "ml",
      label: s.label
    }));
  },

  buildExercisePool(loc, injury, goal) {
    const isHeavy = (goal === 'hypertrophy');
    const exDB = {
      barbell_incline: { name: "Barbell Incline Bench Press", target: "Ngực trên dày & Vai trước", machine: "Khung đòn Olympic & Ghế dốc 30°", weight: "35kg - 45kg (tăng dần)", sets: "4 hiệp x 8-10 reps", rest: "90s", img: "assets/exercises/barbell_incline_bench/0.jpg", imgEnd: "assets/exercises/barbell_incline_bench/1.jpg", detailId: "barbell_incline_bench", tip: "Khóa bả vai, hạ thanh đòn chạm ngực trên rồi đẩy dứt khoát.", setupAngle: "Ghế dốc 30°", mistake: "Không banh cùi chỏ 90°." },
      barbell_bench: { name: "Barbell Flat Bench Press", target: "Toàn bộ cơ ngực & Tay sau", machine: "Đòn tạ Olympic & Ghế phẳng", weight: "40kg - 50kg (tăng dần)", sets: "4 hiệp x 8-10 reps", rest: "90s", img: "assets/exercises/barbell_bench_press/0.jpg", imgEnd: "assets/exercises/barbell_bench_press/1.jpg", detailId: "barbell_bench_press", tip: "Hạ chạm ngực giữa, chân đạp sàn đẩy dứt khoát.", setupAngle: "Ghế phẳng 180°", mistake: "Không nhấc mông khỏi ghế." },
      pec_fly: { name: "Pec Deck Fly (Ép ngực máy)", target: "Rãnh ngực & Bảo vệ cổ tay", machine: "Máy ép bướm cố định", weight: "30kg - 45kg", sets: "3 hiệp x 12 reps", rest: "60s", img: "assets/exercises/pec_deck_fly/0.jpg", imgEnd: "assets/exercises/pec_deck_fly/1.jpg", detailId: "pec_deck_fly", tip: "Ưỡn ngực ép 2 tay vào giữa tạo rãnh sâu.", setupAngle: "Tay ngang ngực", mistake: "Không co vai." },
      incline_db: { name: "Incline Dumbbell Press", target: "Ngực trên & Vai trước", machine: "Ghế dốc 30° - Tạ đơn nặng", weight: isHeavy ? "14kg - 18kg/bên" : "10kg - 14kg/bên", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/incline_dumbbell_press/0.jpg", imgEnd: "assets/exercises/incline_dumbbell_press/1.jpg", detailId: "incline_dumbbell_press", tip: "Khóa bả vai, cùi chỏ mở 60° đẩy ngực trên.", setupAngle: "Ghế dốc 30°", mistake: "Không banh chỏ 90°." },
      shoulder_press: { name: "Machine Shoulder Press (Máy đẩy vai)", target: "Cơ vai trước & Vai giữa", machine: "Máy đẩy vai ngồi cố định", weight: "35kg - 45kg", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/machine_shoulder_press/0.jpg", imgEnd: "assets/exercises/machine_shoulder_press/1.jpg", detailId: "machine_shoulder_press", tip: "Đẩy thẳng trên máy tạo vai vuông tôn eo nhỏ.", setupAngle: "Tay nắm ngang vai", mistake: "Không nhấc lưng khỏi đệm." },
      lat_raise: { name: "Dumbbell Lateral Raise", target: "Cơ vai giữa tôn eo nhỏ", machine: "2 Tạ đơn", weight: "6kg - 8kg/bên", sets: "4 hiệp x 12-15 reps", rest: "45s", img: "assets/exercises/dumbbell_lateral_raise/0.jpg", imgEnd: "assets/exercises/dumbbell_lateral_raise/1.jpg", detailId: "dumbbell_lateral_raise", tip: "Nâng ngang vai, cùi chỏ hơi cong tạo bờ vai vuông.", setupAngle: "Cùi chỏ dẫn hướng", mistake: "Không nhún người lấy đà." },
      tricep_rope: { name: "Tricep Rope Pushdown", target: "Bắp tay sau cắt nét", machine: "Máy kéo cáp - Dây thừng", weight: "20kg - 30kg", sets: "3 hiệp x 12-15 reps", rest: "60s", img: "assets/exercises/tricep_rope_pushdown/0.jpg", imgEnd: "assets/exercises/tricep_rope_pushdown/1.jpg", detailId: "tricep_rope_pushdown", tip: "Khóa chặt cùi chỏ sát sườn, kéo xuống tách 2 đầu dây.", setupAngle: "Dây cao ngang trán", mistake: "Không vung cùi chỏ." },
      dips_triceps: { name: "Máy Xà Kép Tay Sau (Assisted Dips)", target: "Tay sau dày & Ngực dưới", machine: "Máy Dips trợ lực", weight: "Chỉnh tạ đỡ vừa 10-12 rep", sets: "3 hiệp x 10-12 reps", rest: "60s", img: "assets/exercises/dips_triceps/0.jpg", imgEnd: "assets/exercises/dips_triceps/1.jpg", detailId: "dips_triceps", tip: "Hạ sâu góc 90°, khép cùi chỏ dọc thân đẩy căng.", setupAngle: "Thân thẳng", mistake: "Không rụt cổ." },
      lat_pull: { name: "Lat Pulldown Wide Grip", target: "Lưng xô chữ V & Chống gù", machine: "Máy kéo xô thẳng đứng", weight: "40kg - 50kg", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/lat_pulldown/0.jpg", imgEnd: "assets/exercises/lat_pulldown/1.jpg", detailId: "lat_pulldown", tip: "Ưỡn nhẹ ngực, kéo thanh đòn về quai xanh mở rộng xô.", setupAngle: "Cầm rộng hơn vai 1.5 gang", mistake: "Không ngửa người quá 15°." },
      cable_row: { name: "Seated Cable Row", target: "Lưng giữa dày & Chống gù", machine: "Máy cáp ngang V-Bar", weight: "35kg - 45kg", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/seated_cable_row/0.jpg", imgEnd: "assets/exercises/seated_cable_row/1.jpg", detailId: "seated_cable_row", tip: "Lưng thẳng tắp, kéo sát rốn chống tật gù lưng.", setupAngle: "Tay nắm chữ V kéo về rốn", mistake: "Không gù lưng." },
      incline_row: { name: "Dumbbell Incline Row", target: "Lưng trên & Vai sau (Chống gù)", machine: "Ghế dốc 30° & 2 Tạ đơn", weight: "10kg - 14kg/bên", sets: "3 hiệp x 12-15 reps", rest: "60s", img: "assets/exercises/dumbbell_incline_row/0.jpg", imgEnd: "assets/exercises/dumbbell_incline_row/1.jpg", detailId: "dumbbell_incline_row", tip: "Nằm úp ngực lên ghế dốc kéo 2 tạ đơn cực êm lưng.", setupAngle: "Ngực dán sát ghế dốc", mistake: "Không nhấc ngực rời đệm." },
      bicep_curl: { name: "Dumbbell Bicep Curl", target: "Chuột bắp tay trước", machine: "2 Quả tạ đơn", weight: "10kg - 14kg/bên", sets: "3 hiệp x 10-12 reps", rest: "60s", img: "assets/exercises/dumbbell_bicep_curl/0.jpg", imgEnd: "assets/exercises/dumbbell_bicep_curl/1.jpg", detailId: "dumbbell_bicep_curl", tip: "Cuộn tạ xoay ngửa cổ tay ở đỉnh, hạ chậm 3 giây.", setupAngle: "Đứng thẳng cố định chỏ", mistake: "Không đung đưa người." },
      single_row: { name: "Single-Arm Dumbbell Row", target: "Lưng xô từng bên nặng", machine: "Ghế phẳng & Tạ đơn", weight: "14kg - 18kg", sets: "4 hiệp x 10-12 reps/bên", rest: "60s", img: "assets/exercises/single_arm_dumbbell_row/0.jpg", imgEnd: "assets/exercises/single_arm_dumbbell_row/1.jpg", detailId: "single_arm_dumbbell_row", tip: "Kéo tạ về phía hông, siết cơ xô ở đỉnh.", setupAngle: "Lưng song song sàn", mistake: "Không xoay vặn thân." },
      decline_crunch: { name: "Decline Bench Crunch (Ghế dốc)", target: "Múi bụng trên & giữa", machine: "Ghế dốc gập bụng + Đĩa tạ", weight: "Bodyweight / +5-10kg", sets: "4 hiệp x 15 reps", rest: "60s", img: "assets/exercises/decline_crunch/0.jpg", imgEnd: "assets/exercises/decline_crunch/1.jpg", detailId: "decline_crunch", tip: "Móc chân lên đệm ghế dốc, cuộn bụng lên 45° thở hết hơi.", setupAngle: "Ghế dốc 15-30°", mistake: "Không ghì kéo cổ." },
      dumbbell_side_bend: { name: "Dumbbell Side Bend (Nghiêng eo tạ đơn)", target: "Cơ liên sườn & Mỡ hông", machine: "1 Quả tạ đơn", weight: "10kg - 14kg", sets: "3 hiệp x 15 lần/bên", rest: "45s", img: "assets/exercises/dumbbell_side_bend/0.jpg", imgEnd: "assets/exercises/dumbbell_side_bend/1.jpg", detailId: "dumbbell_side_bend", tip: "Chỉ cầm tạ 1 bên mỗi lượt, đứng thẳng nghiêng eo kéo lên dứt khoát.", setupAngle: "Đứng thẳng tay kia chống hông", mistake: "Không gập người về trước." },
      cable_chest: { name: "Cable Chest Press", target: "Ngực giữa & Ngực trong", machine: "Máy kéo cáp ngồi đẩy ngực", weight: "25kg - 35kg/bên", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/cable_chest_press/0.jpg", imgEnd: "assets/exercises/cable_chest_press/1.jpg", detailId: "cable_chest_press", tip: "Đẩy thẳng 2 tay cáp về trước siết căng ngực.", setupAngle: "Ròng rọc ngang ngực", mistake: "Không nhô vai." },
      leg_ext: { name: "Leg Extensions (Máy đá đùi trước)", target: "Cơ đùi trước 4 đầu", machine: "Máy đá đùi ngồi cố định", weight: "40kg - 60kg", sets: "3 hiệp x 12-15 reps", rest: "60s", img: "assets/exercises/leg_extensions/0.jpg", imgEnd: "assets/exercises/leg_extensions/1.jpg", detailId: "leg_extensions", tip: "Đá thẳng hết biên độ giữ 1 giây ở đỉnh.", setupAngle: "Đệm đặt trên cổ chân", mistake: "Không nhấc mông khỏi ghế." },
      leg_curl: { name: "Lying Leg Curls (Máy móc đùi sau)", target: "Đùi sau & Mông săn chắc", machine: "Máy móc đùi sau nằm sấp", weight: "30kg - 45kg", sets: "3 hiệp x 12-15 reps", rest: "60s", img: "assets/exercises/lying_leg_curls/0.jpg", imgEnd: "assets/exercises/lying_leg_curls/1.jpg", detailId: "lying_leg_curls", tip: "Ép sát xương chậu xuống đệm, móc gót về mông.", setupAngle: "Gối ngay mép đệm", mistake: "Không nhổm mông lên." },
      preacher_curl: { name: "Machine Preacher Curls", target: "Bắp tay trước dày", machine: "Máy cuốn tay trước đệm dốc", weight: "25kg - 35kg", sets: "3 hiệp x 10-12 reps", rest: "60s", img: "assets/exercises/machine_preacher_curls/0.jpg", imgEnd: "assets/exercises/machine_preacher_curls/1.jpg", detailId: "machine_preacher_curls", tip: "Cô lập 100% bắp tay trước cực đầm.", setupAngle: "Nách tỳ đỉnh đệm", mistake: "Không bật khớp chỏ." },
      leg_press: { name: "Leg Press 45°", target: "Cơ đùi & Mông nặng an toàn gối", machine: "Máy đạp đùi 45°", weight: "60kg - 90kg", sets: "4 hiệp x 10-12 reps", rest: "90s", img: "assets/exercises/leg_press/0.jpg", imgEnd: "assets/exercises/leg_press/1.jpg", detailId: "leg_press", tip: "Hạ sâu 90°, khi đạp lên KHÔNG khóa khớp gối.", setupAngle: "Bàn chân giữa bàn đạp", mistake: "Không duỗi thẳng khóa chết gối." },
      goblet_squat: { name: "Goblet Squat", target: "Đùi trước & Mông săn chắc", machine: "Tạ đơn nặng trước ngực", weight: "14kg - 20kg", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/goblet_squat/0.jpg", imgEnd: "assets/exercises/goblet_squat/1.jpg", detailId: "goblet_squat", tip: "Ôm tạ sát ngực, hạ mông ngang gối, lưng thẳng.", setupAngle: "Chân rộng hơn vai mở 30°", mistake: "Không sụp gối vào trong." },
      rdl: { name: "Dumbbell Romanian Deadlift", target: "Đùi sau & Nâng cơ mông", machine: "2 Quả tạ đơn nặng", weight: "14kg - 18kg/bên", sets: "4 hiệp x 10-12 reps", rest: "75s", img: "assets/exercises/romanian_deadlift/0.jpg", imgEnd: "assets/exercises/romanian_deadlift/1.jpg", detailId: "romanian_deadlift", tip: "Đẩy hông ra sau, tạ lướt sát ống đồng căng đùi sau.", setupAngle: "Gối chùng nhẹ cố định", mistake: "Không cong lưng khi cúi." },
      calf_raise: { name: "Standing Calf Raise", target: "Bắp chân thon khỏe", machine: "Bục nhón + Tạ đơn / Máy", weight: "14kg - 18kg/bên", sets: "3 hiệp x 15 reps", rest: "45s", img: "assets/exercises/standing_calf_raise/0.jpg", imgEnd: "assets/exercises/standing_calf_raise/1.jpg", detailId: "standing_calf_raise", tip: "Nhón hết biên độ, giữ 1s ở đỉnh siết căng.", setupAngle: "1/3 mũi chân mép bục", mistake: "Không nhún nhảy quán tính." },
      kb_swing: { name: "Kettlebell Swing", target: "Mông đùi sau & Tim phổi", machine: "Tạ chuông (Kettlebell)", weight: "16kg - 20kg", sets: "4 hiệp x 15-20 cái", rest: "60s", img: "assets/exercises/kettlebell_swing/0.jpg", imgEnd: "assets/exercises/kettlebell_swing/1.jpg", detailId: "kettlebell_swing", tip: "Dùng lực hông vung tạ lên ngang ngực.", setupAngle: "Gập hông thẳng lưng", mistake: "Không dùng vai nhấc tạ." },
      treadmill: { name: "Incline Treadmill Fat Burner", target: "Mỡ nội tạng & Toàn thân", machine: "Máy chạy bộ leo dốc", weight: "Dốc: 10-12% | Tốc độ: 5.2 km/h", sets: "20 phút liên tục", rest: "Uống ngụm nước", img: "assets/exercises/incline_treadmill/0.jpg", imgEnd: "assets/exercises/incline_treadmill/1.jpg", detailId: "incline_treadmill", tip: "Không vịn tay vào máy! Đánh tay tự nhiên ép mỡ bụng.", setupAngle: "Độ dốc 10-12%", mistake: "Cấm bám tay vào thanh vịn." },
      pushups: { name: "Push-ups (Hít đất tại nhà)", target: "Ngực & Tay sau (Không máy)", machine: "Thảm tại nhà (hoặc chống gối)", weight: "Bodyweight", sets: "3 hiệp x 12-15 cái", rest: "60s", img: "assets/exercises/pushups/0.jpg", imgEnd: "assets/exercises/pushups/1.jpg", detailId: "pushups", tip: "Gồng cứng thân như tấm ván, có thể chống gối nếu nặng.", setupAngle: "Tay rộng hơn vai", mistake: "Không võng thắt lưng." },
      glute_bridge: { name: "Glute Bridge & Siết mông", target: "Mông & Đùi sau an toàn cho gối", machine: "Thảm tập nằm ngửa", weight: "Bodyweight", sets: "3 hiệp x 20 cái", rest: "45s", img: "assets/exercises/glute_bridge/0.jpg", imgEnd: "assets/exercises/glute_bridge/1.jpg", detailId: "glute_bridge", tip: "Siết chặt cơ mông ở đỉnh 2 giây, hạ chậm.", setupAngle: "Gối co 90°", mistake: "Không ưỡn thắt lưng." },
      bike_crunch: { name: "Bicycle Crunch (Đạp xe siết eo)", target: "Cơ liên sườn thắt eo", machine: "Thảm tại nhà", weight: "Bodyweight", sets: "3 hiệp x 20 cái", rest: "45s", img: "assets/exercises/bicycle_crunch/0.jpg", imgEnd: "assets/exercises/bicycle_crunch/1.jpg", detailId: "bicycle_crunch", tip: "Xoay vai đưa chỏ về đầu gối đối diện siết mỡ hông.", setupAngle: "Nằm thảm", mistake: "Không giật cổ." },
      mountain: { name: "Slow Mountain Climbers", target: "Cơ bụng dưới & Core", machine: "Thảm tại nhà", weight: "Bodyweight", sets: "3 hiệp x 30 giây", rest: "45s", img: "assets/exercises/mountain_climbers/0.jpg", imgEnd: "assets/exercises/mountain_climbers/1.jpg", detailId: "mountain_climbers", tip: "Kéo gối chậm đều có kiểm soát, giữ hông thấp.", setupAngle: "Tay chống thẳng vai", mistake: "Không nhổm mông quá cao." },
      walk: { name: "Đi dạo công viên & Giãn cơ đùi", target: "Phục hồi & Hạ Cortisol", machine: "Ngoài trời / Thảm tập", weight: "Thư giãn", sets: "30p đi dạo + 10p giãn cơ", rest: "Thở sâu", img: "assets/exercises/outdoor_walk/0.jpg", imgEnd: "assets/exercises/quad_stretch/1.jpg", detailId: "outdoor_walk", tip: "Hạ hormone Cortisol và giãn cơ phục hồi cho tuần mới.", setupAngle: "Hít thở sâu", mistake: "Không xem điện thoại khi đi dạo." }
    };

    if (injury === 'wrist') { exDB.pushups = exDB.pec_fly; exDB.barbell_bench = exDB.pec_fly; exDB.barbell_incline = exDB.pec_fly; }
    if (injury === 'knee') { exDB.goblet_squat = exDB.glute_bridge; exDB.leg_press = exDB.glute_bridge; exDB.leg_ext = exDB.leg_curl; }
    if (injury === 'back') { exDB.rdl = exDB.glute_bridge; exDB.single_row = exDB.cable_row; exDB.kb_swing = exDB.leg_press; }
    return exDB;
  },

  generateCustomSchedule(profile) {
    const P = this.buildExercisePool(profile.location, profile.injury, profile.goal);
    const cal = profile.metrics.targetCalo;

    const mealsBase = {
      bf: `1 ổ bánh mì ốp la (không bơ, không sốt béo, nhiều dưa ngò). ~${Math.round(cal * 0.22)} kcal`,
      coffee: "Americano đá / Cà phê đen phin + đường ăn kiêng. ~2 kcal",
      fruit10h: "1 quả ổi vừa (giàu vitamin C, no lâu) hoặc 3 múi bưởi. ~60 kcal",
      lunch: `Cơm gà xé nạc hoặc cá hấp (1/2 chén cơm, nhiều rau luộc). ~${Math.round(cal * 0.35)} kcal`,
      snack15h: "1 cốc nước dừa tươi hoặc 1 quả táo xanh. ~60 kcal",
      pre: "1 quả chuối tiêu vừa + 250ml nước lọc. ~95 kcal",
      dinner: `Canh rong biển thịt nạc băm + rau xào tỏi ít dầu. ~${Math.round(cal * 0.28)} kcal`
    };

    const isHome = profile.location === 'home';
    const pushList = isHome ? [P.pushups, P.lat_raise, P.single_row, P.mountain, P.bike_crunch] : [P.barbell_incline, P.pec_fly, P.shoulder_press, P.tricep_rope, P.treadmill];
    const pullList = isHome ? [P.single_row, P.lat_raise, P.bicep_curl, P.mountain, P.bike_crunch] : [P.lat_pull, P.cable_row, P.incline_row, P.preacher_curl, P.decline_crunch];
    const legList = isHome ? [P.goblet_squat, P.glute_bridge, P.mountain, P.bike_crunch, P.walk] : [P.leg_press, P.goblet_squat, P.leg_ext, P.leg_curl, P.treadmill];
    const upperList = isHome ? [P.pushups, P.lat_raise, P.single_row, P.bike_crunch, P.glute_bridge] : [P.barbell_bench, P.single_row, P.lat_raise, P.dips_triceps, P.treadmill];
    const friList = isHome ? [P.pushups, P.goblet_squat, P.mountain, P.bike_crunch, P.walk] : [P.incline_db, P.lat_pull, P.kb_swing, P.dumbbell_side_bend, P.treadmill];
    const satList = isHome ? [P.pushups, P.lat_raise, P.glute_bridge, P.mountain, P.walk] : [P.cable_chest, P.shoulder_press, P.leg_curl, P.bicep_curl, P.treadmill];
    const sunList = [P.pushups, P.mountain, P.bike_crunch, P.glute_bridge, P.walk];

    return {
      mon: { dayName: "Thứ Hai", focus: `${profile.goal === 'hypertrophy' ? 'Tăng Khối Cơ' : 'Siết Nét'} Push (Thiết Bị Gym)`, meals: mealsBase, gym: pushList },
      tue: { dayName: "Thứ Ba", focus: "Pull Nặng (Máy Kéo Xô - Cáp - Máy Bụng)", meals: mealsBase, gym: pullList },
      wed: { dayName: "Thứ Tư", focus: "Thân Dưới Nặng (Máy Đạp Đùi - Squat - RDL)", meals: mealsBase, gym: legList },
      thu: { dayName: "Thứ Năm", focus: "Upper Power (Đòn Tạ Ngực - Xô - Vai - Dips)", meals: mealsBase, gym: upperList },
      fri: { dayName: "Thứ Sáu", focus: "Full Gym Conditioning (Thiết Bị Toàn Thân)", meals: mealsBase, gym: friList },
      sat: { dayName: "Thứ Bảy", focus: "Saturday Gym Sculpt (Máy Ngực Cáp - Đùi Máy - Tay Máy)", meals: mealsBase, gym: satList },
      sun: { dayName: "Chủ Nhật", focus: "Chủ Nhật Không Thiết Bị & Phục Hồi", gymTitle: "Vận Động Không Thiết Bị & Phục Hồi", gymDesc: "Toàn bộ bài Bodyweight nhẹ nhàng tại nhà hoặc công viên.", meals: mealsBase, gym: sunList }
    };
  },

  createProfile(formData) {
    const metrics = this.calculateMetrics(formData);
    const duration = parseInt(formData.duration, 10) || 60;
    const fmt = (d) => (typeof DateEngine !== 'undefined' ? DateEngine.formatLocalISO(d) : d.toISOString().slice(0, 10));
    const startDate = formData.startDate || fmt(new Date());
    const end = new Date(startDate + 'T00:00:00');
    end.setDate(end.getDate() + duration);
    const endDate = fmt(end);

    const profile = {
      id: 'profile_' + Date.now(),
      name: formData.name || 'Người Tập Mới',
      gender: formData.gender || 'male',
      age: parseInt(formData.age, 10) || 25,
      height: parseFloat(formData.height) || 170,
      weight: parseFloat(formData.weight) || 70,
      targetWeight: parseFloat(formData.targetWeight) || (parseFloat(formData.weight) - 5),
      waist: parseFloat(formData.waist) || 85,
      targetWaist: parseFloat(formData.targetWaist) || 78,
      durationDays: duration,
      startDate,
      endDate,
      lifestyle: formData.lifestyle || 'desk',
      goal: formData.goal || 'fat_loss',
      location: formData.location || 'gym',
      frequency: parseInt(formData.frequency, 10) || 5,
      injury: formData.injury || 'none',
      metrics,
      waterSchedule: this.generateWaterSchedule(metrics.waterGoal),
      isDefault: false
    };

    profile.schedule = this.generateCustomSchedule(profile);
    return profile;
  }
};

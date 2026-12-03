# 📘 Hướng Dẫn Kết Nối GitHub, Quy Trình Chỉnh Sửa & Mô Tả Chi Tiết Ứng Dụng THIENQUANG FIT

Tài liệu này hướng dẫn chi tiết cách kéo mã nguồn dự án từ GitHub về máy tính để chỉnh sửa, đồng bộ sang ứng dụng Android APK, đẩy code ngược lên GitHub, đồng thời tổng hợp đầy đủ kiến trúc và các tính năng hiện có của ứng dụng **THIENQUANG FIT** (phiên bản `v1.0.9`).

---

## 🔗 Thông Tin Kho Lưu Trữ (GitHub)

- **Tài khoản GitHub:** `ThienQuang24`
- **Repository:** [https://github.com/ThienQuang24/thienquang-fit](https://github.com/ThienQuang24/thienquang-fit)
- **Nhánh chính:** `main`
- **Link tải nhanh APK phát hành (v1.0.9):** [ThienQuangFit.apk (GitHub Release)](https://github.com/ThienQuang24/thienquang-fit/releases/download/v1.0.9/ThienQuangFit.apk)

> **Lưu ý cấu trúc Repo:** Kho `thienquang-fit` chứa toàn bộ dự án **THIENQUANG FIT** (`gym-dev-plan/` và `android-project/`) cùng một số thư mục dự án khác trước đây trong workspace (`ai_dj_bot/`, `ai_survival/`, `di-chua-online/`, ...). Khi chỉnh sửa app thể hình, bạn chỉ cần làm việc trong hai thư mục chính là `gym-dev-plan/` và `android-project/`.

---

## 🛠️ Phần 1: Hướng Dẫn Kết Nối GitHub Để Chỉnh Sửa Dự Án

### Bước 1: Tải mã nguồn về máy (Clone)

Mở Terminal trên macOS và di chuyển vào thư mục làm việc của bạn (ví dụ `/Users/admin/thien-quang`), sau đó clone repo:

#### Cách A: Dùng HTTPS (Khuyên dùng — macOS Keychain đã có sẵn thông tin đăng nhập `ThienQuang24`)
```bash
cd /Users/admin/thien-quang
git clone https://github.com/ThienQuang24/thienquang-fit.git
cd thienquang-fit
```
*(Nếu Git hỏi mật khẩu khi push/pull trên HTTPS, sử dụng Personal Access Token của tài khoản `ThienQuang24` thay cho mật khẩu GitHub thông thường).*

#### Cách B: Nếu muốn dùng SSH (`git@github.com`)
Trên máy hiện có khóa công khai tại `~/.ssh/id_ed25519.pub`, nhưng chưa được thêm lên tài khoản GitHub (kết nối SSH hiện báo `Permission denied (publickey)`). Nếu muốn dùng SSH:
1. Sao chép public key:
   ```bash
   cat ~/.ssh/id_ed25519.pub | pbcopy
   ```
2. Vào **GitHub → Settings → SSH and GPG keys → New SSH key**, dán khóa vào và lưu.
3. Kiểm tra kết nối và clone:
   ```bash
   ssh -T git@github.com
   git clone git@github.com:ThienQuang24/thienquang-fit.git
   ```

---

### Bước 2: Kiểm tra cấu hình Git cục bộ

Trước khi commit, đảm bảo danh tính Git đã được thiết lập (trên máy hiện chưa có `~/.gitconfig` toàn cục):
```bash
git config user.name "ThienQuang"
git config user.email "thienquang@local"
```
*(Hoặc thêm `--global` nếu muốn áp dụng cho toàn bộ máy).*

---

### Bước 3: Chạy thử Web App trên máy để phát triển

Toàn bộ giao diện & logic Web/PWA nằm trong `gym-dev-plan/`. Bạn có thể chạy trực tiếp bằng Python HTTP server:
```bash
python3 -m http.server 3333 --directory gym-dev-plan
```
Sau đó mở trình duyệt tại: `http://localhost:3333`.

> **Lưu ý cache khi sửa code JS/HTML:**  
> Ứng dụng dùng Service Worker (`gym-dev-plan/sw.js`) và query string version trên thẻ `<script>` trong `gym-dev-plan/index.html` (hiện tại là `?v=20261203_v38` và `CACHE_NAME = 'thienquangfit-v38'`). Khi chỉnh sửa file `.js`, nhớ tăng số phiên bản (ví dụ `v39`) ở cả `sw.js`, `app.js` và `index.html` để trình duyệt/APK nhận bản mới ngay.

---

### Bước 4: Đồng bộ sang Android Project & Build lại file APK

Ứng dụng Android bọc giao diện Web từ thư mục `android-project/app/src/main/assets/`. Mỗi khi bạn sửa code trong `gym-dev-plan/`, hãy thực hiện 3 bước sau để đóng gói APK mới:

1. **Đồng bộ file web sang assets của Android:**
   ```bash
   rsync -av --exclude="*.apk" --exclude="*.log" gym-dev-plan/ android-project/app/src/main/assets/
   ```
2. **Tăng `versionCode` và `versionName`** trong `android-project/app/build.gradle` (để cài đè trên điện thoại không cần gỡ bản cũ, giữ nguyên 100% dữ liệu đã tập):
   ```gradle
   versionCode 4
   versionName "1.0.3"
   ```
3. **Build file APK Debug và chép ra thư mục web:**
   ```bash
   cd android-project
   /Users/admin/.gradle-bin/bin/gradle assembleDebug
   cp app/build/outputs/apk/debug/app-debug.apk ../gym-dev-plan/ThienQuangFit.apk
   cd ..
   ```

---

### Bước 5: Đẩy thay đổi lên GitHub (Commit & Push)

```bash
git status
git add .
git commit -m "feat: mo ta ngan gon thay doi cua ban"
git push origin main
```

---

## 📱 Phần 2: Mô Tả Chi Tiết Kiến Trúc & Tính Năng App Hiện Tại

### 1. Kiến trúc tổng thể

```text
thienquang-fit/
├── gym-dev-plan/                    # Web App (Mobile-First PWA, Tailwind CSS, Vanilla JS)
│   ├── index.html                   # Giao diện chính, Top Bar, Modals (AI, Settings, Detail)
│   ├── app.js                       # Điều phối lịch trình, nước, tiến độ, thông báo
│   ├── date-engine.js               # Tính ngày bắt đầu/kết thúc, thanh trượt ngày
│   ├── data.js                      # Dữ liệu gốc (Nước 3L, Cardio sáng 15p, Gym 60 ngày)
│   ├── plans-v2-v3.js               # Giáo án mở rộng (Tăng cơ V-Taper & Tập tại nhà 30p)
│   ├── workout-ui.js                # Render danh sách bài tập, milestones, modal Chuẩn Form
│   ├── exercise-details.js          # Hướng dẫn chi tiết từng bước thực hiện động tác
│   ├── workout-timer.js             # Bộ đếm giờ tập Gym/Cardio/Nghỉ & HUD nổi
│   ├── food-log.js                  # Nhật ký ăn phát sinh / tiệc nhậu (Damage Control)
│   ├── extra-workout.js             # Thêm bài tập bổ sung ngoài lịch
│   ├── profile-manager.js           # Quản lý đa hồ sơ & luồng onboarding lần đầu
│   ├── profile-generator.js         # Thuật toán tính TDEE/Calo/Nước & tạo giáo án cá nhân
│   ├── profile-ui.js                # Giao diện chọn hồ sơ & Wizard tạo mục tiêu mới
│   ├── ai-coach.js                  # Giao diện chat AI Coach & xử lý quick prompt / action
│   ├── gemini-api.js                # Kết nối Google Gemini API + Timeout + Auto-Fallback
│   ├── offline-coach.js             # AI xử lý cục bộ khi chưa có API Key / mất mạng
│   ├── sw.js & manifest.json        # Cấu hình PWA & cache offline
│   └── assets/exercises/            # Bộ ảnh minh họa Start (0.jpg) & Peak (1.jpg)
└── android-project/                 # Native Android WebView Wrapper (Java, Gradle)
    └── app/src/main/
        ├── AndroidManifest.xml      # Quyền INTERNET, POST_NOTIFICATIONS, VIBRATE
        ├── build.gradle             # minSdk 24, targetSdk 34, versionCode 10 (v1.0.9)
        ├── assets/                  # Bản sao đồng bộ từ gym-dev-plan/
        └── java/com/thienquangfit/app/
            └── MainActivity.java    # WebView + AndroidBridge + NotificationChannel
```

---

### 2. Chi tiết các tính năng đang hoạt động

#### A. Hệ thống Đa Hồ Sơ & Cá Nhân Hóa Lộ Trình (`profile-manager.js`, `profile-generator.js`, `profile-ui.js`)
- **Màn hình chào mừng lần đầu (`checkInitialOnboarding`):** Khi mới cài đặt, người dùng có 2 lựa chọn:
  1. **Mục tiêu sẵn ("Thiên Quang"):** Giảm mỡ siết eo 60 ngày (`80kg ➔ 70kg`, vòng eo `96cm ➔ 80cm`). Hồ sơ mặc định này được khóa bảo vệ để không bị xóa nhầm.
  2. **Mục tiêu mới (Wizard):** Cho phép người khác tự nhập thông số cá nhân: Tên, giới tính, tuổi, chiều cao, cân nặng hiện tại/mục tiêu, vòng eo hiện tại/mục tiêu, số ngày lộ trình, tính chất công việc (`desk`, ...), mục tiêu (`fat_loss` / `hypertrophy`), địa điểm tập (`gym` / `home`), tần suất buổi/tuần và **tình trạng chấn thương** (`none`, `wrist`, `knee`, `back`).
- **Tự động tính chỉ số & lọc bài tập an toàn:**
  - Tự tính lượng calo mục tiêu (`targetCalo`), mục tiêu nước uống (`waterGoal`) và chia khung giờ uống nước tương ứng.
  - Tự động thay thế các bài tập gây áp lực lên vùng chấn thương (ví dụ: đau cổ tay thay `Push-ups` bằng `Pec Deck Fly`; đau gối thay `Goblet Squat` / `Leg Press` bằng `Glute Bridge`; đau lưng thay `RDL` bằng `Glute Bridge`).
- Chuyển đổi qua lại nhiều hồ sơ ngay từ thanh Header trên cùng (`ProfileUI.openProfileModal()`).

#### B. Quản lý Ngày & Thanh Lộ Trình Thông Minh (`date-engine.js`, `app.js`)
- Sử dụng `DateEngine.formatLocalISO()` theo giờ địa phương (tránh lỗi lệch múi giờ UTC).
- **Giới hạn hiển thị nghiêm ngặt:** Thanh trượt ngày (`getWeekStrip`) chỉ hiển thị các ngày từ `startDate` đến `endDate`, tuyệt đối không hiển thị ngày quá khứ trước ngày bắt đầu đã chọn.
- Hỗ trợ đổi ngày bắt đầu (`changeStartDate`) trực tiếp trên thẻ Hành Trình và tự đồng bộ lại hồ sơ đang kích hoạt.
- Tự động đánh dấu trạng thái **Quá hạn / Chưa hoàn thành** (`isMilestoneOverdue`) bằng cảnh báo màu đỏ nhấp nháy cho các cữ nước và mốc thời gian trong ngày hôm nay hoặc ngày đã qua.

#### C. Lịch Uống Nước & Lịch Trình Trong Ngày (`data.js`, `app.js`, `workout-ui.js`)
- **Lịch uống nước (`waterSchedule`):** Chia sẵn 9 mốc từ `06:30` đến `21:30` (300ml–350ml/lần, mục tiêu ~3.000ml/ngày), kèm thanh tiến độ % và âm thanh phản hồi (`playDing()`).
- **Timeline hằng ngày (`renderSchedule`):** Theo dõi tiến độ hoàn thành theo % của các mốc: Cardio sáng, các bữa ăn (Sáng, Cà phê, Trái cây 10h, Trưa, Ăn xế 15h, Pre-workout, Tối sau tập), và buổi tập Gym chiều.
- **Thư viện động tác Chuẩn Form (`WorkoutUI.openDetail`, `exercise-details.js`):** Mỗi bài tập có 2 ảnh đối chiếu (**1. Bắt Đầu** và **2. Siết Đỉnh**), thông số máy/tạ/hiệp, góc độ setup, lỗi sai cần tránh và các bước thực hiện chi tiết.

#### D. Bộ Đếm Giờ Tập Luyện & Thời Gian Nghỉ (`workout-timer.js`)
- **HUD nổi cố định dưới màn hình (`#workout-timer-hud`):** Hiển thị tên bài đang tập, đồng hồ đếm, thanh tiến độ và nút **⏸ Dừng / ▶ Tiếp**.
- **Bài tập Gym:** Bấm **▶ BẮT ĐẦU** để đếm thời gian tăng dần (`elapsed`); bấm **⏹ KẾT THÚC** để hoàn thành bài tập (người tập tự chủ động thời gian nghỉ giữa các bài tạ).
- **Bài tập Cardio sáng 15 phút (5 bài x 150s):** Đếm ngược 2 phút 30 giây, phát tiếng `tick` cảnh báo 3 giây cuối (`playTick()`), tự động đánh dấu hoàn thành khi hết giờ và chuyển ngay sang **đồng hồ nghỉ 30 giây** (có nút `+15s` và `Bỏ Qua ⏭`).

#### E. Nhật Ký Ăn Thực Tế & Tập Bổ Sung (`food-log.js`, `extra-workout.js`)
- **Food Log & Damage Control (`tqfit_food_log`):** Tích hợp ngay trong khung bữa tối, cho phép ghi nhận nhanh các tình huống phát sinh thực tế qua 6 nút chọn nhanh (*Đi nhậu bạn bè*, *Lẩu/Nướng BBQ*, *Liên hoan/Tiệc*, *Trà sữa/Ăn vặt*, *Ăn quán ngoài*, *Tự nhập món*), tính tổng calo nạp thêm, đánh dấu đồ uống có cồn và đưa ra lời khuyên bù trừ cho ngày hôm sau.
- **Bài tập bổ sung (`ExtraWorkout`):** Cho phép thêm các hoạt động thể thao ngoài giáo án kèm ước tính calo tiêu hao theo thời lượng.

#### F. Trợ Lý HLV Gemini AI & Dự Phòng Offline (`ai-coach.js`, `gemini-api.js`, `offline-coach.js`)
- **Kết nối trực tiếp Google Gemini API:**
  - Hỗ trợ nhập và kiểm tra API Key trong modal Cài đặt AI.
  - Trang bị **Timeout 5s/8s** (`AbortController`) và cơ chế **Smart Auto-Fallback** qua 3 model: `gemini-3.5-flash-lite` ➔ `gemini-3-flash-preview` ➔ `gemini-3.8-flash` (tự chuyển sang model nhanh hơn nếu model lớn bị quá tải HTTP 503).
- **Thực thi hành động trực tiếp vào giáo án:** AI có thể trả về khối JSON ```` ```action ```` để tự động **Thêm bài tập** (`ADD_EXERCISE`), **Đổi bài tập** (`SWAP_EXERCISE`), hoặc **Chuyển phiên bản lịch** (`SWITCH_PLAN` sang lịch tăng cơ V-Taper `plans-v2-v3.js` hoặc lịch tập tại nhà 30 phút).
- **AI Cục Bộ (`OfflineCoach`):** Tự động tiếp quản khi người dùng chưa nhập API Key hoặc mất mạng, vẫn xử lý được các lệnh đổi bài khi đau cổ tay, tạo lịch tập tại nhà khi trời mưa, chuyển sang lịch V-Taper hoặc khôi phục lịch gốc 60 ngày.

#### G. Ứng Dụng Android APK & Thông Báo Hệ Thống Native (`MainActivity.java`, `AndroidManifest.xml`)
- **Native WebView App (`com.thienquangfit.app`):** Giao diện tràn viền (ẩn ActionBar), hỗ trợ nút Back điều hướng trong WebView, giữ dữ liệu bền vững trong `localStorage`.
- **Cầu nối thông báo hệ thống (`window.AndroidBridge`):**
  - Tạo Notification Channel `tqfit_notifications` mức ưu tiên cao (`IMPORTANCE_HIGH`) kèm rung & chuông hệ thống.
  - Tự xin quyền `POST_NOTIFICATIONS` trên Android 13+ (API 33+).
  - Đẩy thông báo thật lên thanh trạng thái điện thoại khi bấm nút **Chuông**, khi hoàn thành bài Gym/Cardio hoặc khi hết giờ nghỉ.
- **Cài đè giữ nguyên dữ liệu:** Build cùng `applicationId` và tăng `versionCode`, giúp người dùng cập nhật APK mới trực tiếp mà không mất tiến độ tập luyện đã lưu.

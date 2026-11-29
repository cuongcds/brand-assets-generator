// ---- i18n.js ----
// UI texts: English is always the default; another language only applies when requested with ?lang=vi.
const MESSAGES = {
    en: {
        'title': 'Brand Assets Generator – Logo, Icon & Favicon Maker',
        'header.h1': 'Brand Assets Generator',
        'header.badge': 'Web Utility Tool',
        'footer.rights': 'All rights reserved.',
        'footer.guide': 'Guide',
        'footer.terms': 'Terms of Use',
        'footer.privacy': 'Privacy Policy',
        'close': 'Close',
        'reset': 'Reset',

        's1.title': 'Info & Source Image',
        's1.app_name': 'App Name',
        's1.short_name': 'Short Name',
        's1.choose': 'Choose source image',
        's1.change': 'Upload another image',
        's1.drop': 'Click to choose, drag and drop, or paste (Ctrl+V) an image here',
        's1.formats': 'Supports PNG, JPG, WEBP, SVG',

        's2.title': 'Crop & Adjust Image',
        's2.remove_white_hint': 'Applies to non-transparent images',
        's2.remove_white': 'Remove all white areas',
        's2.ratio': 'Ratio:',
        's2.free': 'Free',
        's2.padding': 'Padding:',
        's2.img_alt': 'Source image for cropping',
        's2.rotate_left': 'Rotate left',
        's2.rotate_right': 'Rotate right',
        's2.apply': 'Apply this crop',
        'a1.label': 'Mask preview',
        'a1.none': 'Square',
        'a1.ios': 'iOS rounded',
        'a1.circle': 'Circle',
        'a1.rounded': 'Rounded corners',
        'a2.title': 'Preview in context',
        'b1.nav': 'Progress',
        'b1.image': 'Image',
        'b1.crop': 'Crop',
        'b1.theme': 'Theme',
        'b1.download': 'Download',
        'b2.empty': 'Upload an image to start cropping',
        'b3.summary': '{n} files in the ZIP',
        'b4.clear': 'Clear saved data',
        's3.title': 'Theme Variable Picker',
        's3.copy': 'Copy CSS',
        'e1.variants': 'Transparent / White / White BG',
        'e1.gray': '4. Grayscale',
        'e1.gray_sub': 'Logo + Icon',
        'e1.favicons': '3. Favicon & Mobile Web Icons',
        'tab.logo': 'Logo',
        'tab.icon': 'App Icon',
        'tab.favicon': 'Favicon',
        'lang.aria': 'Language',
        'e2.skip': 'Skip to content',
        'e3.ratio': 'Crop ratio',
        'd3.title': 'Android adaptive icon',
        'd3.fg': 'Foreground',
        'd3.bg': 'Background',
        'd3.from_crop': 'App Icon crop',
        'd3.upload': 'Upload layer',
        'd3.use_crop': 'Use App Icon crop',
        'd3.bg_color': 'Color',
        'd3.bg_image': 'Image',
        'd3.upload_image': 'Upload image',
        'd3.mono': 'Include monochrome layer (themed icons, Android 13)',
        'd3.mono_need': 'The monochrome layer needs a foreground with transparency. This one is opaque, so the layer is skipped.',
        'd3.empty': 'Apply an App Icon crop or upload a foreground to preview',
        'd3.previews': 'Launcher previews',
        'd3.p_circle': 'Circle',
        'd3.p_squircle': 'Squircle',
        'd3.p_rounded': 'Rounded square',
        'd3.p_mono': 'Themed',
        'd1.stage': 'Logo color picker',
        'd1.pin': '{token} pin. Arrow keys move it, Shift for fine steps.',
        'd1.lock': 'Lock {token}',
        'd1.unlock': 'Unlock {token}',
        'd1.copy': 'Copy {hex}',
        'd1.pinned': 'pinned on logo',
        'd1.locked_fix': '{token} is locked. Unlock it to adjust.',
        'e2.tabs': 'Crop target',
        'e2.crop_keys': 'Arrow keys move the crop area, + and - zoom, R rotates',
        'e2.token_hex': '{token} (hex)',
        'e4.privacy': 'Images are processed in your browser and never uploaded.',
        'c1.title': 'Web setup',
        'c1.head': 'Paste into <head>',
        'c1.copy': 'Copy',
        'c1.copied': 'Copied to clipboard.',
        'c2.presets': 'Presets',
        'c2.min': 'Minimal',
        'c2.min_tip': 'Favicons, Apple Touch and manifest only',
        'c2.full': 'Full',
        'c2.full_tip': 'Every icon set',
        'b5.preview': 'Preview website',
        'b3.reason': 'Apply at least one crop to download',
        'b3.busy': 'Preparing… {p}%',
        'b3.done': 'Downloaded {name} · {n} files · {size}',
        'b3.fail': 'Could not create the ZIP file.',
        'b2.sample': 'Try a sample image',
        'a2.tab': 'Browser tab',
        'a2.header': 'Website header',
        'a2.ios': 'iOS home screen',
        'a2.android': 'Android launcher',
        'a2.splash': 'PWA splash',
        'a2.tech': 'Technical details',
        'a3.facts': 'Source: {w}×{h} px · {ratio} · {alpha}',
        'a3.facts_svg': 'Source: SVG (vector) · {alpha}',
        'a3.transparent': 'Transparent',
        'a3.opaque': 'Opaque',
        'a3.small': 'Low resolution ({w}×{h}). Use 1024 px for a sharp App Store icon.',
        'a3.not_square': 'Not square ({ratio}). Use the 1:1 crop to avoid empty padding.',
        'a4.label': 'App background:',
        'a4.tip': 'Fill for icons that must be opaque: App Store, iOS, Apple Touch, Android round, maskable',
        'ct.title': 'Contrast (WCAG)',
        'ct.warn': '{n} to fix',
        'ct.ok': 'Passing',
        'ct.dark': 'Dark preview',
        'ct.text_bg': 'Text on background',
        'ct.text_surface': 'Text on surface',
        'ct.muted_surface': 'Muted text on surface',
        'ct.muted_muted': 'Muted text on muted',
        'ct.on_primary': 'Text on Primary',
        'ct.on_secondary': 'Text on Secondary',
        'ct.on_accent': 'Text on Accent',
        'ct.aaa': 'AAA',
        'ct.aa': 'AA',
        'ct.aa_large': 'AA Large',
        'ct.fail': 'Fail',
        'ct.fix': 'Fix',
        'ct.fixed': 'Adjusted {token}: contrast is now {ratio}:1.',
        'ct.cannot': 'Could not reach AA for {token}.',

        's3.change_style': 'Change style',
        's3.swatches': 'Colors from logo (click to set as Primary):',
        's3.preview': 'Preview',
        's3.download': 'Download theme-variables.css',

        's4.title': 'Result Preview',
        's4.download': 'Download (.ZIP)',
        's4.logo': '1. Logo (Free crop)',
        's4.icon': '2. App Icon (1:1 ratio)',
        's4.extra': 'Additional icon sets',

        'token.primary': 'Primary',
        'token.secondary': 'Secondary',
        'token.accent': 'Accent',
        'token.bg': 'Background',
        'token.surface': 'Surface / Card',
        'token.text': 'Text',
        'token.muted': 'Muted',
        'token.muted-foreground': 'Muted Foreground',
        'token.border': 'Border',
        'token.input': 'Input border',

        'style.primary': 'Primary tint',
        'style.clean': 'Clean (neutral)',
        'style.warm': 'Warm paper',
        'style.cool': 'Cool blue',
        'style.accent': 'Accent tint',
        'style.secondary': 'Secondary tint',
        'style.pastel': 'Pastel',
        'style.contrast': 'High contrast',

        'src.manual': 'manual',
        'src.from_logo': 'from logo',
        'src.sec_lighter': 'derived from Primary (lighter)',
        'src.sec_shift': 'derived from Primary (+30°)',
        'src.acc_logo': 'from logo (hue ≥ 60° from Primary)',
        'src.acc_neutral': 'near-neutral logo → default blue',
        'src.acc_split': 'complement of Primary (+150°)',
        'src.pri_picked': 'picked from logo palette',
        'src.pri_logo': 'from logo (most vivid color)',
        'swatch.title': 'Set as Primary and re-pick Secondary / Accent: {hex}',
        'swatch.aria': 'Color {hex}',

        'err.invalid_image': 'Please choose a valid image file!',
        'err.read_image': 'Unable to read this image file!',
        'err.no_crop': 'Please crop at least one image area!',

        'toast.style': 'Style {n}/{total}: {name}',
        'toast.reset': 'Color set reset.',
        'toast.need_crop': 'Crop and apply at least one image area first.',
        'toast.no_colorthief': 'Could not load the ColorThief library.',
        'toast.suggested': 'Suggested a color set from the logo.',
        'toast.extract_failed': 'Could not extract colors from this image.',
        'toast.copied': 'CSS variables copied.',
        'toast.copy_failed': 'Could not copy to clipboard.',
        'toast.downloaded': 'theme-variables.css downloaded.',

        'pv.aria': 'Theme preview',
        'pv.title': 'Live Web Preview',
        'pv.nav.home': 'Home',
        'pv.nav.features': 'Features',
        'pv.nav.reviews': 'Reviews',
        'pv.nav.contact': 'Contact',
        'pv.login': 'Log in',
        'pv.hero.title': "Build a System Design That's SEO & UI/UX Ready",
        'pv.hero.desc': 'Automatically extract color palettes, fonts and a visual system architecture definition.',
        'pv.hero.cta1': 'Get started',
        'pv.hero.cta2': 'Learn more',
        'pv.feat1': 'UI components that follow the selected theme palette.',
        'pv.feat2': 'Export standardized CSS custom properties ready to paste into your project.',
        'pv.stat.users': 'Users',
        'pv.stat.rating': 'Rating',
        'pv.quote': '“The color set synced with our logo makes our product look far more professional.”',
        'pv.author': 'Alex Morgan · Founder,',
        'pv.cta.title': 'Ready to get started?',
        'pv.cta.desc': 'Try it free for 14 days, no credit card required.',
        'pv.cta.btn': 'Sign up now',
        'pv.contact.title': 'Contact us',
        'pv.contact.desc': "Fill in the form below and we'll reply within 24 hours.",
        'pv.f.name': 'Full name',
        'pv.f.name_ph': 'Jane Doe',
        'pv.f.email_ph': 'you@example.com',
        'pv.f.subject': 'Subject',
        'pv.opt1': 'Product consultation',
        'pv.opt2': 'Technical support',
        'pv.opt3': 'Partnership',
        'pv.f.message': 'Message',
        'pv.f.message_ph': 'How can we help you?',
        'pv.f.consent': 'I agree to receive update emails',
        'pv.f.send': 'Send message',
        'pv.foot.desc': 'A solution that helps you build a consistent brand across every platform, from logo to interface.',
        'pv.foot.products': 'Products',
        'pv.foot.pricing': 'Pricing',
        'pv.foot.integrations': 'Integrations',
        'pv.foot.company': 'Company',
        'pv.foot.about': 'About',
        'pv.badge': 'System Design 2026',
        'pv.feat1.title': 'UI Components',
        'pv.feat2.title': 'Clean CSS Outputs',
        'pv.stat.uptime': 'Uptime',
        'pv.f.email': 'Email',
        'pv.foot.blog': 'Blog',
        'pv.foot.terms': 'Terms',
        'pv.foot.privacy': 'Privacy'
    },
    vi: {
        'title': 'Brand Assets Generator – Tạo Logo, Icon & Favicon',
        'header.h1': 'Brand Assets Generator',
        'header.badge': 'Công cụ web',
        'footer.rights': 'Bảo lưu mọi quyền.',
        'footer.guide': 'Hướng dẫn',
        'footer.terms': 'Điều khoản sử dụng',
        'footer.privacy': 'Chính sách quyền riêng tư',
        'close': 'Đóng',
        'reset': 'Đặt lại',

        's1.title': 'Thông Tin & Ảnh Gốc',
        's1.app_name': 'Tên ứng dụng',
        's1.short_name': 'Tên viết tắt',
        's1.choose': 'Chọn ảnh gốc',
        's1.change': 'Tải ảnh khác',
        's1.drop': 'Bấm để chọn ảnh, kéo thả hoặc dán (Ctrl+V) ảnh vào đây',
        's1.formats': 'Hỗ trợ PNG, JPG, WEBP, SVG',

        's2.title': 'Cắt & Tùy Chỉnh Ảnh',
        's2.remove_white_hint': 'Áp dụng cho ảnh không trong suốt',
        's2.remove_white': 'Xóa mọi vùng trắng',
        's2.ratio': 'Tỷ lệ:',
        's2.free': 'Tự Do',
        's2.padding': 'Khoảng cách:',
        's2.img_alt': 'Ảnh gốc để cắt',
        's2.rotate_left': 'Xoay trái',
        's2.rotate_right': 'Xoay phải',
        's2.apply': 'Áp dụng vùng cắt này',
        'a1.label': 'Xem thử mask',
        'a1.none': 'Vuông',
        'a1.ios': 'Bo iOS',
        'a1.circle': 'Bo tròn',
        'a1.rounded': 'Bo góc',
        'a2.title': 'Xem trước trong ngữ cảnh thật',
        'b1.nav': 'Tiến độ',
        'b1.image': 'Ảnh',
        'b1.crop': 'Cắt',
        'b1.theme': 'Theme',
        'b1.download': 'Tải về',
        'b2.empty': 'Tải ảnh lên để bắt đầu cắt',
        'b3.summary': '{n} tệp trong file ZIP',
        'b4.clear': 'Xóa dữ liệu đã lưu',
        's3.title': 'Bộ chọn biến theme',
        's3.copy': 'Sao chép CSS',
        'e1.variants': 'Trong suốt / Trắng / Nền trắng',
        'e1.gray': '4. Thang xám',
        'e1.gray_sub': 'Logo + Icon',
        'e1.favicons': '3. Favicon & icon web trên điện thoại',
        'tab.logo': 'Logo',
        'tab.icon': 'App Icon',
        'tab.favicon': 'Favicon',
        'lang.aria': 'Ngôn ngữ',
        'e2.skip': 'Bỏ qua tới nội dung',
        'e3.ratio': 'Tỷ lệ cắt',
        'd3.title': 'Icon thích ứng Android',
        'd3.fg': 'Lớp trước',
        'd3.bg': 'Lớp nền',
        'd3.from_crop': 'Vùng cắt App Icon',
        'd3.upload': 'Tải lớp trước',
        'd3.use_crop': 'Dùng vùng cắt App Icon',
        'd3.bg_color': 'Màu',
        'd3.bg_image': 'Ảnh',
        'd3.upload_image': 'Tải ảnh nền',
        'd3.mono': 'Thêm lớp đơn sắc (icon theo giao diện, Android 13)',
        'd3.mono_need': 'Lớp đơn sắc cần lớp trước có vùng trong suốt. Lớp này không trong suốt nên sẽ bị bỏ qua.',
        'd3.empty': 'Áp dụng vùng cắt App Icon hoặc tải lớp trước để xem trước',
        'd3.previews': 'Xem thử trên launcher',
        'd3.p_circle': 'Tròn',
        'd3.p_squircle': 'Bo mềm',
        'd3.p_rounded': 'Vuông bo góc',
        'd3.p_mono': 'Theo giao diện',
        'd1.stage': 'Chọn màu trên logo',
        'd1.pin': 'Ghim {token}. Phím mũi tên để di chuyển, giữ Shift để chỉnh từng điểm.',
        'd1.lock': 'Khóa {token}',
        'd1.unlock': 'Mở khóa {token}',
        'd1.copy': 'Sao chép {hex}',
        'd1.pinned': 'ghim trên logo',
        'd1.locked_fix': '{token} đang bị khóa. Hãy mở khóa để chỉnh.',
        'e2.tabs': 'Đối tượng cần cắt',
        'e2.crop_keys': 'Phím mũi tên di chuyển vùng cắt, + và - phóng to thu nhỏ, R xoay',
        'e2.token_hex': '{token} (hex)',
        'e4.privacy': 'Ảnh được xử lý ngay trong trình duyệt, không tải lên máy chủ.',
        'c1.title': 'Thiết lập web',
        'c1.head': 'Dán vào <head>',
        'c1.copy': 'Sao chép',
        'c1.copied': 'Đã sao chép.',
        'c2.presets': 'Mẫu có sẵn',
        'c2.min': 'Tối thiểu',
        'c2.min_tip': 'Chỉ favicon, Apple Touch và manifest',
        'c2.full': 'Đầy đủ',
        'c2.full_tip': 'Tất cả bộ icon',
        'b5.preview': 'Xem thử website',
        'b3.reason': 'Áp dụng ít nhất một vùng cắt để tải về',
        'b3.busy': 'Đang chuẩn bị… {p}%',
        'b3.done': 'Đã tải {name} · {n} tệp · {size}',
        'b3.fail': 'Không thể tạo file ZIP.',
        'b2.sample': 'Dùng ảnh mẫu',
        'a2.tab': 'Tab trình duyệt',
        'a2.header': 'Header website',
        'a2.ios': 'Màn hình chính iOS',
        'a2.android': 'Launcher Android',
        'a2.splash': 'Màn hình chờ PWA',
        'a2.tech': 'Chi tiết kỹ thuật',
        'a3.facts': 'Ảnh gốc: {w}×{h} px · {ratio} · {alpha}',
        'a3.facts_svg': 'Ảnh gốc: SVG (vector) · {alpha}',
        'a3.transparent': 'Trong suốt',
        'a3.opaque': 'Không trong suốt',
        'a3.small': 'Độ phân giải thấp ({w}×{h}). Nên dùng 1024 px để icon App Store sắc nét.',
        'a3.not_square': 'Ảnh không vuông ({ratio}). Dùng tỷ lệ cắt 1:1 để tránh viền trống.',
        'a4.label': 'Nền ứng dụng:',
        'a4.tip': 'Màu nền cho icon bắt buộc không trong suốt: App Store, iOS, Apple Touch, Android tròn, maskable',
        'ct.title': 'Độ tương phản (WCAG)',
        'ct.warn': '{n} cần chỉnh',
        'ct.ok': 'Đạt',
        'ct.dark': 'Xem thử nền tối',
        'ct.text_bg': 'Chữ trên nền trang',
        'ct.text_surface': 'Chữ trên thẻ',
        'ct.muted_surface': 'Chữ phụ trên thẻ',
        'ct.muted_muted': 'Chữ phụ trên nền muted',
        'ct.on_primary': 'Chữ trên Primary',
        'ct.on_secondary': 'Chữ trên Secondary',
        'ct.on_accent': 'Chữ trên Accent',
        'ct.aaa': 'AAA',
        'ct.aa': 'AA',
        'ct.aa_large': 'AA Lớn',
        'ct.fail': 'Không đạt',
        'ct.fix': 'Sửa',
        'ct.fixed': 'Đã chỉnh {token}: độ tương phản hiện là {ratio}:1.',
        'ct.cannot': 'Không thể đạt mức AA cho {token}.',

        's3.change_style': 'Đổi phong cách',
        's3.swatches': 'Màu trích từ logo (bấm để đặt làm Primary):',
        's3.preview': 'Xem trước',
        's3.download': 'Tải theme-variables.css',

        's4.title': 'Xem Trước Kết Quả',
        's4.download': 'Tải Về (.ZIP)',
        's4.logo': '1. Logo (Cắt tự do)',
        's4.icon': '2. App Icon (Tỷ lệ 1:1)',
        's4.extra': 'Bộ icon bổ sung',

        'token.primary': 'Primary (Chính)',
        'token.secondary': 'Secondary (Phụ)',
        'token.accent': 'Accent (Nhấn)',
        'token.bg': 'Background (Nền)',
        'token.surface': 'Surface (Thẻ)',
        'token.text': 'Text (Chữ)',
        'token.muted': 'Muted (Nền nhạt)',
        'token.muted-foreground': 'Muted Foreground (Chữ nhạt)',
        'token.border': 'Border (Viền)',
        'token.input': 'Input (Viền input)',

        'style.primary': 'Phủ Primary',
        'style.clean': 'Sạch (trung tính)',
        'style.warm': 'Giấy ấm',
        'style.cool': 'Xanh lạnh',
        'style.accent': 'Phủ Accent',
        'style.secondary': 'Phủ Secondary',
        'style.pastel': 'Pastel',
        'style.contrast': 'Tương phản cao',

        'src.manual': 'thủ công',
        'src.from_logo': 'từ logo',
        'src.sec_lighter': 'phối từ Primary (sáng hơn)',
        'src.sec_shift': 'phối từ Primary (+30°)',
        'src.acc_logo': 'từ logo (lệch tông ≥ 60° so với Primary)',
        'src.acc_neutral': 'logo gần như trung tính → xanh dương mặc định',
        'src.acc_split': 'phối bổ trợ Primary (+150°)',
        'src.pri_picked': 'chọn từ bảng màu logo',
        'src.pri_logo': 'từ logo (màu nổi nhất)',
        'swatch.title': 'Đặt làm Primary và chọn lại Secondary / Accent: {hex}',
        'swatch.aria': 'Màu {hex}',

        'err.invalid_image': 'Vui lòng chọn một file hình ảnh hợp lệ!',
        'err.read_image': 'Không thể đọc file hình ảnh này!',
        'err.no_crop': 'Vui lòng thực hiện cắt ít nhất một vùng ảnh!',

        'toast.style': 'Phong cách {n}/{total}: {name}',
        'toast.reset': 'Đã đặt lại bộ màu ban đầu.',
        'toast.need_crop': 'Hãy cắt và áp dụng ít nhất một vùng ảnh trước.',
        'toast.no_colorthief': 'Không tải được thư viện ColorThief.',
        'toast.suggested': 'Đã gợi ý bộ màu từ logo.',
        'toast.extract_failed': 'Không trích xuất được màu từ ảnh này.',
        'toast.copied': 'Đã sao chép CSS Variables.',
        'toast.copy_failed': 'Không thể sao chép vào clipboard.',
        'toast.downloaded': 'Đã tải theme-variables.css.',

        'pv.aria': 'Xem trước theme',
        'pv.title': 'Xem trước trực tiếp',
        'pv.nav.home': 'Trang chủ',
        'pv.nav.features': 'Tính năng',
        'pv.nav.reviews': 'Đánh giá',
        'pv.nav.contact': 'Liên hệ',
        'pv.login': 'Đăng nhập',
        'pv.hero.title': 'Xây Dựng System Design Chuẩn SEO & UI/UX',
        'pv.hero.desc': 'Tự động trích xuất bảng màu, phông chữ và định nghĩa cấu trúc kiến trúc hệ thống trực quan.',
        'pv.hero.cta1': 'Bắt đầu ngay',
        'pv.hero.cta2': 'Khám phá thêm',
        'pv.feat1': 'Thành phần giao diện tuân thủ bảng màu theme đã chọn.',
        'pv.feat2': 'Xuất mã CSS Custom Properties chuẩn hóa để dán thẳng vào dự án.',
        'pv.stat.users': 'Người dùng',
        'pv.stat.rating': 'Đánh giá',
        'pv.quote': '“Bộ màu đồng bộ với logo giúp sản phẩm của chúng tôi trông chuyên nghiệp hơn hẳn.”',
        'pv.author': 'Nguyễn Anh · Founder,',
        'pv.cta.title': 'Sẵn sàng bắt đầu?',
        'pv.cta.desc': 'Dùng thử miễn phí 14 ngày, không cần thẻ tín dụng.',
        'pv.cta.btn': 'Đăng ký ngay',
        'pv.contact.title': 'Liên hệ với chúng tôi',
        'pv.contact.desc': 'Điền thông tin bên dưới, chúng tôi sẽ phản hồi trong 24 giờ.',
        'pv.f.name': 'Họ và tên',
        'pv.f.name_ph': 'Nguyễn Văn A',
        'pv.f.email_ph': 'ban@example.com',
        'pv.f.subject': 'Chủ đề',
        'pv.opt1': 'Tư vấn sản phẩm',
        'pv.opt2': 'Hỗ trợ kỹ thuật',
        'pv.opt3': 'Hợp tác',
        'pv.f.message': 'Nội dung',
        'pv.f.message_ph': 'Bạn cần chúng tôi hỗ trợ điều gì?',
        'pv.f.consent': 'Tôi đồng ý nhận email cập nhật',
        'pv.f.send': 'Gửi liên hệ',
        'pv.foot.desc': 'Giải pháp giúp bạn xây dựng thương hiệu nhất quán trên mọi nền tảng, từ logo tới giao diện.',
        'pv.foot.products': 'Sản phẩm',
        'pv.foot.pricing': 'Bảng giá',
        'pv.foot.integrations': 'Tích hợp',
        'pv.foot.company': 'Công ty',
        'pv.foot.about': 'Giới thiệu',
        'pv.badge': 'System Design 2026',
        'pv.feat1.title': 'Thành phần giao diện',
        'pv.feat2.title': 'CSS sạch, sẵn dùng',
        'pv.stat.uptime': 'Thời gian hoạt động',
        'pv.f.email': 'Email',
        'pv.foot.blog': 'Bài viết',
        'pv.foot.terms': 'Điều khoản',
        'pv.foot.privacy': 'Bảo mật'
    }
};

// Language switcher. Initial language: ?lang= > saved choice > browser language (English fallback).
ToolUI.i18n.init(MESSAGES);
(function () {
    const KEY = 'ba_lang';
    const btn = document.getElementById('agLangBtn');
    const menu = document.getElementById('agLangMenu');
    const flag = document.getElementById('agLangFlag');
    const guide = document.getElementById('guideLink');
    const FLAGS = { en: '/assets/flags/flag-us.svg', vi: '/assets/flags/flag-vn.svg' };
    const valid = (l) => (l === 'en' || l === 'vi' ? l : '');

    function setLang(lang, persist) {
        ToolUI.i18n.lang = lang;
        ToolUI.i18n.apply();
        document.dispatchEvent(new CustomEvent('ag:lang'));
        if (flag) flag.src = FLAGS[lang];
        if (menu) menu.querySelectorAll('button[data-lang]').forEach((b) => b.setAttribute('aria-checked', b.dataset.lang === lang));
        if (guide) guide.href = '/guide/' + (lang === 'vi' ? '?lang=vi' : '');
        const url = new URL(location.href);
        if (url.searchParams.has('lang')) { url.searchParams.set('lang', lang); history.replaceState(null, '', url); }
        if (persist) { try { localStorage.setItem(KEY, lang); } catch (e) { /* storage unavailable */ } }
    }
    function toggle(open) { if (menu) { menu.hidden = !open; btn.setAttribute('aria-expanded', open); } }

    let saved = '';
    try { saved = valid(localStorage.getItem(KEY)); } catch (e) { /* storage unavailable */ }
    setLang(valid(new URLSearchParams(location.search).get('lang')) || saved || (/^vi/i.test(navigator.language || '') ? 'vi' : 'en'), false);

    if (!btn || !menu) return;
    btn.addEventListener('click', (e) => { e.stopPropagation(); toggle(menu.hidden); });
    menu.querySelectorAll('button[data-lang]').forEach((b) => b.addEventListener('click', () => { setLang(b.dataset.lang, true); toggle(false); btn.focus(); }));
    document.addEventListener('click', (e) => { if (!menu.contains(e.target)) toggle(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { toggle(false); btn.focus(); } });
})();

// ---- main.js ----
// Analytics for things that are not plain clicks (clicks use data-track in the markup). Labels never carry user content.
function track(label) {
    try { if (window.OpenAnalytics && OpenAnalytics.track) OpenAnalytics.track('click', { label: 'app_asset_' + label }); } catch (e) { /* analytics unavailable */ }
}

// Global Variables
let cropper = null;
let cropperImageURL = null; // source currently loaded in the cropper
let currentMode = 'logo'; // 'logo', 'icon', 'favicon'

let sourceImage = null;
// Where each tab's crop sits in the source image (natural pixels) and which tabs were applied; both are saved
let cropNatural = { logo: null, icon: null, favicon: null };
let appliedModes = { logo: false, icon: false, favicon: false };
let sourceHasAlpha = false; // set while the uploaded image is processed
// White-area removal per crop mode: 'all' (every white area) | 'outer' (only white touching the border)
const bgRemoval = { logo: 'all', icon: 'all', favicon: 'all' };
let processedUrls = {}; // source image after removal, cached per removal mode

// Store cropped canvas elements or Data URLs
let croppedData = {
    logoCanvas: null,
    iconCanvas: null,
    faviconCanvas: null
};

// Raw (pre-squareify) cropped canvas per mode, kept so padding changes can be re-applied live
// without compounding on top of an already-squared/padded canvas
let rawCroppedCanvas = {
    icon: null,
    favicon: null
};

// Store per-mode Cropper state (crop box position/size, zoom, rotation) so switching tabs keeps each mode's own view
let cropState = {
    logo: null,
    icon: null,
    favicon: null
};

// Per-mode square options (only meaningful for icon/favicon): 'free' or 'square' crop aspect, plus padding % around content
let squareOptions = {
    icon: { aspect: 'square', padding: 0 },
    favicon: { aspect: 'square', padding: 0 }
};

// DOM Elements
const imageInput = document.getElementById('imageInput');
const cropperImage = document.getElementById('cropperImage');
const cropCard = document.getElementById('cropCard');
const dropZone = document.getElementById('dropZone');
const changeImageBtn = document.getElementById('changeImageBtn');
const squareOptionsPanel = document.getElementById('squareOptions');
const aspectFreeBtn = document.getElementById('aspectFreeBtn');
const aspectSquareBtn = document.getElementById('aspectSquareBtn');
const paddingSlider = document.getElementById('paddingSlider');
const paddingValueLabel = document.getElementById('paddingValueLabel');
const removeAllWhiteInput = document.getElementById('removeAllWhite');
const maskOptionsPanel = document.getElementById('maskOptions');
const iconBgInput = document.getElementById('iconBg');

// Inputs
const appNameInput = document.getElementById('appName');
const appShortNameInput = document.getElementById('appShortName');

// Keep the mockups and the web setup in step with the names
appNameInput.addEventListener('input', () => {
    syncContextNames();
    renderWebSetup();
});
appShortNameInput.addEventListener('input', () => {
    syncContextNames();
    renderWebSetup();
});

// App names shown in the in-context mockups
function syncContextNames() {
    document.querySelectorAll('.ctx-name').forEach(el => { el.textContent = appNameInput.value.trim() || 'App'; });
    document.querySelectorAll('.ctx-short').forEach(el => { el.textContent = appShortNameInput.value.trim() || 'App'; });
}
syncContextNames();

// Drag & Drop Handlers
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('ag-border-primary', 'ag-bg-primary-faint');
});
dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('ag-border-primary', 'ag-bg-primary-faint');
});
dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('ag-border-primary', 'ag-bg-primary-faint');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0]);
    }
});

// Paste an image from the clipboard (Ctrl+V)
document.addEventListener('paste', (e) => {
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (const item of items) {
        if (item.kind === 'file' && item.type.startsWith('image/')) {
            const file = item.getAsFile();
            if (file) {
                e.preventDefault();
                handleFileSelect(file);
                return;
            }
        }
    }
});

imageInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
        handleFileSelect(e.target.files[0]);
    }
});

// Facts and advice about the uploaded image. Returns { svg, w, h, ratio, transparent, notes: [{ level, key }] }
const SOURCE_MIN_PX = 512;
function analyzeSource({ width, height, svg, transparent }) {
    const notes = [];
    const square = Math.abs(width / height - 1) <= 0.02;
    const ratio = square ? '1:1' : (width / height).toFixed(2) + ':1';
    if (!svg) {
        const min = Math.min(width, height);
        if (min < SOURCE_MIN_PX) notes.push({ level: 'warn', key: 'a3.small' });
        if (!square) notes.push({ level: 'warn', key: 'a3.not_square' });
    } else if (!square) {
        notes.push({ level: 'warn', key: 'a3.not_square' });
    }
    return { svg, w: width, h: height, ratio, transparent, notes };
}

// Render the analysis under the drop zone
let sourceInfo = null;
function renderSourceCheck(info) {
    sourceInfo = info;
    const fill = (text) => text.replace('{w}', info.w).replace('{h}', info.h).replace('{ratio}', info.ratio)
        .replace('{alpha}', ToolUI.t(info.transparent ? 'a3.transparent' : 'a3.opaque'));
    document.getElementById('sourceFacts').textContent = fill(ToolUI.t(info.svg ? 'a3.facts_svg' : 'a3.facts'));
    const list = document.getElementById('sourceNotes');
    list.innerHTML = '';
    info.notes.forEach((n) => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2 text-xs text-amber-700';
        const icon = document.createElement('i');
        icon.className = 'mt-0.5 fa-solid fa-triangle-exclamation';
        icon.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        text.textContent = fill(ToolUI.t(n.key));
        li.append(icon, text);
        list.appendChild(li);
    });
    document.getElementById('sourceCheck').classList.remove('hidden');
    info.notes.forEach(n => track(({ 'a3.small': 'source_low_resolution', 'a3.not_square': 'source_not_square' }[n.key] || 'source_note') + '_shown'));
}

// Texts are language dependent: redraw when the language changes
document.addEventListener('ag:lang', () => { if (sourceInfo) renderSourceCheck(sourceInfo); });

// Built-in sample so the flow can be tried without a file
document.getElementById('sampleBtn').addEventListener('click', async () => {
    try {
        const blob = await (await fetch('assets/icons/icon-512.png')).blob();
        handleFileSelect(new File([blob], 'sample.png', { type: 'image/png' }));
    } catch (e) {
        ToolUI.alert(ToolUI.t('err.read_image'), { type: 'error' });
    }
});

// opts: { restoring, onLoaded } when the saved image is brought back
function handleFileSelect(file, opts = {}) {
    if (!file.type.startsWith('image/')) {
        ToolUI.alert(ToolUI.t('err.invalid_image'), { type: 'error' });
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            sourceImage = img;
            updateStepper();
            loadSourceIntoCropper();
            const isSvg = file.type === 'image/svg+xml';
            renderSourceCheck(analyzeSource({
                width: img.naturalWidth || 1024,
                height: img.naturalHeight || 1024,
                svg: isSvg,
                transparent: sourceHasAlpha
            }));
            cropCard.classList.remove('hidden');
            document.getElementById('cropEmpty').classList.add('hidden');
            document.getElementById('sampleRow').classList.add('hidden');
            dropZone.style.display = 'none';
            changeImageBtn.classList.remove('hidden');
            changeImageBtn.classList.add('inline-flex');
            if (!opts.restoring && typeof persistSource === 'function') persistSource(file, opts);
            if (opts.onLoaded) opts.onLoaded();
        };
        img.onerror = () => ToolUI.alert(ToolUI.t('err.read_image'), { type: 'error' });
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// New source image: drop cached results and old crop positions, then reload the current tab
function loadSourceIntoCropper() {
    if (!sourceImage) return;
    processedUrls = {};
    cropState = { logo: null, icon: null, favicon: null };
    cropNatural = { logo: null, icon: null, favicon: null };
    appliedModes = { logo: false, icon: false, favicon: false };
    switchCropMode(currentMode, true);
}

// The source image as the given tab sees it: opaque images get their white areas removed per that tab's setting
function processedUrlFor(mode) {
    const removal = bgRemoval[mode];
    if (!processedUrls[removal]) processedUrls[removal] = prepareSourceImage(sourceImage, removal);
    return processedUrls[removal];
}

// The checkbox only affects the tab that is open; its crop box, zoom and rotation are kept
function setBgRemovalMode(removal) {
    bgRemoval[currentMode] = removal;
    if (sourceImage) switchCropMode(currentMode);
}

// Draw the uploaded image to a canvas; strip its white background when it has no transparency
function prepareSourceImage(img, removal) {
    const w = img.naturalWidth || 1024;
    const h = img.naturalHeight || 1024;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);

    const imageData = ctx.getImageData(0, 0, w, h);
    sourceHasAlpha = hasTransparency(imageData);
    if (!sourceHasAlpha) {
        removeWhiteBackground(imageData, removal);
        ctx.putImageData(imageData, 0, 0);
    }
    return canvas.toDataURL('image/png');
}

function hasTransparency(imageData) {
    const d = imageData.data;
    for (let i = 3; i < d.length; i += 4) {
        if (d[i] < 250) return true;
    }
    return false;
}

// mode 'all': remove every near-white pixel, including white areas enclosed by the artwork (e.g. inside letters).
// mode 'outer': only remove white connected to the image border, keeping interior whites.
// Then feather the edge so anti-aliased pixels don't leave a white halo
function removeWhiteBackground(imageData, mode) {
    const { width: w, height: h, data: d } = imageData;
    const HARD = 240; // min channel value treated as pure background
    const SOFT = 200; // min channel value where feathering starts

    const removed = new Uint8Array(w * h);
    const isBg = (p) => Math.min(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]) >= HARD;
    if (mode === 'outer') {
        const stack = [];
        const push = (p) => {
            if (!removed[p] && isBg(p)) {
                removed[p] = 1;
                stack.push(p);
            }
        };
        for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
        for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
        while (stack.length) {
            const p = stack.pop();
            const x = p % w;
            if (x > 0) push(p - 1);
            if (x < w - 1) push(p + 1);
            if (p >= w) push(p - w);
            if (p < w * (h - 1)) push(p + w);
        }
    } else {
        for (let p = 0; p < w * h; p++) {
            if (isBg(p)) removed[p] = 1;
        }
    }

    const edge = [];
    for (let p = 0; p < w * h; p++) {
        if (removed[p]) {
            d[p * 4 + 3] = 0;
            continue;
        }
        const x = p % w;
        const nearRemoved = (x > 0 && removed[p - 1]) || (x < w - 1 && removed[p + 1]) ||
            (p >= w && removed[p - w]) || (p < w * (h - 1) && removed[p + w]);
        if (nearRemoved) edge.push(p);
    }

    for (const p of edge) {
        const i = p * 4;
        const m = Math.min(d[i], d[i + 1], d[i + 2]);
        if (m <= SOFT) continue;
        const a = Math.max(0.05, (255 - m) / (255 - SOFT));
        // Un-blend the white matte from the colour
        for (let c = 0; c < 3; c++) {
            d[i + c] = Math.max(0, Math.min(255, Math.round((d[i + c] - 255 * (1 - a)) / a)));
        }
        d[i + 3] = Math.round(a * 255);
    }
}

// Capture current Cropper position/zoom/rotation so it can be restored later
function captureCropState() {
    if (!cropper) return null;
    return {
        canvasData: cropper.getCanvasData(),
        cropBoxData: cropper.getCropBoxData(),
        imageData: cropper.getImageData()
    };
}

// Reapply a previously captured (or borrowed) Cropper state
function applyCropState(state) {
    if (!cropper || !state) return;
    cropper.rotateTo(state.imageData.rotate || 0);
    cropper.zoomTo(state.imageData.scale || 1);
    cropper.setCanvasData(state.canvasData);
    cropper.setCropBoxData(state.cropBoxData);
}

// Crop tabs: click, arrow keys, Home/End (roving tabindex, selection follows focus)
const cropTabs = document.getElementById('cropTabs');
cropTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (tab) switchCropMode(tab.dataset.mode);
});
cropTabs.addEventListener('keydown', (e) => {
    const tabs = Array.from(cropTabs.querySelectorAll('[role="tab"]'));
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    tabs[next].focus();
    switchCropMode(tabs[next].dataset.mode);
});

// Crop area keyboard control: arrows move the box (Shift = fine), +/- zoom, R rotates (Shift+R the other way)
document.getElementById('cropPanel').addEventListener('keydown', (e) => {
    if (!cropper || e.ctrlKey || e.metaKey || e.altKey) return;
    const step = e.shiftKey ? 1 : 10;
    const move = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (move) {
        e.preventDefault();
        const b = cropper.getCropBoxData();
        cropper.setCropBoxData({ left: b.left + move[0], top: b.top + move[1] });
    } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        cropper.zoom(0.1);
    } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        cropper.zoom(-0.1);
    } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        cropper.rotate(e.shiftKey ? -90 : 90);
    }
});

// The crop as a rectangle in source-image pixels (null while the cropper is not ready)
function naturalCropData() {
    try { return cropper && cropper.ready ? cropper.getData(true) : null; } catch (e) { return null; }
}

// Resolves once the current cropper has loaded its image
function whenCropperReady(timeout = 8000) {
    return new Promise((resolve) => {
        const t0 = Date.now();
        (function poll() {
            if (cropper && cropper.ready) return resolve(true);
            if (Date.now() - t0 > timeout) return resolve(false);
            setTimeout(poll, 40);
        })();
    });
}

// Switch Cropper Mode
function switchCropMode(mode, discardCurrent = false) {
    // Persist the outgoing mode's crop position/zoom/rotation before switching away
    if (cropper && currentMode && !discardCurrent) {
        cropState[currentMode] = captureCropState();
        cropNatural[currentMode] = naturalCropData();
    }
    if (discardCurrent) cropState[mode] = null;

    currentMode = mode;

    // Update UI Tab Styles
    const tabs = {
        logo: document.getElementById('tabLogo'),
        icon: document.getElementById('tabIcon'),
        favicon: document.getElementById('tabFavicon')
    };

    Object.keys(tabs).forEach(key => {
        tabs[key].setAttribute('aria-selected', key === mode);
        tabs[key].tabIndex = key === mode ? 0 : -1;
        if (key === mode) {
            tabs[key].className = "px-3 py-1.5 text-xs font-semibold rounded-md transition ag-bg-primary shadow-sm";
        } else {
            tabs[key].className = "px-3 py-1.5 text-xs font-semibold rounded-md transition text-slate-600 hover:text-slate-900";
        }
    });

    document.getElementById('cropPanel').setAttribute('aria-labelledby', tabs[mode].id);

    // Destroy previous Cropper instance
    if (cropper) {
        cropper.destroy();
    }

    // Each tab crops its own version of the source (white-area removal differs per tab)
    removeAllWhiteInput.checked = bgRemoval[mode] === 'all';
    if (sourceImage) {
        const url = processedUrlFor(mode);
        if (url !== cropperImageURL) {
            cropperImageURL = url;
            cropperImage.src = url;
        }
    }

    // Show square-only options (aspect toggle + padding) for Icon/Favicon, and sync their controls
    const isSquareMode = mode === 'icon' || mode === 'favicon';

    // Favicon starts from Icon's own crop state AND square options (aspect + padding)
    // if Icon was already cropped and Favicon has no crop state of its own yet
    let restoreState = cropState[mode];
    if (mode === 'favicon' && !restoreState && cropState.icon) {
        restoreState = cropState.icon;
        squareOptions.favicon = { ...squareOptions.icon };
    }

    if (isSquareMode) {
        syncSquareOptionsUI(mode);
    }
    squareOptionsPanel.classList.toggle('hidden', !isSquareMode);
    squareOptionsPanel.classList.toggle('flex', isSquareMode);
    maskOptionsPanel.classList.toggle('hidden', mode !== 'icon');
    maskOptionsPanel.classList.toggle('flex', mode === 'icon');

    // Set Aspect Ratio based on mode
    let aspectRatio = NaN; // Free ratio for Logo
    if (isSquareMode) {
        aspectRatio = squareOptions[mode].aspect === 'square' ? 1 : NaN;
    }

    // Init Cropper
    cropper = new Cropper(cropperImage, {
        aspectRatio: aspectRatio,
        viewMode: 1,
        autoCropArea: 0.9,
        responsive: true,
        background: false,
        zoomOnWheel: false,
        crop: updateMaskOverlay,
        ready() {
            cropperImage.cropper.cropper.addEventListener('wheel', onCropperWheel, { passive: false });
            if (restoreState) {
                applyCropState(restoreState);
            }
        }
    });
}

// Fill for every output that must be opaque: App Store, iOS set, Apple Touch, Android round / Play Store, maskable
const DEFAULT_ICON_BG = '#ffffff';
let iconBg = DEFAULT_ICON_BG;
let iconBgFrame = 0;

function setIconBg(hex) {
    iconBg = hex;
    if (typeof syncAdaptiveBg === 'function') syncAdaptiveBg();
    markDirty();
    iconBgInput.value = hex;
    document.getElementById('iconBgHex').textContent = hex.toUpperCase();
    cancelAnimationFrame(iconBgFrame);
    iconBgFrame = requestAnimationFrame(() => {
        if (croppedData.iconCanvas) updateIconPreviews(croppedData.iconCanvas);
        updateContextPreviews();
    });
}
iconBgInput.addEventListener('input', () => setIconBg(iconBgInput.value));
document.getElementById('iconBgReset').addEventListener('click', () => setIconBg(DEFAULT_ICON_BG));

// Platform mask preview: border-radius of each mask, relative to the icon canvas
const MASK_RADIUS = { none: null, ios: '22.37%', circle: '50%', rounded: '30%' };
let maskShape = 'none';

function setMaskShape(shape) {
    if (!(shape in MASK_RADIUS)) return;
    maskShape = shape;
    maskOptionsPanel.querySelectorAll('button[data-mask]').forEach((btn) => {
        const on = btn.dataset.mask === shape;
        btn.setAttribute('aria-pressed', on);
        btn.className = 'px-2.5 py-1 text-xs font-semibold rounded transition ' +
            (on ? 'ag-bg-primary shadow-sm' : 'text-slate-600 hover:text-slate-900');
    });
    updateMaskOverlay();
}
maskOptionsPanel.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-mask]');
    if (btn) setMaskShape(btn.dataset.mask);
});

// Draw the mask over the final icon canvas: the crop box plus padding, squared on its longest side
function updateMaskOverlay() {
    if (!cropper || !cropper.cropper) return;
    let layer = cropper.cropper.querySelector('.ag-mask-layer');
    if (!layer) {
        layer = document.createElement('div');
        layer.className = 'ag-mask-layer';
        layer.innerHTML = '<div class="ag-mask-shape"></div>';
        cropper.cropper.appendChild(layer);
    }
    const radius = MASK_RADIUS[maskShape];
    const box = cropper.getCropBoxData();
    layer.hidden = !(currentMode === 'icon' && radius && box.width);
    if (layer.hidden) return;
    const pad = squareOptions.icon.padding / 100;
    const side = Math.max(box.width, box.height) / (1 - 2 * pad);
    const shape = layer.firstChild;
    shape.style.width = shape.style.height = side + 'px';
    shape.style.left = (box.left + box.width / 2 - side / 2) + 'px';
    shape.style.top = (box.top + box.height / 2 - side / 2) + 'px';
    shape.style.borderRadius = radius;
}

// Mouse-wheel zoom anchored on the pointer: the image pixel under the cursor stays put.
// The crop box scales with the image (same image region); parts outside the visible container are collapsed.
const MAX_ZOOM_PX_PER_NATURAL = 8;
function onCropperWheel(e) {
    if (!cropper) return;
    e.preventDefault();

    const delta = Math.max(-200, Math.min(200, e.deltaY * (e.deltaMode === 1 ? 16 : 1)));
    let factor = Math.exp(-delta * 0.002);

    const c = cropper.getCanvasData();
    const maxWidth = c.naturalWidth * MAX_ZOOM_PX_PER_NATURAL;
    factor = Math.min(factor, maxWidth / c.width);
    if (factor === 1) return;

    const rect = cropper.cropper.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const b = cropper.getCropBoxData();
    const rel = {
        l: (b.left - c.left) / c.width,
        t: (b.top - c.top) / c.height,
        r: (b.left + b.width - c.left) / c.width,
        b: (b.top + b.height - c.top) / c.height
    };

    cropper.setCanvasData({
        left: px - (px - c.left) * factor,
        top: py - (py - c.top) * factor,
        width: c.width * factor,
        height: c.height * factor
    });

    const c2 = cropper.getCanvasData();
    const v = cropper.getContainerData();
    const left = Math.max(0, c2.left + rel.l * c2.width);
    const top = Math.max(0, c2.top + rel.t * c2.height);
    const right = Math.min(v.width, c2.left + rel.r * c2.width);
    const bottom = Math.min(v.height, c2.top + rel.b * c2.height);
    if (right - left < 10 || bottom - top < 10) return;
    cropper.setCropBoxData({ left, top, width: right - left, height: bottom - top });
}

// Sync the aspect-toggle / padding slider UI to the given mode's saved square options
function syncSquareOptionsUI(mode) {
    const opts = squareOptions[mode];
    const activeClass = "px-2.5 py-1 text-xs font-semibold rounded transition ag-bg-primary shadow-sm";
    const inactiveClass = "px-2.5 py-1 text-xs font-semibold rounded transition text-slate-600 hover:text-slate-900";
    aspectFreeBtn.className = opts.aspect === 'free' ? activeClass : inactiveClass;
    aspectSquareBtn.className = opts.aspect === 'square' ? activeClass : inactiveClass;
    paddingSlider.value = opts.padding;
    paddingValueLabel.textContent = opts.padding + '%';
}

// Toggle Free vs 1:1 crop aspect for the current (Icon/Favicon) mode
function setAspectMode(aspect) {
    if (currentMode !== 'icon' && currentMode !== 'favicon') return;
    squareOptions[currentMode].aspect = aspect;
    syncSquareOptionsUI(currentMode);

    if (cropper) {
        // Cropper re-initialises the crop box when the ratio changes; keep the user's selection when going free
        const boxData = cropper.getCropBoxData();
        cropper.setAspectRatio(aspect === 'square' ? 1 : NaN);
        if (aspect === 'free') {
            cropper.setCropBoxData(boxData);
        } else {
            // Square box centered on the previous box's center (side = its shorter edge, so it stays inside it)
            const side = Math.min(boxData.width, boxData.height);
            cropper.setCropBoxData({
                left: boxData.left + boxData.width / 2 - side / 2,
                top: boxData.top + boxData.height / 2 - side / 2,
                width: side,
                height: side
            });
        }
    }
}

// Update padding % (spacing between cropped content and the square canvas edge) for the current mode.
// If this mode was already applied, immediately re-render its square output with the new padding.
function setPaddingValue(value) {
    if (currentMode !== 'icon' && currentMode !== 'favicon') return;
    const padding = parseInt(value, 10) || 0;
    squareOptions[currentMode].padding = padding;
    paddingValueLabel.textContent = padding + '%';
    updateMaskOverlay();

    const raw = rawCroppedCanvas[currentMode];
    if (raw) {
        markDirty();
        applySquareResult(currentMode, squareifyCanvas(raw, padding));
    }
}

// Store the squared canvas for a mode, refresh its previews, and cascade to Favicon
// when it is still borrowing Icon's raw crop (kept in sync live as Icon's padding changes)
function applySquareResult(mode, squareCanvas) {
    if (mode === 'icon') {
        croppedData.iconCanvas = squareCanvas;
        updateIconPreviews(squareCanvas);

        if (!rawCroppedCanvas.favicon) {
            croppedData.faviconCanvas = squareCanvas;
            updateFaviconPreviews(squareCanvas);
        }
    } else if (mode === 'favicon') {
        croppedData.faviconCanvas = squareCanvas;
        updateFaviconPreviews(squareCanvas);
    }

    updateContextPreviews();
    checkStatusAndUpdateDownload();
}

function rotateCropper(degree) {
    if (cropper) cropper.rotate(degree);
}

function resetCropper() {
    if (cropper) cropper.reset();
}

// Apply Crop for current mode
// opts.silent: bringing a saved crop back, so it is not a new change and leaves the theme alone
function applyCurrentCrop(opts = {}) {
    if (!cropper) return;

    const croppedCanvas = cropper.getCroppedCanvas({
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high'
    });
    if (!croppedCanvas) return; // cropper not ready yet (just switched tab)

    if (currentMode === 'logo') {
        croppedData.logoCanvas = fitWithin(croppedCanvas, LOGO_MAX_SIZE);
        updateLogoPreviews(croppedData.logoCanvas);
    } else if (currentMode === 'icon' || currentMode === 'favicon') {
        // Icon/Favicon always output a square: a free-form crop gets centered onto a square canvas,
        // and padding adds transparent spacing between the content and the square's edge either way.
        rawCroppedCanvas[currentMode] = croppedCanvas;
        applySquareResult(currentMode, squareifyCanvas(croppedCanvas, squareOptions[currentMode].padding));
    }

    appliedModes[currentMode] = true;
    cropNatural[currentMode] = naturalCropData();
    updateContextPreviews();
    if (!opts.silent) markDirty();
    checkStatusAndUpdateDownload();

    // Re-derive the theme palette only when the Logo crop was applied (not App Icon / Favicon)
    if (currentMode === 'logo' && typeof suggestThemeFromLogo === 'function') suggestThemeFromLogo({ keepTheme: !!opts.silent });
}

// Center the (possibly non-square) cropped content onto a transparent square canvas,
// with extra padding percent reserved as empty spacing around it on every side.
function squareifyCanvas(srcCanvas, paddingPercent) {
    // Canvas size = content's longest side scaled back up so the padding on each side fits outside it
    const contentSize = Math.max(srcCanvas.width, srcCanvas.height);
    const canvasSize = Math.round(contentSize / (1 - (paddingPercent || 0) / 100 * 2));

    const destCanvas = document.createElement('canvas');
    destCanvas.width = canvasSize;
    destCanvas.height = canvasSize;
    const ctx = destCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Content keeps its original size/aspect ratio, centered within the square
    const dx = (canvasSize - srcCanvas.width) / 2;
    const dy = (canvasSize - srcCanvas.height) / 2;

    ctx.drawImage(srcCanvas, dx, dy, srcCanvas.width, srcCanvas.height);
    return destCanvas;
}

const LOGO_MAX_SIZE = 480;

// Scale down to fit inside maxSize x maxSize (aspect kept, never upscaled)
function fitWithin(srcCanvas, maxSize) {
    const scale = Math.min(1, maxSize / srcCanvas.width, maxSize / srcCanvas.height);
    if (scale === 1) return srcCanvas;
    const dest = document.createElement('canvas');
    dest.width = Math.max(1, Math.round(srcCanvas.width * scale));
    dest.height = Math.max(1, Math.round(srcCanvas.height * scale));
    const ctx = dest.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(srcCanvas, 0, 0, dest.width, dest.height);
    return dest;
}

// Copy a canvas, mapping each pixel's RGB through fn(r, g, b) -> [r, g, b]; alpha is preserved
function mapPixels(srcCanvas, fn) {
    const dest = document.createElement('canvas');
    dest.width = srcCanvas.width;
    dest.height = srcCanvas.height;
    const ctx = dest.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(srcCanvas, 0, 0);
    const imageData = ctx.getImageData(0, 0, dest.width, dest.height);
    const d = imageData.data;
    for (let i = 0; i < d.length; i += 4) {
        const [r, g, b] = fn(d[i], d[i + 1], d[i + 2]);
        d[i] = r;
        d[i + 1] = g;
        d[i + 2] = b;
    }
    ctx.putImageData(imageData, 0, 0);
    return dest;
}

function toWhiteScale(canvas) {
    return mapPixels(canvas, () => [255, 255, 255]);
}

function toGrayscale(canvas) {
    return mapPixels(canvas, (r, g, b) => {
        const y = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
        return [y, y, y];
    });
}

function withWhiteBackground(canvas) {
    const dest = document.createElement('canvas');
    dest.width = canvas.width;
    dest.height = canvas.height;
    const ctx = dest.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, dest.width, dest.height);
    ctx.drawImage(canvas, 0, 0);
    return dest;
}

// Show a canvas in a preview <img> and append its pixel size to the file-name tag next to it
function setPreview(imgId, canvas) {
    const img = document.getElementById(imgId);
    img.src = canvas.toDataURL('image/png');
    const tag = img.parentElement.querySelector('span');
    if (tag) {
        tag.dataset.file = tag.dataset.file || tag.textContent;
        tag.textContent = `${tag.dataset.file} · ${canvas.width}×${canvas.height}`;
    }
}

function updateLogoPreviews(canvas) {
    setPreview('preview_logo', canvas);
    setPreview('preview_logo_whitescale', toWhiteScale(canvas));
    setPreview('preview_logo_white', withWhiteBackground(canvas));
    setPreview('preview_logo_gray', toGrayscale(canvas));
}

const ICON_SIZE = 320;
const APPSTORE_SIZE = 1024;

function resizeCanvas(srcCanvas, width, height) {
    const dest = document.createElement('canvas');
    dest.width = width;
    dest.height = height;
    const ctx = dest.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(srcCanvas, 0, 0, width, height);
    return dest;
}

function updateIconPreviews(sourceCanvas) {
    let canvas = resizeCanvas(sourceCanvas, ICON_SIZE, ICON_SIZE);
    setPreview('preview_icon', canvas);
    setPreview('preview_icon_whitescale', toWhiteScale(canvas));
    setPreview('preview_icon_white', withWhiteBackground(canvas));
    setPreview('preview_icon_gray', toGrayscale(canvas));
    canvas = sourceCanvas;

    // Also resize previews for mobile
    document.getElementById('preview_apple').src = resizeCanvasToDataURL(canvas, 180, 180, true);
    document.getElementById('preview_android').src = resizeCanvasToDataURL(canvas, 512, 512, true);
    document.getElementById('preview_appstore').src = resizeCanvasToDataURL(canvas, APPSTORE_SIZE, APPSTORE_SIZE, true);
}

function updateFaviconPreviews(canvas) {
    document.getElementById('preview_favicon16').src = resizeCanvasToDataURL(canvas, 16, 16);
    document.getElementById('preview_favicon').src = resizeCanvasToDataURL(canvas, 32, 32);
}

// Fill the in-context mockups. Each one uses only its own crop (the logo never stands in for the App Icon or
// Favicon); until then it keeps its placeholder. The Favicon follows the App Icon until it gets its own crop.
function updateContextPreviews() {
    if (typeof scheduleAdaptivePreview === 'function') scheduleAdaptivePreview();
    const squared = (c) => (c.width === c.height ? c : squareifyCanvas(c, 0));
    const logo = croppedData.logoCanvas;
    const icon = croppedData.iconCanvas;
    const fav = croppedData.faviconCanvas || icon;
    if (logo) document.getElementById('ctx_logo').src = logo.toDataURL('image/png');
    if (fav) document.getElementById('ctx_fav').src = resizeCanvasToDataURL(squared(fav), 32, 32);
    if (!icon) return;
    const sq = squared(icon);
    const opaque = resizeCanvasToDataURL(sq, 192, 192, true);
    ['ctx_ios', 'ctx_and_circle', 'ctx_and_round'].forEach(id => { document.getElementById(id).src = opaque; });
    document.getElementById('ctx_splash').src = resizeCanvasToDataURL(sq, 192, 192);
}

function resizeCanvasToDataURL(srcCanvas, width, height, opaque = false) {
    const destCanvas = document.createElement('canvas');
    destCanvas.width = width;
    destCanvas.height = height;
    const ctx = destCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (opaque) {
        ctx.fillStyle = iconBg;
        ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(srcCanvas, 0, 0, width, height);
    return destCanvas.toDataURL('image/png');
}

function resizeCanvasToBlob(srcCanvas, width, height, opaque = false) {
    return new Promise((resolve) => {
        const destCanvas = document.createElement('canvas');
        destCanvas.width = width;
        destCanvas.height = height;
        const ctx = destCanvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        if (opaque) {
            ctx.fillStyle = iconBg;
            ctx.fillRect(0, 0, width, height);
        }

        ctx.drawImage(srcCanvas, 0, 0, width, height);
        destCanvas.toBlob((blob) => resolve(blob), 'image/png');
    });
}

// ---------- Web setup: the snippet and manifest that ship in the ZIP ----------
function buildManifest(appName, appShortName) {
    return {
        "name": appName,
        "short_name": appShortName,
        "icons": [
            { "src": "/images/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png" },
            { "src": "/images/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png" }
        ],
        "theme_color": themeValues.primary,
        "background_color": themeValues.bg,
        "display": "standalone"
    };
}

function buildHeadSnippet() {
    return [
        '<link rel="icon" href="/favicon.ico" sizes="any">',
        '<link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png">',
        '<link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png">',
        '<link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png">',
        '<link rel="manifest" href="/site.webmanifest">',
        '<meta name="theme-color" content="' + themeValues.primary + '">',
        '<link rel="stylesheet" href="/css/theme-variables.css">'
    ].join('\n');
}

function currentAppNames() {
    return { name: appNameInput.value.trim() || 'My App', short: appShortNameInput.value.trim() || 'App' };
}

function renderWebSetup() {
    const head = document.getElementById('headSnippet');
    if (!head || !themeValues.primary) return;
    const { name, short } = currentAppNames();
    head.textContent = buildHeadSnippet();
    document.getElementById('manifestJson').textContent = JSON.stringify(buildManifest(name, short), null, 2);
}

document.getElementById('webSetup').addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    try {
        await navigator.clipboard.writeText(document.getElementById(btn.dataset.copy).textContent);
        ToolUI.toast(ToolUI.t('c1.copied'));
    } catch (err) {
        ToolUI.toast(ToolUI.t('toast.copy_failed'), { type: 'error' });
    }
});
document.addEventListener('DOMContentLoaded', renderWebSetup);

// ---------- Icon set presets ----------
const PLATFORM_PRESETS = { min: [], full: ['android', 'ios', 'web'] };

function applyPlatformPreset(name) {
    const on = PLATFORM_PRESETS[name];
    PLATFORM_SETS.forEach(key => {
        const box = document.getElementById('platform-' + key);
        box.checked = on.includes(key);
        box.dispatchEvent(new Event('change', { bubbles: true }));
    });
}

function updatePlatformPresets() {
    const chosen = selectedPlatformSets().slice().sort().join(',');
    document.querySelectorAll('#platformPresets button[data-preset]').forEach(btn => {
        const match = PLATFORM_PRESETS[btn.dataset.preset].slice().sort().join(',') === chosen;
        btn.setAttribute('aria-pressed', match);
        btn.className = 'px-2.5 py-1 text-xs font-semibold rounded transition ' + (match ? 'ag-bg-primary shadow-sm' : 'text-slate-600 hover:text-slate-900');
    });
    document.querySelectorAll('[data-count]').forEach(el => { el.textContent = '+' + platformFileCount(el.dataset.count); });
}

document.getElementById('platformPresets').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-preset]');
    if (btn) applyPlatformPreset(btn.dataset.preset);
});
// PLATFORM_SETS lives in a later file, so wire these up once everything has loaded
document.addEventListener('DOMContentLoaded', () => {
    PLATFORM_SETS.forEach(key => document.getElementById('platform-' + key).addEventListener('change', updatePlatformPresets));
    updatePlatformPresets();
});

// Files in the ZIP: the base set plus each extra icon set that is ticked
const ZIP_BASE_FILES = 22;
const ZIP_PLATFORM_FILES = { android: 19, ios: 16, web: 15 };
let zipBusy = false;
let zipPercent = 0;

// Progress stepper and the "changes not yet downloaded" flag
let dirty = false;
let exportedOnce = false;
function markDirty() {
    dirty = true;
    updateStepper();
}

function updateStepper() {
    const done = {
        image: !!sourceImage,
        crop: !!(croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas),
        theme: typeof themeEdited !== 'undefined' && themeEdited,
        download: exportedOnce && !dirty
    };
    const steps = Array.from(document.querySelectorAll('#stepper .step-item'));
    const current = steps.find(li => !done[li.dataset.step]);
    steps.forEach((li) => {
        const state = done[li.dataset.step] ? 'done' : (li === current ? 'current' : 'todo');
        li.dataset.state = state;
        const btn = li.querySelector('.step-btn');
        if (li === current) btn.setAttribute('aria-current', 'step'); else btn.removeAttribute('aria-current');
        const dot = li.querySelector('.step-dot');
        dot.innerHTML = state === 'done' ? '<i class="fa-solid fa-check" aria-hidden="true"></i>' : String(steps.indexOf(li) + 1);
    });
}

document.getElementById('stepper').addEventListener('click', (e) => {
    const btn = e.target.closest('.step-btn');
    if (!btn) return;
    let id = btn.dataset.target;
    if (id === 'crop') id = cropCard.classList.contains('hidden') ? 'cropEmpty' : 'cropCard';
    document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Android varies with the adaptive icon options; the others are fixed
function platformFileCount(key) {
    return key === 'android' && typeof androidFileCount === 'function' ? androidFileCount() : ZIP_PLATFORM_FILES[key];
}

function zipFileCount() {
    return ZIP_BASE_FILES + selectedPlatformSets().reduce((n, key) => n + platformFileCount(key), 0);
}

function updateDownloadState() {
    updateStepper();
    const ready = !!(croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas);
    const btn = document.getElementById('downloadBtn');
    btn.disabled = !ready || zipBusy;
    btn.setAttribute('aria-busy', zipBusy);
    document.getElementById('downloadIcon').className = 'fa-solid ' + (zipBusy ? 'fa-spinner fa-spin' : 'fa-file-zipper');
    document.getElementById('downloadLabel').textContent = zipBusy ? ToolUI.t('b3.busy', { p: zipPercent }) : ToolUI.t('s4.download');
    document.getElementById('zipSummary').textContent = ToolUI.t('b3.summary', { n: zipFileCount() });
    document.getElementById('zipReason').classList.toggle('hidden', ready);
}

function checkStatusAndUpdateDownload() {
    updateDownloadState();
}

document.addEventListener('ag:lang', updateDownloadState);
['android', 'ios', 'web'].forEach(key => {
    document.getElementById('platform-' + key).addEventListener('change', updateDownloadState);
});
// Runs after the whole bundle has loaded (it uses helpers defined in later files)
document.addEventListener('DOMContentLoaded', updateDownloadState);

function formatBytes(bytes) {
    return bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(bytes / 1024)) + ' KB';
}

// ZIP Export: one run at a time, with progress on the button and a toast when done
async function generateAndDownloadZip() {
    if (zipBusy) return;
    zipBusy = true;
    zipPercent = 0;
    updateDownloadState();
    try {
        await buildZip();
    } catch (e) {
        console.error(e);
        ToolUI.toast(ToolUI.t('b3.fail'), { type: 'error' });
    } finally {
        zipBusy = false;
        updateDownloadState();
    }
}

async function buildZip() {
    const zip = new JSZip();
    const appName = appNameInput.value.trim() || "My App";
    const appShortName = appShortNameInput.value.trim() || "App";

    // Fallbacks if user missed cropping certain options
    const logoSource = croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
    const logoCanvas = logoSource && fitWithin(logoSource, LOGO_MAX_SIZE);
    const iconCanvas = croppedData.iconCanvas || croppedData.logoCanvas || croppedData.faviconCanvas;
    const faviconCanvas = croppedData.faviconCanvas || croppedData.iconCanvas || croppedData.logoCanvas;

    if (!logoCanvas || !iconCanvas || !faviconCanvas) {
        await ToolUI.alert(ToolUI.t('err.no_crop'), { type: 'warning' });
        return;
    }

    const toBlob = (canvas) => new Promise(r => canvas.toBlob(r, 'image/png'));
    const images = zip.folder('images');

    // Logo (max 480x480) and its variants
    images.file("logo.png", await toBlob(logoCanvas));
    images.file("logo_white.png", await toBlob(toWhiteScale(logoCanvas)));
    images.file("logo_white_bg.png", await toBlob(withWhiteBackground(logoCanvas)));
    images.file("logo_grayscale.png", await toBlob(toGrayscale(logoCanvas)));

    // App icon (320x320) and its variants
    const icon320 = resizeCanvas(iconCanvas, ICON_SIZE, ICON_SIZE);
    images.file("icon.png", await toBlob(icon320));
    images.file("icon_white.png", await toBlob(toWhiteScale(icon320)));
    images.file("icon_white_bg.png", await toBlob(withWhiteBackground(icon320)));
    images.file("icon_grayscale.png", await toBlob(toGrayscale(icon320)));

    // Favicons (favicon.ico stays at the zip root)
    const favicon32Blob = await resizeCanvasToBlob(faviconCanvas, 32, 32);
    images.file("favicon.png", favicon32Blob);
    images.file("favicon-32x32.png", favicon32Blob);
    images.file("favicon-16x16.png", await resizeCanvasToBlob(faviconCanvas, 16, 16));
    zip.file("favicon.ico", favicon32Blob); // PNG payload with an .ico extension

    // Mobile / store icons (rendered from the full-size app icon)
    images.file("android-chrome-192x192.png", await resizeCanvasToBlob(iconCanvas, 192, 192, true));
    images.file("android-chrome-512x512.png", await resizeCanvasToBlob(iconCanvas, 512, 512, true));
    images.file("apple-touch-icon.png", await resizeCanvasToBlob(iconCanvas, 180, 180, true));
    // App Store, Apple Touch and Android Chrome icons are opaque, so they get the app background
    images.file("appstore-1024x1024.png", await resizeCanvasToBlob(iconCanvas, APPSTORE_SIZE, APPSTORE_SIZE, true));

    // site.webmanifest and a paste-ready <head> snippet
    zip.file("site.webmanifest", JSON.stringify(buildManifest(appName, appShortName), null, 2));
    zip.file("README-head-snippet.txt", '<!-- Paste inside <head> -->\n' + buildHeadSnippet() + '\n');

    // css/theme-variables.css (from the Theme Variable Picker)
    zip.file("css/theme-variables.css", buildThemeCSS());

    // index.html (standalone preview of the theme, same content as the live preview popup)
    zip.file("index.html", buildPreviewHTML(appName));

    // preview.html (logo test sheet) and presentation.html (brand deck), built from the images above
    zip.file("preview.html", buildLogoTestHTML(appName, logoCanvas.width / logoCanvas.height));
    zip.file("presentation.html", buildPresentationHTML(appName, new Date().toISOString().slice(0, 10)));

    // icons/android, icons/ios, icons/web (optional extra sets)
    await addPlatformIcons(zip, iconCanvas, selectedPlatformSets());

    // Generate ZIP and trigger save
    const content = await zip.generateAsync({ type: "blob" }, (meta) => {
        zipPercent = Math.round(meta.percent);
        updateDownloadState();
    });
    const slug = appName
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || 'app';
    const fileName = slug + '_assets.zip';
    saveAs(content, fileName);
    exportedOnce = true;
    dirty = false;
    const files = Object.values(zip.files).filter(f => !f.dir).length;
    ToolUI.toast(ToolUI.t('b3.done', { name: fileName, n: files, size: formatBytes(content.size) }));
}

// ---- platform-icons.js ----
// Extra icon sets for Android, iOS and web projects, rendered from the App Icon crop.
// Files are added to the ZIP under icons/android, icons/ios and icons/web.

const PLATFORM_SETS = ['android', 'ios', 'web'];

function selectedPlatformSets() {
    return PLATFORM_SETS.filter(key => {
        const box = document.getElementById('platform-' + key);
        return box && box.checked;
    });
}

// Draws src centered at `scale` of the canvas; optional white background and circular mask
function renderIcon(src, size, opts) {
    const { scale = 1, bg = null, circle = false } = opts || {};
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (circle) {
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.clip();
    }
    if (bg) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, size, size);
    }
    const drawn = size * scale;
    ctx.drawImage(src, (size - drawn) / 2, (size - drawn) / 2, drawn, drawn);
    return canvas;
}

function iconBlob(src, size, opts) {
    return new Promise(resolve => renderIcon(src, size, opts).toBlob(resolve, 'image/png'));
}

const XML_HEAD = '<?xml version="1.0" encoding="utf-8"?>\n';

function adaptiveXml(cfg, imageBackground) {
    return XML_HEAD +
        '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n' +
        (imageBackground
            ? '    <background android:drawable="@mipmap/ic_launcher_background"/>\n'
            : '    <background android:drawable="@color/ic_launcher_background"/>\n') +
        '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n' +
        (cfg.mono ? '    <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>\n' : '') +
        '</adaptive-icon>\n';
}

const canvasBlob = (canvas) => new Promise(resolve => canvas.toBlob(resolve, 'image/png'));

async function addAndroidIcons(root, src) {
    const cfg = adaptiveSnapshot();
    const fg = cfg.fg || src;
    const layers = { ...cfg, fg };
    const imageBg = !!cfg.bgImage;
    const res = root.folder('android/res');
    const densities = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
    for (const [name, px] of Object.entries(densities)) {
        const dir = res.folder('mipmap-' + name);
        const layerPx = Math.round(px * 108 / 48);
        if (cfg.custom) {
            // Legacy icons show what a launcher shows of the layers: the central 72dp
            const flat = visibleWindow(renderComposite(layers, layerPx), px);
            dir.file('ic_launcher.png', await canvasBlob(flat));
            dir.file('ic_launcher_round.png', await iconBlob(flat, px, { circle: true }));
        } else {
            dir.file('ic_launcher.png', await iconBlob(src, px));
            dir.file('ic_launcher_round.png', await iconBlob(src, px, { circle: true, bg: iconBg }));
        }
        // Adaptive icon layers: 108dp canvas, artwork kept inside the safe zone
        dir.file('ic_launcher_foreground.png', await iconBlob(fg, layerPx, { scale: ADAPTIVE_FG_SCALE }));
        if (imageBg) dir.file('ic_launcher_background.png', await canvasBlob(renderBackgroundLayer(layers, layerPx)));
        if (cfg.mono) dir.file('ic_launcher_monochrome.png', await canvasBlob(renderMonochromeLayer(layers, layerPx)));
    }
    res.file('mipmap-anydpi-v26/ic_launcher.xml', adaptiveXml(cfg, imageBg));
    res.file('mipmap-anydpi-v26/ic_launcher_round.xml', adaptiveXml(cfg, imageBg));
    if (!imageBg) {
        const color = (cfg.custom ? adaptive.bgColor : iconBg).toUpperCase();
        res.file('values/ic_launcher_background.xml',
            XML_HEAD + '<resources>\n    <color name="ic_launcher_background">' + color + '</color>\n</resources>\n');
    }
    if (cfg.custom) {
        root.file('android/ic_launcher-playstore.png', await canvasBlob(visibleWindow(renderComposite(layers, 768), 512)));
    } else {
        root.file('android/ic_launcher-playstore.png', await iconBlob(src, 512, { bg: iconBg }));
    }
}

async function addIosIcons(root, src) {
    // [point size, scale, idiom]; App Store icon is 1024 and must be opaque
    const specs = [
        [20, 2, 'iphone'], [20, 3, 'iphone'], [29, 2, 'iphone'], [29, 3, 'iphone'],
        [40, 2, 'iphone'], [40, 3, 'iphone'], [60, 2, 'iphone'], [60, 3, 'iphone'],
        [20, 1, 'ipad'], [20, 2, 'ipad'], [29, 1, 'ipad'], [29, 2, 'ipad'],
        [40, 1, 'ipad'], [40, 2, 'ipad'], [76, 1, 'ipad'], [76, 2, 'ipad'], [83.5, 2, 'ipad'],
        [1024, 1, 'ios-marketing']
    ];
    const dir = root.folder('ios/AppIcon.appiconset');
    const images = [];
    for (const [pt, scale, idiom] of specs) {
        const filename = 'Icon-App-' + pt + 'x' + pt + '@' + scale + 'x.png';
        dir.file(filename, await iconBlob(src, Math.round(pt * scale), { bg: iconBg }));
        images.push({ filename, idiom, scale: scale + 'x', size: pt + 'x' + pt });
    }
    dir.file('Contents.json', JSON.stringify({ images, info: { author: 'xcode', version: 1 } }, null, 2));
}

async function addWebIcons(root, src) {
    const dir = root.folder('web');
    const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
    const manifestIcons = [];
    for (const px of sizes) {
        dir.file('icon-' + px + 'x' + px + '.png', await iconBlob(src, px));
        manifestIcons.push({ src: '/icons/icon-' + px + 'x' + px + '.png', sizes: px + 'x' + px, type: 'image/png', purpose: 'any' });
    }
    dir.file('icon-maskable-512x512.png', await iconBlob(src, 512, { scale: 0.8, bg: iconBg }));
    manifestIcons.push({ src: '/icons/icon-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' });
    for (const px of [16, 32, 48]) dir.file('favicon-' + px + 'x' + px + '.png', await iconBlob(src, px));
    dir.file('apple-touch-icon-180x180.png', await iconBlob(src, 180, { bg: iconBg }));
    dir.file('mstile-150x150.png', await iconBlob(src, 150));
    dir.file('manifest-icons.json', JSON.stringify({ icons: manifestIcons }, null, 2));
}

async function addPlatformIcons(zip, src, sets) {
    if (!sets.length) return;
    const root = zip.folder('icons');
    if (sets.includes('android')) await addAndroidIcons(root, src);
    if (sets.includes('ios')) await addIosIcons(root, src);
    if (sets.includes('web')) await addWebIcons(root, src);
}

// ---- adaptive-icon.js ----
// Android adaptive icon: separate foreground / background layers, a preview through common launcher masks,
// and an optional monochrome layer for Android 13 themed icons. Feeds the Android set in platform-icons.js.
// Nothing changes in the exported files until a layer is uploaded or the monochrome layer is switched on.

const adaptive = {
    fg: null,            // uploaded foreground canvas; null = use the App Icon crop
    fgName: '',
    bgMode: 'color',     // 'color' | 'image'
    bgColor: '#ffffff',
    bgTouched: false,    // until the user picks a color, the background follows "App background"
    bgImage: null,       // uploaded background canvas
    bgName: '',
    mono: false
};

const ADAPTIVE_FG_SCALE = 0.66;       // artwork size inside the 108dp layer (same as the exported foreground)
const ADAPTIVE_PREVIEW = 216;         // working resolution of the previews
const ADAPTIVE_MAX_SIDE = 1024;       // uploaded layers are scaled down to this
const ADAPTIVE_BASE_FILES = 19;       // the Android set without custom layers or monochrome
const ADAPTIVE_DENSITIES = 5;
const ADAPTIVE_MASKS = { circle: '50%', squircle: '30%', rounded: '14%' };

function adaptiveForegroundSource() {
    return adaptive.fg || croppedData.iconCanvas || croppedData.logoCanvas || croppedData.faviconCanvas || null;
}

// True when a noticeable part of the image is transparent (a monochrome layer needs a shape to work with)
function canvasHasAlpha(canvas) {
    const c = document.createElement('canvas');
    c.width = c.height = 48;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(canvas, 0, 0, 48, 48);
    const d = ctx.getImageData(0, 0, 48, 48).data;
    let clear = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] < 200) clear++;
    return clear >= 48 * 48 * 0.01;
}

function adaptiveMonoActive() {
    const fg = adaptiveForegroundSource();
    return adaptive.mono && !!fg && canvasHasAlpha(fg);
}

function adaptiveBgIsImage() {
    return adaptive.bgMode === 'image' && !!adaptive.bgImage;
}

// Custom layers mean the legacy (pre-Android 8) icons must be built from them too
function adaptiveIsCustom() {
    return !!adaptive.fg || adaptiveBgIsImage();
}

// Files in icons/android: 19 by default; an image background replaces values/ic_launcher_background.xml with
// five PNGs (+4); the monochrome layer adds five PNGs
function androidFileCount() {
    return ADAPTIVE_BASE_FILES + (adaptiveBgIsImage() ? ADAPTIVE_DENSITIES - 1 : 0) + (adaptiveMonoActive() ? ADAPTIVE_DENSITIES : 0);
}

// ---------- drawing ----------
function newSquare(size) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    return [c, ctx];
}

// Draw `img` inside a box of `box` px centered on the canvas, keeping its aspect ratio
function drawFitted(ctx, img, size, box) {
    const k = Math.min(box / img.width, box / img.height);
    const w = img.width * k, h = img.height * k;
    ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
}

function drawBackgroundLayer(ctx, size, cfg) {
    if (cfg.bgImage) {
        const k = Math.max(size / cfg.bgImage.width, size / cfg.bgImage.height);
        const w = cfg.bgImage.width * k, h = cfg.bgImage.height * k;
        ctx.drawImage(cfg.bgImage, (size - w) / 2, (size - h) / 2, w, h);
    } else {
        ctx.fillStyle = cfg.bgColor;
        ctx.fillRect(0, 0, size, size);
    }
}

function renderBackgroundLayer(cfg, size) {
    const [c, ctx] = newSquare(size);
    drawBackgroundLayer(ctx, size, cfg);
    return c;
}

function renderForegroundLayer(cfg, size) {
    const [c, ctx] = newSquare(size);
    drawFitted(ctx, cfg.fg, size, size * ADAPTIVE_FG_SCALE);
    return c;
}

// Black silhouette of the foreground: Android tints it with the user's wallpaper colors
function renderMonochromeLayer(cfg, size, color = '#000000') {
    const [c, ctx] = newSquare(size);
    drawFitted(ctx, cfg.fg, size, size * ADAPTIVE_FG_SCALE);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, size, size);
    return c;
}

// Background plus foreground on the 108dp canvas
function renderComposite(cfg, size) {
    const [c, ctx] = newSquare(size);
    drawBackgroundLayer(ctx, size, cfg);
    drawFitted(ctx, cfg.fg, size, size * ADAPTIVE_FG_SCALE);
    return c;
}

// The 72dp window of a 108dp layer that a launcher actually shows (the rest is for parallax)
function visibleWindow(layer, out) {
    const [c, ctx] = newSquare(out);
    const s = layer.width;
    ctx.drawImage(layer, s / 6, s / 6, s * 2 / 3, s * 2 / 3, 0, 0, out, out);
    return c;
}

// Everything the exporter needs, captured at one moment
function adaptiveSnapshot() {
    const fg = adaptiveForegroundSource();
    return {
        fg,
        bgImage: adaptiveBgIsImage() ? adaptive.bgImage : null,
        bgColor: adaptive.bgColor,
        mono: adaptiveMonoActive(),
        custom: adaptiveIsCustom()
    };
}

// ---------- preview ----------
let adaptiveFrame = 0;
function scheduleAdaptivePreview() {
    cancelAnimationFrame(adaptiveFrame);
    adaptiveFrame = requestAnimationFrame(renderAdaptivePreview);
}

function paintPreviewCanvas(id, source) {
    const out = document.getElementById(id);
    if (!out) return;
    const ctx = out.getContext('2d');
    ctx.clearRect(0, 0, out.width, out.height);
    if (source) ctx.drawImage(source, 0, 0, out.width, out.height);
    out.classList.toggle('opacity-40', !source);
}

function renderAdaptivePreview() {
    const cfg = adaptiveSnapshot();
    const empty = document.getElementById('adEmpty');
    if (!document.getElementById('adPrev_circle')) return;
    empty.classList.toggle('hidden', !!cfg.fg);
    const note = document.getElementById('adNote');
    let noteKey = '';
    if (cfg.fg && adaptive.mono && !cfg.mono) noteKey = 'd3.mono_need';
    note.classList.toggle('hidden', !noteKey);
    if (noteKey) note.textContent = ToolUI.t(noteKey);

    if (!cfg.fg) {
        Object.keys(ADAPTIVE_MASKS).forEach(k => paintPreviewCanvas('adPrev_' + k, null));
        paintPreviewCanvas('adPrev_mono', null);
        return;
    }
    const window72 = visibleWindow(renderComposite(cfg, ADAPTIVE_PREVIEW), 96);
    Object.keys(ADAPTIVE_MASKS).forEach(k => paintPreviewCanvas('adPrev_' + k, window72));
    if (canvasHasAlpha(cfg.fg)) {
        const hue = hexToHSL(themeValues.primary || '#4f46e5').h;
        const [tile, ctx] = newSquare(ADAPTIVE_PREVIEW);
        ctx.fillStyle = hslToHex(hue, 35, 88);
        ctx.fillRect(0, 0, ADAPTIVE_PREVIEW, ADAPTIVE_PREVIEW);
        ctx.drawImage(renderMonochromeLayer(cfg, ADAPTIVE_PREVIEW, hslToHex(hue, 50, 24)), 0, 0);
        paintPreviewCanvas('adPrev_mono', visibleWindow(tile, 96));
    } else {
        paintPreviewCanvas('adPrev_mono', null);
    }
}

// Counts and the download summary depend on this card
function refreshAdaptive() {
    scheduleAdaptivePreview();
    if (typeof updatePlatformPresets === 'function') updatePlatformPresets();
    if (typeof updateDownloadState === 'function') updateDownloadState();
}

// ---------- controls ----------
function layerFromFile(file) {
    return new Promise((resolve) => {
        if (!file || !file.type.startsWith('image/')) {
            ToolUI.alert(ToolUI.t('err.invalid_image'), { type: 'error' });
            return resolve(null);
        }
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const k = Math.min(1, ADAPTIVE_MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.naturalWidth * k));
            c.height = Math.max(1, Math.round(img.naturalHeight * k));
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            resolve(c);
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            ToolUI.alert(ToolUI.t('err.read_image'), { type: 'error' });
            resolve(null);
        };
        img.src = url;
    });
}

function updateAdaptiveControls() {
    document.getElementById('adFgName').textContent = adaptive.fg ? adaptive.fgName : ToolUI.t('d3.from_crop');
    document.getElementById('adFgReset').classList.toggle('hidden', !adaptive.fg);
    const image = adaptive.bgMode === 'image';
    document.querySelectorAll('#adBgMode button[data-bg]').forEach(btn => {
        const on = btn.dataset.bg === adaptive.bgMode;
        btn.setAttribute('aria-pressed', on);
        btn.className = 'px-2.5 py-1 text-xs font-semibold rounded transition ' + (on ? 'ag-bg-primary shadow-sm' : 'text-slate-600 hover:text-slate-900');
    });
    document.getElementById('adBgColorRow').classList.toggle('hidden', image);
    document.getElementById('adBgImageRow').classList.toggle('hidden', !image);
    document.getElementById('adBgName').textContent = adaptive.bgImage ? adaptive.bgName : '';
    document.getElementById('adBgColor').value = adaptive.bgColor;
    document.getElementById('adMono').checked = adaptive.mono;
}

// The background color follows "App background" until the user chooses one here
function syncAdaptiveBg() {
    if (!adaptive.bgTouched) adaptive.bgColor = iconBg;
    updateAdaptiveControls();
    refreshAdaptive();
}

document.getElementById('adFgInput').addEventListener('change', async (e) => {
    const layer = await layerFromFile(e.target.files && e.target.files[0]);
    if (layer) {
        adaptive.fg = layer;
        adaptive.fgName = e.target.files[0].name;
        markDirty();
        updateAdaptiveControls();
        refreshAdaptive();
    }
    e.target.value = '';
});
document.getElementById('adFgReset').addEventListener('click', () => {
    adaptive.fg = null;
    adaptive.fgName = '';
    markDirty();
    updateAdaptiveControls();
    refreshAdaptive();
});
document.getElementById('adBgMode').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-bg]');
    if (!btn) return;
    adaptive.bgMode = btn.dataset.bg;
    markDirty();
    updateAdaptiveControls();
    refreshAdaptive();
});
document.getElementById('adBgColor').addEventListener('input', (e) => {
    adaptive.bgColor = e.target.value;
    adaptive.bgTouched = true;
    markDirty();
    refreshAdaptive();
});
document.getElementById('adBgInput').addEventListener('change', async (e) => {
    const layer = await layerFromFile(e.target.files && e.target.files[0]);
    if (layer) {
        adaptive.bgImage = layer;
        adaptive.bgName = e.target.files[0].name;
        markDirty();
        updateAdaptiveControls();
        refreshAdaptive();
    }
    e.target.value = '';
});
document.getElementById('adMono').addEventListener('change', (e) => {
    adaptive.mono = e.target.checked;
    markDirty();
    refreshAdaptive();
});
document.addEventListener('ag:lang', () => { updateAdaptiveControls(); scheduleAdaptivePreview(); });
document.addEventListener('DOMContentLoaded', () => {
    adaptive.bgColor = iconBg;
    updateAdaptiveControls();
    refreshAdaptive();
});

// ---- theme-picker.js ----
// Theme Variable Picker: edits --color-* tokens, applies them live to this page,
// previews them in a popup and exports theme-variables.css

const THEME_TOKENS = [
    { key: 'primary', def: '#4f46e5' },
    { key: 'secondary', def: '#6366f1' },
    { key: 'accent', def: '#059669' },
    { key: 'bg', def: '#f8fafc' },
    { key: 'surface', def: '#ffffff' },
    { key: 'text', def: '#1e293b' },
    { key: 'muted', def: '#f1f5f9' },
    { key: 'muted-foreground', def: '#606f85' },
    { key: 'border', def: '#e2e8f0' },
    { key: 'input', def: '#cbd5e1' }
];

const themeValues = {};
const PIN_ROLES = ['primary', 'secondary', 'accent'];
const themeLocks = { primary: false, secondary: false, accent: false }; // locked roles survive Reset and re-suggestions
let themeEdited = false; // the theme was suggested from the logo or changed by the user

function markThemeEdited() {
    themeEdited = true;
    markDirty();
}
const themeColorThief = typeof ColorThief !== 'undefined' ? new ColorThief() : null;

function themeToast(msg, type) {
    ToolUI.toast(msg, { type: type || 'success' });
}

function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
}

function hexToHSL(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n, k = (n + h / 30) % 12) => l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return rgbToHex(255 * f(0), 255 * f(8), 255 * f(4));
}

// Resolve any CSS color (hex, rgb, oklch...) to #rrggbb via a 1px canvas
function cssColorToHex(value) {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#000';
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return rgbToHex(r, g, b);
}

function setThemeValue(key, hex, fromHexInput) {
    themeValues[key] = hex;
    document.documentElement.style.setProperty('--color-' + key, hex);
    const picker = document.getElementById('tp-color-' + key);
    const text = document.getElementById('tp-hex-' + key);
    if (picker) picker.value = hex;
    if (text && !fromHexInput) text.value = hex;
    if (key === 'primary') updateSwatchSelection();
    renderContrast();
    if (key === 'primary' || key === 'bg') renderWebSetup();
    if (key === 'primary' && typeof scheduleAdaptivePreview === 'function') scheduleAdaptivePreview();
    if (PIN_ROLES.includes(key)) schedulePinSync(key);
}

function updateSwatchSelection() {
    const current = (themeValues.primary || '').toLowerCase();
    document.querySelectorAll('#themeSwatchList .tp-swatch').forEach(b => {
        const selected = b.dataset.hex === current;
        b.classList.toggle('is-selected', selected);
        b.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
}

// Readable check-mark color on top of a swatch
function swatchCheckColor(hex) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? '#111111' : '#ffffff';
}

// Accessible names for the colour pickers and hex fields (also refreshed when the language changes)
function labelThemeInputs() {
    THEME_TOKENS.forEach(t => {
        const name = ToolUI.t('token.' + t.key);
        const color = document.getElementById('tp-color-' + t.key);
        const hex = document.getElementById('tp-hex-' + t.key);
        if (color) color.setAttribute('aria-label', name);
        if (hex) hex.setAttribute('aria-label', ToolUI.t('e2.token_hex', { token: name }));
    });
}

function buildThemeRows() {
    const grid = document.getElementById('themeGrid');
    grid.innerHTML = '';
    THEME_TOKENS.forEach(t => {
        const row = document.createElement('div');
        row.className = 'flex items-center gap-2 p-2 rounded-lg border ag-border ag-bg-muted-faint';
        row.innerHTML =
            '<input type="color" id="tp-color-' + t.key + '" class="w-8 h-8 p-0 border-0 bg-transparent cursor-pointer shrink-0">' +
            '<div class="min-w-0 flex-1">' +
            '<div class="text-xs font-semibold text-slate-700 truncate">' + ToolUI.t('token.' + t.key) + '</div>' +
            '<div class="flex items-center gap-1">' +
            '<span class="text-[10px] ag-text-muted font-mono truncate">--color-' + t.key + '</span>' +
            '<span id="tp-src-' + t.key + '" class="text-[10px] ag-text-muted truncate"></span>' +
            '</div></div>' +
            '<input type="text" id="tp-hex-' + t.key + '" maxlength="7" spellcheck="false" class="w-[76px] px-1.5 py-1 text-xs font-mono border ag-border-input rounded-md focus:outline-none focus:ring-2 ag-focus-ring ag-focus-border-primary">';
        grid.appendChild(row);

        row.querySelector('input[type=color]').addEventListener('input', e => { setThemeValue(t.key, e.target.value); setThemeSource(t.key, ToolUI.t('src.manual')); markThemeEdited(); });
        row.querySelector('input[type=text]').addEventListener('input', e => {
            const v = e.target.value.trim();
            if (/^#[0-9a-fA-F]{6}$/.test(v)) { setThemeValue(t.key, v.toLowerCase(), true); setThemeSource(t.key, ToolUI.t('src.manual')); markThemeEdited(); }
        });
    });
}

function initThemeValues() {
    const cs = getComputedStyle(document.documentElement);
    THEME_TOKENS.forEach(t => {
        const raw = cs.getPropertyValue('--color-' + t.key).trim();
        let hex = t.def;
        try { if (raw) hex = cssColorToHex(raw); } catch (e) { /* keep default */ }
        themeValues[t.key] = hex;
        t.initial = hex;
        document.getElementById('tp-color-' + t.key).value = hex;
        document.getElementById('tp-hex-' + t.key).value = hex;
    });
}

// Full palette derived from a single primary color
function suggestFromPrimary(primary, secondaryHint, accentHint) {
    const { h, s } = hexToHSL(primary);
    const sat = Math.max(30, Math.min(s, 90));
    return {
        primary,
        secondary: secondaryHint || hslToHex(h + 40, Math.max(30, sat - 10), 52),
        accent: accentHint || hslToHex(h + 150, 65, 42),
        bg: hslToHex(h, 25, 97),
        surface: '#ffffff',
        text: hslToHex(h, 30, 14),
        muted: hslToHex(h, 25, 95),
        'muted-foreground': hslToHex(h, 12, 40),
        border: hslToHex(h, 20, 90),
        input: hslToHex(h, 16, 80)
    };
}

// Style rules: each one rebuilds the neutral tokens (bg, surface, text, muted, muted-foreground, border, input)
// from the chosen Primary / Secondary / Accent colors, which themselves stay untouched.
// All rules are light-based on purpose: this page (and the cropper UI) uses fixed slate text colors.
const THEME_STYLES = [
    {
        nameKey: 'style.primary',
        build: (p) => { const h = hexToHSL(p).h; return {
            bg: hslToHex(h, 25, 97), surface: '#ffffff', text: hslToHex(h, 30, 14),
            muted: hslToHex(h, 25, 95), 'muted-foreground': hslToHex(h, 12, 40),
            border: hslToHex(h, 20, 90), input: hslToHex(h, 16, 80) }; }
    },
    {
        nameKey: 'style.clean',
        build: () => ({
            bg: hslToHex(0, 0, 98), surface: '#ffffff', text: hslToHex(0, 0, 10),
            muted: hslToHex(0, 0, 95), 'muted-foreground': hslToHex(0, 0, 40),
            border: hslToHex(0, 0, 89), input: hslToHex(0, 0, 78) })
    },
    {
        nameKey: 'style.warm',
        build: () => ({
            bg: hslToHex(40, 30, 96), surface: hslToHex(40, 40, 99), text: hslToHex(30, 20, 13),
            muted: hslToHex(38, 25, 92), 'muted-foreground': hslToHex(30, 10, 40),
            border: hslToHex(36, 22, 86), input: hslToHex(34, 16, 76) })
    },
    {
        nameKey: 'style.cool',
        build: () => ({
            bg: hslToHex(215, 30, 97), surface: '#ffffff', text: hslToHex(222, 35, 13),
            muted: hslToHex(215, 28, 94), 'muted-foreground': hslToHex(215, 14, 42),
            border: hslToHex(214, 24, 89), input: hslToHex(214, 18, 79) })
    },
    {
        nameKey: 'style.accent',
        build: (p, s, a) => { const h = hexToHSL(a).h; return {
            bg: hslToHex(h, 25, 97), surface: '#ffffff', text: hslToHex(h, 30, 14),
            muted: hslToHex(h, 25, 95), 'muted-foreground': hslToHex(h, 12, 40),
            border: hslToHex(h, 20, 90), input: hslToHex(h, 16, 80) }; }
    },
    {
        nameKey: 'style.secondary',
        build: (p, s) => { const h = hexToHSL(s).h; return {
            bg: hslToHex(h, 25, 97), surface: '#ffffff', text: hslToHex(h, 30, 14),
            muted: hslToHex(h, 25, 95), 'muted-foreground': hslToHex(h, 12, 40),
            border: hslToHex(h, 20, 90), input: hslToHex(h, 16, 80) }; }
    },
    {
        nameKey: 'style.pastel',
        build: (p) => { const h = hexToHSL(p).h; return {
            bg: hslToHex(h, 45, 95), surface: hslToHex(h, 40, 99), text: hslToHex(h, 35, 15),
            muted: hslToHex(h, 38, 91), 'muted-foreground': hslToHex(h, 16, 40),
            border: hslToHex(h, 32, 84), input: hslToHex(h, 26, 72) }; }
    },
    {
        nameKey: 'style.contrast',
        build: () => ({
            bg: '#ffffff', surface: '#ffffff', text: hslToHex(0, 0, 4),
            muted: hslToHex(0, 0, 93), 'muted-foreground': hslToHex(0, 0, 28),
            border: hslToHex(0, 0, 70), input: hslToHex(0, 0, 45) })
    }
];
let themeStyleIndex = 0;

function applyThemeStyle(index) {
    markThemeEdited();
    themeStyleIndex = index;
    const style = THEME_STYLES[index];
    applyThemeSet(style.build(themeValues.primary, themeValues.secondary, themeValues.accent));
    themeToast(ToolUI.t('toast.style', { n: index + 1, total: THEME_STYLES.length, name: ToolUI.t(style.nameKey) }));
}

// Cycle to the next style rule using the Primary / Secondary / Accent currently selected
function changeThemeStyle() {
    applyThemeStyle((themeStyleIndex + 1) % THEME_STYLES.length);
}

function applyThemeSet(set) {
    THEME_TOKENS.forEach(t => { if (set[t.key]) setThemeValue(t.key, set[t.key]); });
    refreshThemePreview();
}

function resetTheme() {
    if (themeLogoSource()) {
        suggestThemeFromLogo();
        return;
    }
    themeStyleIndex = 0;
    THEME_TOKENS.forEach(t => { if (!themeLocks[t.key]) setThemeValue(t.key, t.initial); });
    PIN_ROLES.forEach(k => { if (!themeLocks[k]) setThemeSource(k, ''); });
    refreshThemePreview();
    themeToast(ToolUI.t('toast.reset'));
}

// ---------- Contrast checks (WCAG 2.x) ----------
const srgbToLinear = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
const hexChannels = (hex) => [1, 3, 5].map(i => srgbToLinear(parseInt(hex.slice(i, i + 2), 16) / 255));

function relLuminance(hex) {
    const [r, g, b] = hexChannels(hex);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
    const la = relLuminance(a), lb = relLuminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function contrastLevel(ratio) {
    return ratio >= 7 ? 'aaa' : ratio >= 4.5 ? 'aa' : ratio >= 3 ? 'aa_large' : 'fail';
}

// Text color used on a filled color: same rule as css/style.css (--ag-on-*), white or black around OKLab L = 0.65
function inkOn(hex) {
    const [r, g, b] = hexChannels(hex);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s > 0.65 ? '#000000' : '#ffffff';
}

// `fix` is the token the Fix button adjusts; ink pairs read black/white text on the `fill` token
const CONTRAST_PAIRS = [
    { id: 'text_bg', fg: 'text', bg: 'bg', fix: 'text' },
    { id: 'text_surface', fg: 'text', bg: 'surface', fix: 'text' },
    { id: 'muted_surface', fg: 'muted-foreground', bg: 'surface', fix: 'muted-foreground' },
    { id: 'muted_muted', fg: 'muted-foreground', bg: 'muted', fix: 'muted-foreground' },
    { id: 'on_primary', fill: 'primary', fix: 'primary' },
    { id: 'on_secondary', fill: 'secondary', fix: 'secondary' },
    { id: 'on_accent', fill: 'accent', fix: 'accent' }
];

function resolvePair(pair) {
    const bg = pair.fill ? themeValues[pair.fill] : themeValues[pair.bg];
    const fg = pair.fill ? inkOn(bg) : themeValues[pair.fg];
    return { fg, bg, ratio: contrastRatio(fg, bg) };
}

const CONTRAST_BADGE = {
    aaa: { cls: 'text-emerald-800 bg-emerald-50 border-emerald-200', icon: 'fa-circle-check' },
    aa: { cls: 'text-emerald-800 bg-emerald-50 border-emerald-200', icon: 'fa-circle-check' },
    aa_large: { cls: 'text-amber-800 bg-amber-50 border-amber-200', icon: 'fa-triangle-exclamation' },
    fail: { cls: 'text-red-700 bg-red-50 border-red-200', icon: 'fa-circle-xmark' }
};

function renderContrast() {
    const list = document.getElementById('contrastList');
    if (!list || !themeValues.text) return;
    list.innerHTML = '';
    let issues = 0;
    CONTRAST_PAIRS.forEach(pair => {
        const { fg, bg, ratio } = resolvePair(pair);
        const level = contrastLevel(ratio);
        const badge = CONTRAST_BADGE[level];
        if (level === 'fail' || level === 'aa_large') issues++;
        const li = document.createElement('li');
        li.dataset.pair = pair.id;
        li.dataset.level = level;
        li.className = 'flex items-center gap-2 p-2 rounded-lg border ag-border ag-bg-muted-faint';
        li.innerHTML =
            '<span class="w-9 h-9 shrink-0 rounded-md border border-slate-300 flex items-center justify-center text-sm font-semibold" aria-hidden="true" style="background-color:' + bg + ';color:' + fg + '">Aa</span>' +
            '<div class="min-w-0 flex-1">' +
            '<div class="text-xs font-semibold text-slate-700 truncate">' + ToolUI.t('ct.' + pair.id) + '</div>' +
            '<div class="text-xs ag-text-muted font-mono">' + ratio.toFixed(2) + ':1</div></div>' +
            '<span class="inline-flex items-center gap-1 px-1.5 py-0.5 text-xs font-semibold border rounded-md ' + badge.cls + '"><i class="fa-solid ' + badge.icon + '" aria-hidden="true"></i>' + ToolUI.t('ct.' + level) + '</span>';
        if (level === 'fail' || level === 'aa_large') {
            const fix = document.createElement('button');
            fix.type = 'button';
            fix.dataset.track = 'app_asset_contrast_fix';
            fix.className = 'px-2 py-1 text-xs font-semibold ag-text-primary border ag-border-primary-soft ag-bg-primary-faint ag-hover-bg-primary-soft rounded-md transition';
            fix.textContent = ToolUI.t('ct.fix');
            fix.addEventListener('click', () => fixContrast(pair));
            li.appendChild(fix);
        }
        list.appendChild(li);
    });
    const status = document.getElementById('contrastBadge');
    const warn = issues > 0;
    const hadIssues = Number(status.dataset.issues) > 0;
    status.dataset.issues = issues;
    const details = document.getElementById('contrastDetails');
    if (hadIssues && !warn) details.open = false; // last issue fixed: fold the list away
    status.className = 'inline-flex items-center gap-1 px-1.5 py-0.5 text-xs font-semibold border rounded-md ' +
        (warn ? CONTRAST_BADGE.fail.cls.replace('red', 'amber') : CONTRAST_BADGE.aa.cls);
    status.innerHTML = '<i class="fa-solid ' + (warn ? 'fa-triangle-exclamation' : 'fa-circle-check') + '" aria-hidden="true"></i>' +
        (warn ? ToolUI.t('ct.warn', { n: issues }) : ToolUI.t('ct.ok'));
}

// Moves the pair's adjustable token in lightness (1% steps, hue kept) until it reaches AA (4.5:1)
function fixContrast(pair) {
    const key = pair.fix;
    if (themeLocks[key]) {
        themeToast(ToolUI.t('d1.locked_fix', { token: ToolUI.t('token.' + key) }), 'warning');
        return;
    }
    const start = hexToHSL(themeValues[key]);
    const dir = pair.fill
        ? (inkOn(themeValues[key]) === '#ffffff' ? -1 : 1)
        : (relLuminance(themeValues[key]) < relLuminance(themeValues[pair.bg]) ? -1 : 1);
    let l = start.l;
    let hex = themeValues[key];
    const ratioOf = (value) => {
        const bg = pair.fill ? value : themeValues[pair.bg];
        return contrastRatio(pair.fill ? inkOn(value) : value, bg);
    };
    while (ratioOf(hex) < 4.5 && l >= 0 && l <= 100) {
        l += dir;
        hex = hslToHex(start.h, start.s, Math.max(0, Math.min(100, l)));
        if (l <= 0 || l >= 100) break;
    }
    const token = ToolUI.t('token.' + key);
    const ratio = ratioOf(hex);
    if (ratio < 4.5) {
        themeToast(ToolUI.t('ct.cannot', { token }), 'warning');
        return;
    }
    setThemeValue(key, hex);
    setThemeSource(key, ToolUI.t('src.manual'));
    markThemeEdited();
    refreshThemePreview();
    themeToast(ToolUI.t('ct.fixed', { token, ratio: ratio.toFixed(2) }));
}

// ---------- Choosing Primary / Secondary / Accent from the logo palette ----------
// Primary   = the most vivid, mid-lightness logo color (or the swatch the user clicked).
// Secondary = a logo color close to Primary in hue (analogous, <= 75deg); otherwise Primary shifted +30deg.
// Accent    = a logo color clearly different from Primary and Secondary (hue distance >= 60deg),
//             lightness/saturation normalized so it works as a button color; otherwise the
//             split-complement of Primary (+150deg). Near-gray logos get a blue accent.
function hueDistance(a, b) {
    const d = Math.abs(a - b) % 360;
    return d > 180 ? 360 - d : d;
}

function vividScore(c) {
    return c.hsl.s * (50 - Math.abs(c.hsl.l - 50));
}

function normalizeAccent(hex) {
    const { h, s, l } = hexToHSL(hex);
    return hslToHex(h, Math.max(s, 55), Math.min(Math.max(l, 36), 52));
}

function pickRoleColors(hexes, forcedPrimary) {
    const items = hexes.map(hex => ({ hex, hsl: hexToHSL(hex) }));
    const vivid = items
        .filter(c => c.hsl.s >= 25 && c.hsl.l > 15 && c.hsl.l < 85)
        .sort((a, b) => vividScore(b) - vividScore(a));

    const primary = forcedPrimary
        ? { hex: forcedPrimary, hsl: hexToHSL(forcedPrimary) }
        : (vivid[0] || items.slice().sort((a, b) => vividScore(b) - vividScore(a))[0]);
    const neutral = primary.hsl.s < 20;
    const others = vivid.filter(c => c.hex !== primary.hex);

    const secondaryFromLogo = others.find(c => hueDistance(c.hsl.h, primary.hsl.h) <= 75);
    let secondary, secondarySrc;
    if (secondaryFromLogo) {
        secondary = secondaryFromLogo.hex;
        secondarySrc = ToolUI.t('src.from_logo');
    } else if (neutral) {
        secondary = hslToHex(primary.hsl.h, primary.hsl.s, Math.min(primary.hsl.l + 20, 60));
        secondarySrc = ToolUI.t('src.sec_lighter');
    } else {
        secondary = hslToHex(primary.hsl.h + 30, Math.max(30, Math.min(primary.hsl.s, 90) - 10), 52);
        secondarySrc = ToolUI.t('src.sec_shift');
    }

    const secondaryHue = hexToHSL(secondary).h;
    const accentFromLogo = others.find(c =>
        c.hex !== secondary &&
        hueDistance(c.hsl.h, primary.hsl.h) >= 60 &&
        hueDistance(c.hsl.h, secondaryHue) >= 25);
    let accent, accentSrc;
    if (accentFromLogo) {
        accent = normalizeAccent(accentFromLogo.hex);
        accentSrc = ToolUI.t('src.acc_logo');
    } else if (neutral) {
        accent = hslToHex(210, 75, 45);
        accentSrc = ToolUI.t('src.acc_neutral');
    } else {
        accent = hslToHex(primary.hsl.h + 150, 65, 42);
        accentSrc = ToolUI.t('src.acc_split');
    }

    return {
        colors: { primary: primary.hex, secondary, accent },
        sources: {
            primary: forcedPrimary ? ToolUI.t('src.pri_picked') : ToolUI.t('src.pri_logo'),
            secondary: secondarySrc,
            accent: accentSrc
        }
    };
}

function setThemeSource(key, text) {
    const el = document.getElementById('tp-src-' + key);
    if (!el) return;
    el.textContent = text ? '· ' + text.split(' (')[0] : '';
    el.title = text || '';
}

// Applies the picked roles on top of the neutral tokens derived from Primary
function applyLogoRoles(hexes, forcedPrimary) {
    markThemeEdited();
    const { colors, sources } = pickRoleColors(hexes, forcedPrimary);
    PIN_ROLES.forEach(k => {
        if (themeLocks[k] && !(k === 'primary' && forcedPrimary)) colors[k] = themeValues[k];
    });
    themeStyleIndex = 0;
    applyThemeSet(suggestFromPrimary(colors.primary, colors.secondary, colors.accent));
    PIN_ROLES.forEach(k => { if (!(themeLocks[k] && !(k === 'primary' && forcedPrimary))) setThemeSource(k, sources[k]); });
    return colors;
}

function renderLogoSwatches(colors) {
    renderPinPicker();
    const wrap = document.getElementById('themeSwatches');
    const list = document.getElementById('themeSwatchList');
    list.innerHTML = '';
    wrap.classList.toggle('hidden', !colors.length);
    colors.forEach(hex => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tp-swatch w-7 h-7 rounded-lg border ag-border-input shadow-sm';
        b.dataset.hex = hex.toLowerCase();
        b.style.backgroundColor = hex;
        b.style.color = swatchCheckColor(hex);
        b.title = ToolUI.t('swatch.title', { hex: hex });
        b.setAttribute('aria-label', ToolUI.t('swatch.aria', { hex: hex }));
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
        b.onclick = () => applyLogoRoles(colors, hex);
        list.appendChild(b);
    });
    updateSwatchSelection();
}

// ---------- Color pins over the logo ----------
const PIN_STAGE_MAX = { w: 240, h: 160 };
let pinCtx = null;
let pinDragging = false;
let pinSelfUpdate = false; // a pin move is itself changing the color, so no re-placing
const pinPending = new Set();
let pinSyncFrame = 0;
let pinNeutralFrame = 0;

// Sample the logo under (x, y); null where it is transparent
function pinSample(x, y) {
    if (!pinCtx) return null;
    const [r, g, b, a] = pinCtx.getImageData(Math.round(x), Math.round(y), 1, 1).data;
    return a >= 128 ? rgbToHex(r, g, b) : null;
}

function colorDistance(a, b) {
    const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16));
    const pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
    return Math.hypot(pa[0] - pb[0], pa[1] - pb[1], pa[2] - pb[2]);
}

// Where `hex` lives on the logo: among the pixels closest to it, the one nearest their centre.
// null when nothing is close (the color did not come from the logo).
function pinFindColor(hex) {
    const { width: w, height: h } = pinCtx.canvas;
    const data = pinCtx.getImageData(0, 0, w, h).data;
    const t = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const dist = (i) => Math.hypot(data[i] - t[0], data[i + 1] - t[1], data[i + 2] - t[2]);
    let best = Infinity;
    for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
            const i = (y * w + x) * 4;
            if (data[i + 3] >= 128) best = Math.min(best, dist(i));
        }
    }
    if (best > 24) return null;
    const hits = [];
    let sx = 0, sy = 0;
    for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
            const i = (y * w + x) * 4;
            if (data[i + 3] >= 128 && dist(i) <= best + 8) { hits.push([x, y]); sx += x; sy += y; }
        }
    }
    const cx = sx / hits.length, cy = sy / hits.length;
    let pick = hits[0], bd = Infinity;
    hits.forEach(([x, y]) => { const d = Math.hypot(x - cx, y - cy); if (d < bd) { bd = d; pick = [x, y]; } });
    return { x: pick[0], y: pick[1] };
}

function pinElement(role) {
    return document.querySelector('#pinStage .pin[data-role="' + role + '"]');
}

function placePin(role, pos) {
    const pin = pinElement(role);
    if (!pin) return;
    const detached = !pos;
    const { width: w, height: h } = pinCtx.canvas;
    const at = pos || { x: w / 2, y: h / 2 };
    pin.style.left = at.x + 'px';
    pin.style.top = at.y + 'px';
    pin.classList.toggle('is-detached', detached);
    pin.classList.remove('is-empty');
}

function paintPin(role) {
    const pin = pinElement(role);
    if (!pin) return;
    const hex = themeValues[role];
    const dot = pin.firstElementChild;
    dot.style.backgroundColor = hex;
    dot.style.color = swatchCheckColor(hex);
    const row = document.querySelector('#pinRows [data-role="' + role + '"]');
    if (row) {
        row.querySelector('.pin-dot').style.backgroundColor = hex;
        const btn = row.querySelector('.pin-hex');
        btn.textContent = hex;
        btn.title = ToolUI.t('d1.copy', { hex });
    }
}

// Re-place a pin on the logo after its color changed somewhere else (no argument: all pins)
function schedulePinSync(role) {
    if (pinDragging || pinSelfUpdate || !pinCtx) return;
    (role ? [role] : PIN_ROLES).forEach(r => pinPending.add(r));
    cancelAnimationFrame(pinSyncFrame);
    pinSyncFrame = requestAnimationFrame(() => {
        pinPending.forEach(r => { placePin(r, pinFindColor(themeValues[r])); paintPin(r); });
        pinPending.clear();
    });
}

// Neutral tokens follow the roles with the style that is currently chosen
function pinRebuildNeutrals() {
    cancelAnimationFrame(pinNeutralFrame);
    pinNeutralFrame = requestAnimationFrame(() => {
        const set = THEME_STYLES[themeStyleIndex].build(themeValues.primary, themeValues.secondary, themeValues.accent);
        THEME_TOKENS.forEach(t => { if (set[t.key] && !PIN_ROLES.includes(t.key)) setThemeValue(t.key, set[t.key]); });
        refreshThemePreview();
    });
}

function pinMoveTo(role, x, y) {
    const { width: w, height: h } = pinCtx.canvas;
    const cx = Math.max(0, Math.min(w - 1, x));
    const cy = Math.max(0, Math.min(h - 1, y));
    const pin = pinElement(role);
    pin.style.left = cx + 'px';
    pin.style.top = cy + 'px';
    pin.classList.remove('is-detached');
    const hex = pinSample(cx, cy);
    pin.classList.toggle('is-empty', !hex);
    if (!hex) return;
    pinSelfUpdate = true;
    setThemeValue(role, hex);
    pinSelfUpdate = false;
    setThemeSource(role, ToolUI.t('d1.pinned'));
    markThemeEdited();
    paintPin(role);
    pinRebuildNeutrals();
}

function renderPinPicker() {
    const src = themeLogoSource();
    const canvas = document.getElementById('pinCanvas');
    const stage = document.getElementById('pinStage');
    const picker = document.getElementById('pinPicker');
    picker.classList.toggle('hidden', !src);
    if (!src) return;
    const scale = Math.min(PIN_STAGE_MAX.w / src.width, PIN_STAGE_MAX.h / src.height, 1);
    canvas.width = Math.max(1, Math.round(src.width * scale));
    canvas.height = Math.max(1, Math.round(src.height * scale));
    pinCtx = canvas.getContext('2d', { willReadFrequently: true });
    pinCtx.clearRect(0, 0, canvas.width, canvas.height);
    pinCtx.drawImage(src, 0, 0, canvas.width, canvas.height);

    stage.querySelectorAll('.pin').forEach(el => el.remove());
    const rows = document.getElementById('pinRows');
    rows.innerHTML = '';
    PIN_ROLES.forEach(role => {
        const name = ToolUI.t('token.' + role);
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'pin';
        pin.dataset.role = role;
        pin.setAttribute('aria-label', ToolUI.t('d1.pin', { token: name }));
        pin.innerHTML = '<span>' + role.charAt(0).toUpperCase() + '</span>';
        stage.appendChild(pin);

        pin.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            pin.setPointerCapture(e.pointerId);
            pin.focus();
            pinDragging = true;
        });
        pin.addEventListener('pointermove', (e) => {
            if (!pinDragging || !pin.hasPointerCapture(e.pointerId)) return;
            const r = canvas.getBoundingClientRect();
            pinMoveTo(role, e.clientX - r.left, e.clientY - r.top);
        });
        const end = (e) => {
            if (pin.hasPointerCapture(e.pointerId)) { pin.releasePointerCapture(e.pointerId); track('pin_' + role); }
            pinDragging = false;
        };
        pin.addEventListener('pointerup', end);
        pin.addEventListener('pointercancel', end);
        pin.addEventListener('keydown', (e) => {
            const step = e.shiftKey ? 1 : 4;
            const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
            if (!d) return;
            e.preventDefault();
            pinMoveTo(role, parseFloat(pin.style.left) + d[0], parseFloat(pin.style.top) + d[1]);
        });

        const li = document.createElement('li');
        li.dataset.role = role;
        li.className = 'flex items-center gap-2 p-2 rounded-lg border ag-border ag-bg-muted-faint';
        li.innerHTML =
            '<span class="pin-dot w-6 h-6 shrink-0 rounded-full border border-slate-300" aria-hidden="true"></span>' +
            '<div class="min-w-0 flex-1"><div class="text-xs font-semibold text-slate-700 truncate">' + name + '</div>' +
            '<button type="button" class="pin-hex font-mono text-xs ag-text-muted hover:underline" data-track="app_asset_copy_hex"></button></div>' +
            '<button type="button" class="pin-lock px-2 py-1 text-xs font-semibold text-slate-600 border ag-border-input rounded-md hover:bg-slate-50 transition" aria-pressed="false" data-track="app_asset_lock_color"><i class="fa-solid fa-lock-open" aria-hidden="true"></i></button>';
        rows.appendChild(li);
        li.querySelector('.pin-hex').addEventListener('click', () => {
            navigator.clipboard.writeText(themeValues[role]).then(
                () => themeToast(ToolUI.t('c1.copied')),
                () => themeToast(ToolUI.t('toast.copy_failed'), 'error')
            );
        });
        li.querySelector('.pin-lock').addEventListener('click', () => setThemeLock(role, !themeLocks[role]));
        updateLockButton(role);
    });
    schedulePinSync();
}

function updateLockButton(role) {
    const btn = document.querySelector('#pinRows [data-role="' + role + '"] .pin-lock');
    if (!btn) return;
    const name = ToolUI.t('token.' + role);
    const locked = themeLocks[role];
    btn.setAttribute('aria-pressed', locked);
    btn.setAttribute('aria-label', ToolUI.t(locked ? 'd1.unlock' : 'd1.lock', { token: name }));
    btn.title = btn.getAttribute('aria-label');
    btn.firstElementChild.className = 'fa-solid ' + (locked ? 'fa-lock' : 'fa-lock-open');
}

function setThemeLock(role, locked) {
    themeLocks[role] = !!locked;
    updateLockButton(role);
}

document.addEventListener('ag:lang', () => { if (document.getElementById('pinCanvas').width > 0 && themeLogoSource()) renderPinPicker(); });

function themeLogoSource() {
    return croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
}

// Extracts the palette from the current logo and rebuilds the full theme (style rule #1). Runs on
// "Apply this crop" and on "Reset".
// opts.keepTheme: only show the logo's palette and pins, leave the current theme as it is (restoring a session)
function suggestThemeFromLogo(opts = {}) {
    const src = themeLogoSource();
    if (!src) {
        themeToast(ToolUI.t('toast.need_crop'), 'warning');
        return;
    }
    if (!themeColorThief) {
        themeToast(ToolUI.t('toast.no_colorthief'), 'error');
        return;
    }
    const img = new Image();
    img.onload = () => {
        try {
            const palette = themeColorThief.getPalette(img, 8) || [];
            const hexes = palette.map(c => rgbToHex(c[0], c[1], c[2]));
            if (!hexes.length) throw new Error('empty palette');
            if (!opts.keepTheme) applyLogoRoles(hexes);
            renderLogoSwatches(hexes);
            if (!opts.keepTheme) themeToast(ToolUI.t('toast.suggested'));
        } catch (e) {
            themeToast(ToolUI.t('toast.extract_failed'), 'error');
        }
    };
    img.src = src.toDataURL('image/png');
}

function buildThemeCSS() {
    const lines = THEME_TOKENS.map(t => '  --color-' + t.key + ': ' + themeValues[t.key] + ';');
    return '/* Generated by Brand Assets Generator */\n:root {\n' + lines.join('\n') + '\n}\n';
}

function copyThemeCSS() {
    navigator.clipboard.writeText(buildThemeCSS()).then(
        () => themeToast(ToolUI.t('toast.copied')),
        () => themeToast(ToolUI.t('toast.copy_failed'), 'error')
    );
}

function downloadThemeCSS() {
    saveAs(new Blob([buildThemeCSS()], { type: 'text/css' }), 'theme-variables.css');
    themeToast(ToolUI.t('toast.downloaded'));
}

// ---------- Preview popup ----------
function refreshThemePreview() {
    const src = croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
    const name = (document.getElementById('appName').value || 'My App').trim();
    const dataUrl = src ? src.toDataURL('image/png') : null;
    document.querySelectorAll('.tp-app-name').forEach(el => { el.textContent = name; });
    if (typeof applyTpDark === 'function' && tpDark) applyTpDark();
    document.querySelectorAll('.tp-logo').forEach(logo => {
        if (dataUrl) {
            logo.innerHTML = '';
            const img = document.createElement('img');
            img.alt = '';
            img.src = dataUrl;
            logo.appendChild(img);
            logo.classList.remove('ag-bg-primary', 'tp-fallback');
        } else {
            logo.textContent = name.charAt(0).toUpperCase();
            logo.classList.add('ag-bg-primary', 'tp-fallback');
        }
    });
}

// Dark variant of the preview popup only: neutral tokens are derived from the Primary hue
const TP_DARK_TOKENS = {
    bg: [18, 9], surface: [16, 13], text: [20, 92], muted: [14, 18],
    'muted-foreground': [10, 68], border: [12, 24], input: [10, 32]
};
let tpDark = false;

function applyTpDark() {
    const box = document.getElementById('tpScroll');
    box.classList.toggle('tp-dark', tpDark);
    const hue = hexToHSL(themeValues.primary).h;
    Object.entries(TP_DARK_TOKENS).forEach(([key, [s, l]]) => {
        if (tpDark) box.style.setProperty('--color-' + key, hslToHex(hue, s, l));
        else box.style.removeProperty('--color-' + key);
    });
    document.getElementById('tpDarkBtn').setAttribute('aria-pressed', tpDark ? 'true' : 'false');
}

function toggleTpDark() {
    tpDark = !tpDark;
    applyTpDark();
}

function openThemePreview() {
    refreshThemePreview();
    document.getElementById('themePreviewModal').classList.replace('hidden', 'flex');
    document.body.classList.add('overflow-hidden');
    tpScroll.scrollTop = 0;
    updateTpActive();
}

function closeThemePreview() {
    document.getElementById('themePreviewModal').classList.replace('flex', 'hidden');
    document.body.classList.remove('overflow-hidden');
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeThemePreview(); });
document.getElementById('themePreviewModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeThemePreview();
});
document.getElementById('appName').addEventListener('input', refreshThemePreview);
// Preview menu: scroll to the matching section and highlight the one in view
const tpScroll = document.getElementById('tpScroll');
const tpNavLinks = Array.from(document.querySelectorAll('#tpNav a'));
const tpSectionIds = tpNavLinks.map(a => a.dataset.tpTarget);

function tpOffsetTop(el) {
    return el.getBoundingClientRect().top - tpScroll.getBoundingClientRect().top + tpScroll.scrollTop;
}

function setTpActive(id) {
    tpNavLinks.forEach(a => {
        const on = a.dataset.tpTarget === id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
}

function updateTpActive() {
    const probe = tpScroll.scrollTop + document.getElementById('tpHeader').offsetHeight + 40;
    let current = tpSectionIds[0];
    tpSectionIds.forEach(id => { if (tpOffsetTop(document.getElementById(id)) <= probe) current = id; });
    if (tpScroll.scrollTop + tpScroll.clientHeight >= tpScroll.scrollHeight - 4) current = tpSectionIds[tpSectionIds.length - 1];
    setTpActive(current);
}

tpScroll.addEventListener('scroll', updateTpActive, { passive: true });
document.getElementById('themePreviewModal').addEventListener('click', e => {
    const trigger = e.target.closest('[data-tp-target]');
    if (!trigger) return;
    e.preventDefault();
    const target = document.getElementById(trigger.dataset.tpTarget);
    const top = tpOffsetTop(target) - document.getElementById('tpHeader').offsetHeight - 12;
    tpScroll.scrollTo({ top, behavior: 'smooth' });
});

buildThemeRows();
labelThemeInputs();
document.addEventListener('ag:lang', labelThemeInputs);
initThemeValues();
renderContrast();
document.addEventListener('ag:lang', renderContrast);

// ---- preview-export.js ----
// Builds the standalone index.html shipped in the ZIP: same content as the live preview popup,
// styled by css/theme-variables.css and using the exported images/ files.

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const PREVIEW_EXPORT_CSS = `
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; font-size: 14px; line-height: 1.5; background: var(--color-bg); color: var(--color-text); }
a { color: inherit; text-decoration: none; }
h1, h2, h3, h4, p { margin: 0; }

:root {
  --on-primary: #fff; --on-secondary: #fff; --on-accent: #fff;
  --primary-dark: color-mix(in srgb, var(--color-primary) 85%, #000);
  --primary-text: color-mix(in srgb, var(--color-primary) 80%, #000);
  --primary-soft: color-mix(in srgb, var(--color-primary) 14%, var(--color-surface));
}
@supports (color: oklch(from red l c h)) {
  :root {
    --on-primary: oklch(from var(--color-primary) clamp(0, (l - 0.65) * -1000, 1) 0 0);
    --on-secondary: oklch(from var(--color-secondary) clamp(0, (l - 0.65) * -1000, 1) 0 0);
    --on-accent: oklch(from var(--color-accent) clamp(0, (l - 0.65) * -1000, 1) 0 0);
    --primary-dark: oklch(from var(--color-primary) calc(l - 0.06) c h);
    --primary-text: oklch(from var(--color-primary) min(l, 0.45) c h);
  }
}

.wrap { max-width: 768px; margin: 0 auto; padding: 20px; display: flex; flex-direction: column; gap: 20px; }
section, footer { scroll-margin-top: 90px; }
.card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 12px; box-shadow: 0 1px 2px rgb(0 0 0 / .05); }
.muted { color: var(--color-muted-foreground); }
.small { font-size: 12px; }
.tiny { font-size: 11px; }

.btn { display: inline-block; padding: 8px 16px; font-size: 12px; font-weight: 600; border-radius: 8px; border: 1px solid transparent; cursor: pointer; font-family: inherit; transition: background-color .15s; }
.btn-primary { background: var(--color-primary); color: var(--on-primary); }
.btn-primary:hover { background: var(--primary-dark); }
.btn-accent { background: var(--color-accent); color: var(--on-accent); }
.btn-outline { border-color: var(--color-primary); color: var(--primary-text); background: transparent; }
.btn-outline:hover { background: var(--primary-soft); }
.btn-light { background: var(--color-surface); color: var(--primary-text); }

header.site { position: sticky; top: 12px; z-index: 10; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.logo { display: flex; align-items: center; }
.logo img { height: 32px; max-width: 144px; width: auto; object-fit: contain; display: block; }
.logo.lg img { height: 48px; max-width: 224px; }
.nav { display: flex; gap: 4px; font-size: 12px; font-weight: 500; }
.nav a { padding: 6px 12px; border-radius: 8px; color: var(--color-muted-foreground); transition: background-color .15s, color .15s; }
.nav a:hover { background: var(--color-muted); color: var(--color-text); }
.nav a.active { background: var(--primary-soft); color: var(--primary-text); font-weight: 600; }
@media (max-width: 640px) { .nav { display: none; } }

.hero { padding: 24px; text-align: center; display: flex; flex-direction: column; gap: 12px; align-items: center; }
.badge { display: inline-block; font-size: 10px; font-weight: 700; padding: 2px 10px; border-radius: 999px; text-transform: uppercase; letter-spacing: .05em; background: var(--color-secondary); color: var(--on-secondary); }
.hero h1 { font-size: 24px; font-weight: 800; letter-spacing: -.02em; }
.hero p { max-width: 448px; font-size: 12px; }
.row { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; padding-top: 8px; }

.grid2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
@media (max-width: 640px) { .grid2 { grid-template-columns: 1fr; } }
.feature { padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.feature h3 { font-size: 14px; font-weight: 700; }
.icon-box { width: 28px; height: 28px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 12px; }
.bg-primary { background: var(--color-primary); color: var(--on-primary); }
.bg-secondary { background: var(--color-secondary); color: var(--on-secondary); }

#reviews { display: flex; flex-direction: column; gap: 20px; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; text-align: center; }
.stat { padding: 12px; background: var(--color-muted); border: 1px solid var(--color-border); border-radius: 12px; }
.stat b { display: block; font-size: 20px; font-weight: 800; color: var(--primary-text); }
.testimonial { padding: 20px; display: flex; gap: 12px; align-items: flex-start; }
.avatar { width: 40px; height: 40px; flex: none; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; background: var(--color-accent); color: var(--on-accent); }
.stars { color: var(--color-accent); font-size: 12px; }

.cta { padding: 20px; border-radius: 12px; background: var(--color-primary); color: var(--on-primary); display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.cta h2 { font-size: 16px; font-weight: 700; }
.cta p { font-size: 12px; opacity: .8; }

.contact { padding: 20px; display: flex; flex-direction: column; gap: 12px; }
.contact h2 { font-size: 16px; font-weight: 700; }
form { display: flex; flex-direction: column; gap: 12px; }
label { display: block; font-size: 12px; font-weight: 500; }
label.check { display: inline-flex; align-items: center; gap: 8px; color: var(--color-muted-foreground); font-weight: 400; }
input[type=text], input[type=email], select, textarea { display: block; width: 100%; margin-top: 4px; padding: 8px 12px; font: inherit; font-size: 12px; color: inherit; background: var(--color-surface); border: 1px solid var(--color-input); border-radius: 8px; }
input[type=text]:focus, input[type=email]:focus, select:focus, textarea:focus { outline: none; border-color: color-mix(in srgb, var(--color-primary) 55%, var(--color-input)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 15%, transparent); }
input[type=checkbox] { accent-color: var(--color-primary); }
.cols { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
@media (max-width: 640px) { .cols { grid-template-columns: 1fr; } }

footer.site { padding: 20px; background: var(--color-muted); border: 1px solid var(--color-border); border-radius: 12px; display: flex; flex-direction: column; gap: 16px; }
.fgrid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 16px; }
@media (max-width: 640px) { .fgrid { grid-template-columns: 1fr 1fr; } .fgrid > :first-child { grid-column: span 2; } }
.fbrand { display: flex; flex-direction: column; gap: 8px; }
.fbrand p { max-width: 320px; font-size: 12px; }
.social { display: flex; gap: 8px; padding-top: 4px; }
.social a { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; background: var(--color-primary); color: var(--on-primary); transition: background-color .15s; }
.social a:hover { background: var(--primary-dark); }
.fcol { display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--color-muted-foreground); }
.fcol h4 { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--primary-text); }
.fbottom { padding-top: 12px; border-top: 1px solid var(--color-border); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; font-size: 11px; color: var(--color-muted-foreground); }
.fbottom span:last-child { display: flex; gap: 12px; }
`;

function buildPreviewHTML(appName) {
    const name = escapeHtml(appName);
    const logo = (cls) => `<a href="#home" class="logo${cls}"><img src="images/logo.png" alt="${name}"></a>`;

    return `<!DOCTYPE html>
<html lang="${ToolUI.i18n.lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${name}</title>
<link rel="icon" type="image/png" sizes="32x32" href="images/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="images/favicon-16x16.png">
<link rel="apple-touch-icon" href="images/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="stylesheet" href="css/theme-variables.css">
<style>${PREVIEW_EXPORT_CSS}</style>
</head>
<body>
<div class="wrap">

  <header class="site card" id="siteHeader">
    ${logo('')}
    <nav class="nav">
      <a href="#home" class="active" aria-current="page">${ToolUI.t('pv.nav.home')}</a><a href="#features">${ToolUI.t('pv.nav.features')}</a><a href="#reviews">${ToolUI.t('pv.nav.reviews')}</a><a href="#contact">${ToolUI.t('pv.nav.contact')}</a>
    </nav>
    <a href="#contact" class="btn btn-primary">${ToolUI.t('pv.login')}</a>
  </header>

  <section id="home" class="hero card">
    <span class="badge">System Design 2026</span>
    <h1>${ToolUI.t('pv.hero.title')}</h1>
    <p class="muted">${ToolUI.t('pv.hero.desc')}</p>
    <div class="row">
      <a href="#contact" class="btn btn-primary">${ToolUI.t('pv.hero.cta1')}</a>
      <a href="#features" class="btn btn-outline">${ToolUI.t('pv.hero.cta2')}</a>
    </div>
  </section>

  <section id="features" class="grid2">
    <div class="card feature">
      <div class="icon-box bg-primary"><i class="fa-solid fa-cubes"></i></div>
      <h3>UI Components</h3>
      <p class="small muted">${ToolUI.t('pv.feat1')}</p>
    </div>
    <div class="card feature">
      <div class="icon-box bg-secondary"><i class="fa-solid fa-code"></i></div>
      <h3>Clean CSS Outputs</h3>
      <p class="small muted">${ToolUI.t('pv.feat2')}</p>
    </div>
  </section>

  <section id="reviews">
    <div class="stats">
      <div class="stat"><b>12K+</b><span class="tiny muted">${ToolUI.t('pv.stat.users')}</span></div>
      <div class="stat"><b>99.9%</b><span class="tiny muted">Uptime</span></div>
      <div class="stat"><b>4.9/5</b><span class="tiny muted">${ToolUI.t('pv.stat.rating')}</span></div>
    </div>
    <div class="card testimonial">
      <div class="avatar">NA</div>
      <div>
        <div class="stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
        <p>${ToolUI.t('pv.quote')}</p>
        <p class="tiny muted">${ToolUI.t('pv.author')} ${name}</p>
      </div>
    </div>
  </section>

  <div class="cta">
    <div>
      <h2>${ToolUI.t('pv.cta.title')}</h2>
      <p>${ToolUI.t('pv.cta.desc')}</p>
    </div>
    <a href="#contact" class="btn btn-light">${ToolUI.t('pv.cta.btn')}</a>
  </div>

  <section id="contact" class="card contact">
    <div>
      <h2>${ToolUI.t('pv.contact.title')}</h2>
      <p class="small muted">${ToolUI.t('pv.contact.desc')}</p>
    </div>
    <form onsubmit="return false">
      <div class="cols">
        <label>${ToolUI.t('pv.f.name')}<input type="text" placeholder="${ToolUI.t('pv.f.name_ph')}"></label>
        <label>Email<input type="email" placeholder="${ToolUI.t('pv.f.email_ph')}"></label>
      </div>
      <label>${ToolUI.t('pv.f.subject')}
        <select><option>${ToolUI.t('pv.opt1')}</option><option>${ToolUI.t('pv.opt2')}</option><option>${ToolUI.t('pv.opt3')}</option></select>
      </label>
      <label>${ToolUI.t('pv.f.message')}<textarea rows="3" placeholder="${ToolUI.t('pv.f.message_ph')}"></textarea></label>
      <label class="check"><input type="checkbox" checked> ${ToolUI.t('pv.f.consent')}</label>
      <div><button type="submit" class="btn btn-primary"><i class="fa-solid fa-paper-plane"></i> ${ToolUI.t('pv.f.send')}</button></div>
    </form>
  </section>

  <footer class="site">
    <div class="fgrid">
      <div class="fbrand">
        ${logo(' lg')}
        <p class="muted">${ToolUI.t('pv.foot.desc')}</p>
        <div class="social">
          <a href="#" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" title="Twitter"><i class="fa-brands fa-twitter"></i></a>
          <a href="#" title="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
          <a href="#" title="YouTube"><i class="fa-brands fa-youtube"></i></a>
        </div>
      </div>
      <div class="fcol">
        <h4>${ToolUI.t('pv.foot.products')}</h4>
        <a href="#features">${ToolUI.t('pv.nav.features')}</a><a href="#">${ToolUI.t('pv.foot.pricing')}</a><a href="#">${ToolUI.t('pv.foot.integrations')}</a>
      </div>
      <div class="fcol">
        <h4>${ToolUI.t('pv.foot.company')}</h4>
        <a href="#">${ToolUI.t('pv.foot.about')}</a><a href="#">Blog</a><a href="#contact">${ToolUI.t('pv.nav.contact')}</a>
      </div>
    </div>
    <div class="fbottom">
      <span>© 2026 ${name}. All rights reserved.</span>
      <span><a href="#">${ToolUI.t('pv.foot.terms')}</a><a href="#">${ToolUI.t('pv.foot.privacy')}</a></span>
    </div>
  </footer>

</div>
<script>
  const links = Array.from(document.querySelectorAll('.nav a'));
  const header = document.getElementById('siteHeader');
  function updateActive() {
    const probe = window.scrollY + header.offsetHeight + 40;
    let current = links[0];
    links.forEach(a => {
      const el = document.querySelector(a.hash);
      if (el && el.getBoundingClientRect().top + window.scrollY <= probe) current = a;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = links[links.length - 1];
    links.forEach(a => {
      a.classList.toggle('active', a === current);
      if (a === current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
<\/script>
</body>
</html>
`;
}

// ---- brand-pages.js ----
// Builds preview.html (logo test sheet) and presentation.html (brand deck) for the ZIP.
// Both reuse images already in the ZIP (images/*) and derive variants with CSS filters.

const BP_IMG = {
    logo: 'images/logo.png',
    icon: 'images/icon.png',
    favicon: 'images/favicon-16x16.png',
    appIcon: 'images/appstore-1024x1024.png'
};

const BP_FILTER = { mono: 'filter:brightness(0)', white: 'filter:brightness(0) invert(1)', gray: 'filter:grayscale(1)' };

const BP_BASE_CSS = `
:root{--ink:#1b1b1b;--muted:#6d6d6d;--line:#e4e4e0;--paper:#fafaf8;--brand:var(--color-primary);--brand-dark:color-mix(in srgb,var(--color-primary) 30%,#0a0a0a)}
*{box-sizing:border-box}body{margin:0;font:14px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:var(--ink)}
img{object-fit:contain}
`;

const BP_PREVIEW_CSS = BP_BASE_CSS + `
body{background:var(--paper)}
header{padding:20px 24px;border-bottom:1px solid var(--line);background:#fff}h1{margin:0 0 4px;font-size:20px}
h2{font-size:17px;margin:28px 0 10px}h3{font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:18px 0 8px}
.wrap{padding:0 24px 40px;max-width:1400px}.row{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end}.row>.cell{flex:0 0 auto;max-width:100%}
.cell{display:flex;flex-direction:column;align-items:center;gap:6px}.cap{font-size:11px;color:var(--muted);text-align:center}
.tile{display:flex;align-items:center;justify-content:center;border-radius:10px;border:1px solid var(--line);overflow:hidden}
.concept{border-top:2px solid var(--ink);margin-top:34px}
.pix canvas{image-rendering:pixelated;image-rendering:crisp-edges;border:1px solid var(--line);background:#fff}
.tab{width:260px;height:38px;background:#dfe1e5;border-radius:10px 10px 0 0;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:12px;color:#333}
.tab img{width:16px;height:16px}
.phone{width:250px;padding:18px;border-radius:28px;background:linear-gradient(160deg,#3a4a5e,#1d2733);display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.app{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:9px;color:#fff}
.app .ico{width:46px;height:46px;border-radius:11px;background:rgba(255,255,255,.18);overflow:hidden}
.app .ico img{width:100%;height:100%}
.nav{width:520px;max-width:100%;height:64px;background:#fff;border:1px solid var(--line);border-radius:8px;display:flex;align-items:center;padding:0 18px;gap:26px;font-size:13px;color:#444}
.nav .sp{flex:1}.nav .btn{background:var(--brand);color:#fff;padding:7px 12px;border-radius:6px}
.card{width:336px;height:192px;border-radius:6px;box-shadow:0 6px 24px rgba(0,0,0,.15);background:#fff;padding:22px;display:flex;flex-direction:column;justify-content:space-between}
.card .t{font-size:11px;color:#444;line-height:1.5}
.avatar{width:96px;height:96px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;border:1px solid var(--line);background:#fff}
`;

const BP_PREVIEW_JS = `
document.querySelectorAll('canvas[data-src]').forEach(c=>{
  const img=new Image(); const n=+c.dataset.n, k=+c.dataset.k; c.width=n*k; c.height=n*k;
  img.onload=()=>{const t=document.createElement('canvas'); t.width=n; t.height=n; const x=t.getContext('2d');
    x.fillStyle=c.dataset.bg; x.fillRect(0,0,n,n);
    const r=Math.min(n/img.width,n/img.height)*0.9, w=img.width*r, h=img.height*r; x.drawImage(img,(n-w)/2,(n-h)/2,w,h);
    const g=c.getContext('2d'); g.imageSmoothingEnabled=false; g.drawImage(t,0,0,n*k,n*k);};
  img.src=c.dataset.src;});
`;

function bpImg(src, h, filter, extra) {
    return `<img src="${src}" alt="" style="height:${h}px;${extra || ''}${filter || ''}">`;
}

// Tile sized to its content: width follows the asset's aspect ratio
function bpTile(src, ratio, h, bg, filter, cap, opts) {
    const o = opts || {};
    const pad = o.pad == null ? 15 : o.pad;
    const w = Math.round(h * ratio) + pad * 2;
    const img = bpImg(src, h, filter, o.imgStyle);
    return `<div class="cell"><div class="tile" style="width:${w}px;height:${h + pad * 2}px;background:${bg};">${img}</div><div class="cap">${cap}</div></div>`;
}

function bpFixedTile(src, h, bg, filter, cap, tileH) {
    return `<div class="cell"><div class="tile" style="width:220px;height:${tileH || 120}px;background:${bg};">${bpImg(src, h, filter, 'max-width:200px;')}</div><div class="cap">${cap}</div></div>`;
}

function bpAssetSection(title, src, ratio, contexts) {
    const ladder = [16, 20, 24, 32, 48, 64, 96, 128, 256]
        .map(h => bpTile(src, ratio, h, '#fff', '', h + 'px', { pad: 8 })).join('\n');
    const pixel = [[16, 8], [32, 4], [48, 3]]
        .map(([n, k]) => ['#ffffff', '#111111']
            .map(bg => `<div class="cell"><canvas data-src="${src}" data-n="${n}" data-k="${k}" data-bg="${bg}"></canvas><div class="cap">${n}px on ${bg}</div></div>`).join('\n')).join('\n');
    const backgrounds = [
        ['#ffffff', '', 'white'],
        ['#f1f1ee', '', 'light grey'],
        ['#111111', BP_FILTER.white, 'black'],
        ['#111111', '', 'black (original colours)'],
        ['var(--brand)', '', 'brand colour'],
        ['var(--brand)', BP_FILTER.white, 'brand (white)'],
        ['radial-gradient(circle at 30% 30%,#e7b889,#8a5a3c 45%,#2d3b2f 80%)', '', 'photo-like'],
        ['repeating-linear-gradient(45deg,#e9e4da 0 10px,#d4cbbd 10px 20px)', '', 'pattern']
    ].map(([bg, f, cap]) => bpFixedTile(src, 72, bg, f, cap)).join('\n');
    const treatments = [
        ['#fff', '', 'original', 96],
        ['#fff', BP_FILTER.gray, 'greyscale', 96],
        ['#fff', BP_FILTER.mono, 'one-colour black', 96],
        ['#111', BP_FILTER.white, 'one-colour white', 96],
        ['#fff', 'filter:blur(2px)', 'squint (blur 2px)', 96],
        ['#fff', 'filter:blur(1px)', 'squint small (blur 1px @48)', 48],
        ['#fff', 'transform:scaleX(-1)', 'mirrored', 96],
        ['#fff', 'transform:rotate(180deg)', 'rotated 180°', 96]
    ].map(([bg, f, cap, h]) => bpFixedTile(src, h, bg, f, cap, 140)).join('\n');

    return `<section class="concept"><h2>${title}</h2>
<h3>Scale ladder (height in px)</h3><div class="row">${ladder}</div>
<h3>Pixel test — rendered at 16 / 32 / 48 px, enlarged</h3><div class="row pix">${pixel}</div>
<h3>Backgrounds</h3><div class="row">${backgrounds}</div>
<h3>Treatments</h3><div class="row">${treatments}</div>
<h3>Contexts</h3><div class="row">${contexts}</div></section>`;
}

function buildLogoTestHTML(appName, logoRatio) {
    const name = escapeHtml(appName);
    const L = BP_IMG.logo, I = BP_IMG.icon;

    const side = (h, filter, bg, cap, pad) => bpTile(I, 1, h, bg, filter, 'icon', { pad }) + bpTile(L, logoRatio, h, bg, filter, 'logo', { pad });
    const sideBySide = `<section><h2>Side by side</h2>
<h3>96 px</h3><div class="row">${side(96, '', '#fff', '', 15)}</div>
<h3>32 px</h3><div class="row">${side(32, '', '#fff', '', 15)}</div>
<h3>one-colour</h3><div class="row">${side(64, BP_FILTER.mono, '#fff', '', 15)}</div>
<h3>reversed</h3><div class="row">${side(64, BP_FILTER.white, '#111', '', 15)}</div></section>`;

    const iconContexts = `
<div class="cell"><div class="tab"><img src="${BP_IMG.favicon}" alt=""><span>${name} — Home</span><span style="margin-left:auto">✕</span></div><div class="cap">browser tab (16 px favicon)</div></div>
<div class="cell"><div class="phone">${'<div class="app"><div class="ico"></div>app</div>'.repeat(6)}<div class="app"><div class="ico"><img src="${BP_IMG.appIcon}" alt=""></div>${name}</div>${'<div class="app"><div class="ico"></div>app</div>'.repeat(5)}</div><div class="cap">app icon on home screen</div></div>
<div class="cell"><div class="avatar"><img src="${I}" alt="" style="height:58px;max-width:70px"></div><div class="cap">avatar circle crop</div></div>`;

    const logoContexts = `
<div class="cell"><div class="nav"><img src="${L}" alt="" style="height:30px;max-width:180px"><span class="sp"></span><span>Product</span><span>Pricing</span><span>About</span><span class="btn">Sign up</span></div><div class="cap">website header</div></div>
<div class="cell"><div class="card"><img src="${L}" alt="" style="height:40px;max-width:160px;align-self:flex-start"><div class="t"><b>Alex Morgan</b><br>Founder<br>alex@example.com · +00 000 000 000</div></div><div class="cap">business card (3.5 × 2 in)</div></div>`;

    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${name}</title><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="css/theme-variables.css">
<style>${BP_PREVIEW_CSS}</style></head><body><header><h1>${name}</h1><div class="cap" style="text-align:left">icon + logo · brand colour from css/theme-variables.css</div></header><div class="wrap">
${sideBySide}
${bpAssetSection('icon', I, 1, iconContexts)}
${bpAssetSection('logo', L, logoRatio, logoContexts)}
</div><script>${BP_PREVIEW_JS}<\/script></body></html>
`;
}

const BP_DECK_CSS = BP_BASE_CSS + `
body{background:#dcdcd6;font-size:15px;line-height:1.5}
.slide{width:1280px;min-height:720px;margin:28px auto;background:#fff;box-shadow:0 8px 30px rgba(0,0,0,.12);padding:56px 64px 70px;position:relative;overflow:hidden}
.slide h1{font-size:44px;margin:0 0 8px;letter-spacing:-.02em}.slide h2{font-size:30px;margin:0 0 6px;letter-spacing:-.01em}
.kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:14px}
.idea{font-size:22px;max-width:900px;margin:6px 0 18px}.muted{color:var(--muted)}
.foot{position:absolute;left:64px;right:64px;bottom:24px;display:flex;justify-content:space-between;font-size:12px;color:var(--muted)}
.hero{display:grid;grid-template-columns:1.3fr 1fr;gap:40px;align-items:center}
.stage{height:420px;background:var(--paper);border-radius:14px;display:flex;align-items:center;justify-content:center}
.stage img{max-width:70%;max-height:62%}
.sizes{display:flex;gap:18px;align-items:flex-end;margin-top:18px}.sizes div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:var(--muted)}
.rev{background:#161616;border-radius:10px;padding:18px 22px;display:inline-flex;margin-top:14px}
.mock{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:10px}
.m{height:270px;border-radius:12px;overflow:hidden;position:relative;display:flex;align-items:center;justify-content:center}
.m .lbl{position:absolute;left:12px;bottom:10px;font-size:11px;color:rgba(0,0,0,.6);background:rgba(255,255,255,.75);padding:2px 8px;border-radius:20px}
.bc{width:250px;height:143px;background:#fff;border-radius:5px;box-shadow:0 10px 26px rgba(0,0,0,.22);padding:16px;display:flex;flex-direction:column;justify-content:space-between;transform:translate(-50px,-38px) rotate(-4deg)}
.bc2{position:absolute;width:250px;height:143px;border-radius:5px;transform:translate(70px,52px) rotate(6deg);box-shadow:0 10px 26px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;background:var(--brand-dark)}
.bc .t{font-size:9px;line-height:1.5;color:#333}
.phone{width:150px;height:224px;margin-bottom:14px;border-radius:24px;background:#10151c;padding:9px;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.screen{width:100%;height:100%;border-radius:16px;background:linear-gradient(170deg,#e9edf1,#cfd7df);display:grid;grid-template-columns:repeat(3,1fr);gap:9px;padding:16px 10px;align-content:start}
.ai{width:32px;height:32px;border-radius:8px;background:rgba(0,0,0,.08);justify-self:center;overflow:hidden}.ai img{width:100%;height:100%}
.bigapp{display:flex;flex-direction:column;align-items:center;gap:10px;font-size:12px;font-weight:600;color:#333;margin-left:30px}
.bigapp .bi{width:108px;height:108px;border-radius:25px;overflow:hidden;box-shadow:0 12px 26px rgba(0,0,0,.2)}.bigapp .bi img{width:100%;height:100%}
.web{width:340px;height:210px;background:#fff;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.15);overflow:hidden}
.web .bar{height:22px;background:#eceff2;display:flex;gap:5px;align-items:center;padding:0 8px}.web .bar i{width:7px;height:7px;border-radius:50%;background:#c9ced4}
.web .nav{height:44px;display:flex;align-items:center;padding:0 16px;gap:14px;font-size:9px;color:#666;border-bottom:1px solid #eee}
.web .hero2{padding:18px 16px}.web .hero2 b{display:block;font-size:17px;line-height:1.2;margin-bottom:8px}.web .hero2 span{display:block;height:6px;background:#eee;border-radius:3px;margin:5px 0;width:80%}
.social{width:300px;background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.14);overflow:hidden}
.social .cover{height:70px;background:var(--brand-dark)}.social .av{width:74px;height:74px;border-radius:50%;background:#fff;border:4px solid #fff;margin:-38px 0 0 16px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.12);overflow:hidden}
.social .meta{padding:8px 16px 16px;font-size:11px;color:#555}.social .meta b{font-size:14px;color:#111;display:block}
.sticker{width:250px;height:170px;background:linear-gradient(135deg,#9aa0a6,#6b7177);border-radius:12px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,0,0,.25)}
.sticker .s{width:100px;height:100px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.tabbar{width:340px;background:#dfe1e5;border-radius:10px;padding:8px 8px 0}
.tab{width:230px;height:36px;background:#fff;border-radius:10px 10px 0 0;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:11px;color:#333}
.addr{height:40px;background:#fff;display:flex;align-items:center;padding:0 12px;font-size:10px;color:#777;border-top:1px solid #eee}
.cmp{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:20px}.cmp .c{background:var(--paper);border-radius:12px;padding:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-size:12px;color:var(--muted)}
.cmp .c.dark{background:#161616}.cmp .c.dark span{color:#aaa}
.cmp img{max-height:90px;max-width:80%}
`;

function buildPresentationHTML(appName, dateStr) {
    const name = escapeHtml(appName);
    const L = BP_IMG.logo, I = BP_IMG.icon;
    const foot = n => `<div class="foot"><span>${name} — brand assets</span><span>${n}</span></div>`;

    const sizes = [16, 24, 32, 64].map(h => `<div><img src="${I}" alt="" style="height:${h}px">${h}px</div>`).join('');

    const cmpCell = (src, filter, cap, dark) =>
        `<div class="c${dark ? ' dark' : ''}"><img src="${src}" alt="" style="${filter || ''}"><span>${cap}</span></div>`;
    const variants = (src) =>
        cmpCell(src, '', 'original') +
        cmpCell(src, BP_FILTER.gray, 'greyscale') +
        cmpCell(src, BP_FILTER.mono, 'one-colour black') +
        cmpCell(src, BP_FILTER.white, 'reversed', true);

    const mock = `<div class="mock">
<div class="m" style="background:#e4e8ec"><div class="web"><div class="bar"><i></i><i></i><i></i></div><div class="nav"><img src="${L}" alt="" style="max-height:20px;max-width:110px"><span style="flex:1"></span><span>Product</span><span>Pricing</span><span>About</span></div><div class="hero2"><b>One headline. Every message.</b><span></span><span style="width:60%"></span></div></div><span class="lbl">Website</span></div>
<div class="m" style="background:#eceff1"><div class="tabbar"><div class="tab"><img src="${BP_IMG.favicon}" alt="" style="width:16px;height:16px">${name} — Home<span style="margin-left:auto">✕</span></div><div class="addr">https://example.com</div></div><span class="lbl">Browser tab</span></div>
<div class="m" style="background:#eef0f2"><div class="phone"><div class="screen">${'<div class="ai"></div>'.repeat(4)}<div class="ai"><img src="${BP_IMG.appIcon}" alt=""></div>${'<div class="ai"></div>'.repeat(7)}</div></div><div class="bigapp"><div class="bi"><img src="${BP_IMG.appIcon}" alt=""></div>${name}</div><span class="lbl">App icon</span></div>
<div class="m" style="background:#e9e9ef"><div class="social"><div class="cover"></div><div class="av"><img src="${I}" alt="" style="max-height:42px;max-width:50px"></div><div class="meta"><b>${name}</b>@brand · Short tagline goes here.</div></div><span class="lbl">Social profile</span></div>
<div class="m" style="background:#e1e3e6"><div class="sticker"><div class="s"><img src="${I}" alt="" style="max-height:58px;max-width:66px"></div></div><span class="lbl">Laptop sticker</span></div>
<div class="m" style="background:#d9d4cb"><div class="bc"><img src="${L}" alt="" style="max-height:34px;max-width:170px;align-self:flex-start"><div class="t"><b>Alex Morgan</b><br>Founder<br>alex@example.com</div></div><div class="bc2"><img src="${I}" alt="" style="max-height:60px;max-width:120px;${BP_FILTER.white}"></div><span class="lbl">Business cards</span></div>
</div>`;

    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${name} — brand assets</title>
<link rel="stylesheet" href="css/theme-variables.css">
<style>${BP_DECK_CSS}</style></head><body>
<section class="slide"><div class="kicker">Brand assets</div><h1>${name}</h1><p class="idea muted">Brand identity overview · ${escapeHtml(dateStr)}</p>
<img src="${L}" alt="" style="max-height:120px;max-width:520px;margin-top:110px;display:block">${foot(1)}</section>
<section class="slide"><div class="kicker">Logo</div><h2>${name}</h2>
<div class="hero"><div class="stage"><img src="${L}" alt=""></div>
<div><div class="sizes">${sizes}</div><div class="rev"><img src="${L}" alt="" style="max-height:44px;max-width:300px;${BP_FILTER.white}"></div></div></div>${foot(2)}</section>
<section class="slide"><div class="kicker">Variations</div><h2>Logo and icon treatments</h2>
<div class="cmp">${variants(L)}${variants(I)}</div>${foot(3)}</section>
<section class="slide"><div class="kicker">In use</div><h2>${name}</h2>${mock}${foot(4)}</section>
</body></html>
`;
}

// ---- session.js ----
// Remembers the user's settings (never the image) in localStorage and restores them on the next visit.
// Also warns before leaving the page while there are changes that were not downloaded.

const SESSION_KEY = 'ba_session';
const IDB_NAME = 'ba_images';
const IDB_STORE = 'source';
const IDB_MAX_BYTES = 25 * 1024 * 1024;
let sessionSaving = true;
let sessionTimer = 0;

// ---------- Source image in IndexedDB (stays on this device; cleared with "Clear saved data") ----------
function idbOpen() {
    return new Promise((resolve) => {
        try {
            const req = indexedDB.open(IDB_NAME, 1);
            req.onupgradeneeded = () => req.result.createObjectStore(IDB_STORE);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
            req.onblocked = () => resolve(null);
        } catch (e) { resolve(null); }
    });
}

async function idbRun(mode, fn) {
    const db = await idbOpen();
    if (!db) return null;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(IDB_STORE, mode);
            const req = fn(tx.objectStore(IDB_STORE));
            tx.oncomplete = () => { db.close(); resolve(req && 'result' in req ? req.result : true); };
            tx.onerror = tx.onabort = () => { db.close(); resolve(null); };
        } catch (e) { db.close(); resolve(null); }
    });
}

function persistSource(file, opts = {}) {
    if (!sessionSaving || file.size > IDB_MAX_BYTES) return Promise.resolve(null);
    return idbRun('readwrite', store => store.put({ blob: file, name: file.name, type: file.type }, 'source'));
}

function clearStoredSource() {
    return idbRun('readwrite', store => store.clear());
}

function collectSession() {
    const themeValuesCopy = {};
    THEME_TOKENS.forEach(t => { themeValuesCopy[t.key] = themeValues[t.key]; });
    return {
        v: 1,
        appName: appNameInput.value,
        appShortName: appShortNameInput.value,
        platforms: Object.fromEntries(PLATFORM_SETS.map(key => [key, document.getElementById('platform-' + key).checked])),
        maskShape,
        iconBg,
        bgRemoval: { ...bgRemoval },
        squareOptions: JSON.parse(JSON.stringify(squareOptions)),
        theme: { values: themeValuesCopy, styleIndex: themeStyleIndex, locks: { ...themeLocks } },
        adaptive: { bgColor: adaptive.bgColor, bgTouched: adaptive.bgTouched, mono: adaptive.mono },
        hasSource: !!sourceImage,
        mode: currentMode,
        crops: Object.fromEntries(['logo', 'icon', 'favicon'].map(m => [m, {
            data: (m === currentMode && sourceImage ? naturalCropData() : null) || cropNatural[m],
            applied: !!appliedModes[m]
        }]))
    };
}

function saveSession() {
    if (!sessionSaving) return;
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(collectSession())); } catch (e) { /* storage unavailable */ }
}

function scheduleSessionSave() {
    clearTimeout(sessionTimer);
    sessionTimer = setTimeout(saveSession, 400);
}

const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);

function restoreSession() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { /* unavailable or corrupt */ }
    if (!data || data.v !== 1) return null;

    const setText = (input, value) => {
        if (typeof value !== 'string') return;
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    setText(appNameInput, data.appName);
    setText(appShortNameInput, data.appShortName);

    PLATFORM_SETS.forEach(key => {
        if (data.platforms && typeof data.platforms[key] === 'boolean') {
            const box = document.getElementById('platform-' + key);
            box.checked = data.platforms[key];
            box.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });

    if (data.maskShape in MASK_RADIUS) setMaskShape(data.maskShape);
    if (isHex(data.iconBg)) setIconBg(data.iconBg.toLowerCase());

    ['logo', 'icon', 'favicon'].forEach(mode => {
        const v = data.bgRemoval && data.bgRemoval[mode];
        if (v === 'all' || v === 'outer') bgRemoval[mode] = v;
    });
    removeAllWhiteInput.checked = bgRemoval[currentMode] === 'all';

    ['icon', 'favicon'].forEach(mode => {
        const o = data.squareOptions && data.squareOptions[mode];
        if (!o) return;
        if (o.aspect === 'free' || o.aspect === 'square') squareOptions[mode].aspect = o.aspect;
        const pad = parseInt(o.padding, 10);
        if (pad >= 0 && pad <= 40) squareOptions[mode].padding = pad;
    });

    if (data.theme && data.theme.values) {
        THEME_TOKENS.forEach(t => { if (isHex(data.theme.values[t.key])) setThemeValue(t.key, data.theme.values[t.key].toLowerCase()); });
        PIN_ROLES.forEach(role => { if (data.theme.locks && data.theme.locks[role] === true) themeLocks[role] = true; });
        const idx = parseInt(data.theme.styleIndex, 10);
        if (idx >= 0 && idx < THEME_STYLES.length) themeStyleIndex = idx;
        refreshThemePreview();
    }

    if (data.adaptive) {
        if (isHex(data.adaptive.bgColor) && data.adaptive.bgTouched === true) { adaptive.bgColor = data.adaptive.bgColor.toLowerCase(); adaptive.bgTouched = true; }
        if (data.adaptive.mono === true) adaptive.mono = true;
        updateAdaptiveControls();
        refreshAdaptive();
    }

    // Restoring is not a user change
    dirty = false;
    exportedOnce = false;
    updateStepper();
    updateDownloadState();
    return data;
}

const validCrop = (c) => c && c.data && ['x', 'y', 'width', 'height'].every(k => Number.isFinite(c.data[k]));

// Bring back the saved image, each tab's crop and the tabs that had been applied
async function restoreSource(data) {
    if (!data || !data.hasSource) return;
    const rec = await idbRun('readonly', store => store.get('source'));
    if (!rec || !(rec.blob instanceof Blob)) return;
    const file = new File([rec.blob], rec.name || 'image', { type: rec.type || rec.blob.type });
    await new Promise(resolve => handleFileSelect(file, { restoring: true, onLoaded: resolve }));

    const goTo = async (mode, crop) => {
        if (currentMode !== mode) switchCropMode(mode);
        if (!(await whenCropperReady())) return false;
        if (validCrop(crop)) cropper.setData(crop.data);
        return true;
    };
    for (const mode of ['logo', 'icon', 'favicon']) {
        const crop = data.crops && data.crops[mode];
        if (!validCrop(crop)) continue;
        if (await goTo(mode, crop) && crop.applied) applyCurrentCrop({ silent: true });
    }
    const last = ['logo', 'icon', 'favicon'].includes(data.mode) ? data.mode : 'logo';
    await goTo(last, data.crops && data.crops[last]);
    track('session_restored');

    dirty = false;
    exportedOnce = false;
    updateStepper();
    updateDownloadState();
}

['input', 'change', 'click'].forEach(type => document.addEventListener(type, scheduleSessionSave, true));

document.getElementById('clearSession').addEventListener('click', (e) => {
    e.preventDefault();
    sessionSaving = false;
    dirty = false;
    try { localStorage.removeItem(SESSION_KEY); } catch (err) { /* storage unavailable */ }
    clearStoredSource().then(() => location.reload());
});

window.addEventListener('beforeunload', (e) => {
    if (!dirty) return;
    e.preventDefault();
    e.returnValue = '';
});

document.addEventListener('DOMContentLoaded', () => { restoreSource(restoreSession()); });

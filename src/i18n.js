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
        's2.ratio': 'Crop ratio:',
        's2.free': 'Free',
        's2.padding': 'Padding:',
        's2.img_alt': 'Source image for cropping',
        's2.rotate_left': 'Rotate left',
        's2.rotate_right': 'Rotate right',
        's2.apply': 'Apply this crop',
        'a1.label': 'Mask preview:',
        'a1.none': 'Off',
        'a1.ios': 'iOS',
        'a1.circle': 'Circle',
        'a1.rounded': 'Rounded',
        'a1.hint': 'Dimmed areas are cut off by the mask.',

        's3.change_style': 'Change style',
        's3.swatches': 'Colors from logo (click to set as Primary):',
        's3.preview': 'Preview',
        's3.download': 'Download theme-variables.css',

        's4.title': 'Result Preview',
        's4.download': 'Download (.ZIP)',
        's4.logo': '1. Logo (Free crop)',
        's4.icon': '2. App Icon (1:1 ratio)',
        's4.extra': 'Additional icon sets',
        's4.extra_hint': 'Rendered from the App Icon crop and added to the ZIP under icons/.',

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
        's2.ratio': 'Tỷ lệ cắt:',
        's2.free': 'Tự Do',
        's2.padding': 'Khoảng cách viền:',
        's2.img_alt': 'Ảnh gốc để cắt',
        's2.rotate_left': 'Xoay trái',
        's2.rotate_right': 'Xoay phải',
        's2.apply': 'Áp dụng vùng cắt này',
        'a1.label': 'Xem thử mask:',
        'a1.none': 'Tắt',
        'a1.ios': 'iOS',
        'a1.circle': 'Tròn',
        'a1.rounded': 'Bo góc',
        'a1.hint': 'Vùng bị làm mờ sẽ bị mask cắt mất.',

        's3.change_style': 'Đổi phong cách',
        's3.swatches': 'Màu trích từ logo (bấm để đặt làm Primary):',
        's3.preview': 'Xem trước',
        's3.download': 'Tải theme-variables.css',

        's4.title': 'Xem Trước Kết Quả',
        's4.download': 'Tải Về (.ZIP)',
        's4.logo': '1. Logo (Cắt tự do)',
        's4.icon': '2. App Icon (Tỷ lệ 1:1)',
        's4.extra': 'Bộ icon bổ sung',
        's4.extra_hint': 'Tạo từ vùng cắt App Icon và thêm vào file ZIP trong thư mục icons/.',

        'token.primary': 'Primary (Chính)',
        'token.secondary': 'Secondary (Phụ)',
        'token.accent': 'Accent (Nhấn)',
        'token.bg': 'Background (Nền)',
        'token.surface': 'Surface / Card',
        'token.text': 'Text (Chữ)',
        'token.muted': 'Muted (Nền nhạt)',
        'token.muted-foreground': 'Muted Foreground',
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

/**
 * Every visible string of the page, per locale. The HTML ships the English
 * text so the page reads fine without JavaScript; `data-i18n` keys point here.
 * Product facts come from the app switcher catalog in shared-next and the
 * README of each product repo; keep them in step when a product changes.
 */

export const LOCALES = ["en", "vi", "zh-CN"] as const;
export type Locale = (typeof LOCALES)[number];

const en = {
	"meta.title": "hoandat · One account, a universe of apps",
	"meta.description":
		"hoandat is a growing family of apps that share one account. Sign in once with Google, GitHub or Apple, and every new app opens with the same key.",

	"nav.skip": "Skip to the apps",
	"nav.main": "Main",
	"nav.apps": "Apps",
	"nav.account": "Account",
	"nav.signin": "Sign in",
	"nav.home": "hoandat home",

	"guide.name": "Nav · your guide bot",
	"guide.0":
		"Hi, I'm Nav. Scroll and I'll fly you past the apps live today. The route keeps growing.",
	"guide.1": "First stop, Chat. Every message stays searchable, bots included.",
	"guide.2":
		"Knowledge Base keeps texts on infrastructure and software engineering in English and Vietnamese. Read it, search it or ask AI.",
	"guide.3":
		"Here is the key. One sign-in opens every app, including the ones still being built.",
	"route.label": "Route",
	"route.0": "Launch",
	"route.1": "Chat",
	"route.2": "Knowledge Base",
	"route.3": "The key",
	"route.4": "More apps",

	"hero.title": "One account. A universe of apps.",
	"hero.apps.label": "Apps to start with",
	"hero.cta.signup": "Create a free Hoandat account",
	"hero.signup.note":
		"One account works in every app. Sign in with Google, GitHub or Apple.",
	"hero.cta.apps": "Start the tour",

	"apps.title": "Apps live today",
	"apps.open": "Open",

	"chat.title": "Messages you can find again.",
	"chat.body":
		"Fast messaging with searchable history and bots, built for the web first.",
	"kb.read.ssh": "SSH keys instead of passwords on Ubuntu 24.04",
	"kb.read.ssh.url":
		"https://kb.hoandat.com/d/a8bf024c-06ed-422f-a792-1bd57eb46ae8",
	"kb.read.compose": "Running a multi-service app with Docker Compose",
	"kb.read.compose.url":
		"https://kb.hoandat.com/d/a5f88d06-5b86-4d7b-8f08-211d82ce3634",
	"kb.read.dns": "DNS on Ubuntu: how your machine looks up domain names",
	"kb.read.dns.url":
		"https://kb.hoandat.com/d/6b35faed-7fa3-4ae0-a748-e57895fec0cc",
	"kb.title": "Everything worth knowing, in English and Vietnamese.",
	"kb.body":
		"It covers infrastructure and software engineering, laid out as one universe you can read, search and ask AI.",

	"key.title": "One key opens every door.",
	"key.body":
		"Sign in with Google, GitHub or Apple. There is no password here to forget or leak. The same account works in every app, today's and the ones still being built, and you decide which devices and apps keep access.",
	"key.cta": "Manage your account",

	"workshop.title": "More apps in orbit",

	"group.tools.title": "Tools",
	"group.tools.intro": "Get things done faster, every day.",
	"group.learn.title": "Learning",
	"group.learn.intro": "Look things up in seconds.",
	"group.app.chat":
		"Messaging, group chats and bots; your Telegram and Zalo chats in one place, and the AI on your own machine at hand.",
	"group.app.hanhtrinh":
		"Your private career memory: jobs, income, skills and plans for the years ahead, kept up by your own AI over MCP.",
	"group.app.scribe":
		"Record audio and get a Vietnamese transcript you can search and edit.",
	"group.app.localman":
		"Mock APIs and send test requests right in your browser.",
	"group.app.tunelo":
		"Put an app running on localhost on the internet with one command.",
	"group.app.kb":
		"A bilingual English–Vietnamese library on infrastructure and software engineering: read without an account, write your own articles, ask AI with your own key.",

	"made.title": "Made in Vietnam by one person and a crew of AI agents.",
	"made.body":
		"Every app here is designed, built and run by one person working with AI agents. That keeps each app small, focused and quick to improve.",
	"made.p1.title": "No passwords",
	"made.p1.body": "Sign-in goes through Google, GitHub or Apple.",
	"made.p2.title": "No email from us",
	"made.p2.body": "News shows up inside the apps, never in your inbox.",
	"made.p3.title": "An account you control",
	"made.p3.body": "Review devices and app access at auth.hoandat.com.",

	"next.title": "Under construction",
	"next.tag": "New apps are being built in the same workshop.",
	"next.body":
		"When they launch they join this route, and the account you use today opens them too. No new sign-up.",
	"next.follow": "Follow the launches",
	"made.source": "Open source on GitHub",
	"close.title": "Board once. Every app opens.",
	"footer.account": "Your account",
	"footer.rights": "© 2026 hoandat.com",
	"footer.privacy": "Privacy",
	"footer.support": "Support ☕",
	"footer.support.url": "/ung-ho",
	"nav.home.url": "/",

	"support.meta.title": "Buy me a coffee · hoandat",
	"support.meta.description":
		"Every hoandat app is free and made by one person. If one helps you, buy a coffee by bank transfer (VietQR) or on Ko-fi. Entirely voluntary.",
	"support.title": "Buy me a coffee",
	"support.lead":
		"Every hoandat app is free and made by one person with a crew of AI agents. If one of them helps you, a coffee keeps the servers running.",
	"support.note":
		"Entirely voluntary: nothing is sold and nothing is given in return.",
	"support.qr.title": "Bank transfer in Vietnam (VietQR)",
	"support.amount.label": "Amount (VND)",
	"support.amount.hint": "From 5,000 to 5,000,000 VND.",
	"support.submit": "Get the QR code",
	"support.busy": "Creating the QR code…",
	"support.qr.alt": "VietQR code for the transfer",
	"support.scan": "Scan it with your banking app, or copy the details below.",
	"support.field.amount": "Amount",
	"support.field.content": "Transfer content",
	"support.field.bank": "Bank",
	"support.field.account": "Account number",
	"support.field.name": "Account name",
	"support.content.note":
		"Keep the transfer content exactly as shown so the coffee can be matched.",
	"support.copy": "Copy",
	"support.copied": "Copied",
	"support.copy.failed":
		"Copying did not work here. Select the text and copy it by hand.",
	"support.currency": "VND",
	"support.status.waiting":
		"Waiting for the transfer… this page updates by itself.",
	"support.status.paid": "Received. Thank you so much for the coffee!",
	"support.status.timeout":
		"Stopped checking after 20 minutes. If you have transferred, it still arrives. Thank you!",
	"support.status.unknown":
		"This code can no longer be checked. If you have not transferred yet, get a new QR code.",
	"support.error.amount": "Enter a whole amount from 5,000 to 5,000,000 VND.",
	"support.error.busy":
		"Too many tries in a short time. Please wait a few minutes and try again.",
	"support.error.server":
		"The QR code cannot be created right now. Please try again later, or use Ko-fi.",
	"support.kofi.title": "International cards (Ko-fi)",
	"support.kofi.body":
		"Paying from outside Vietnam? Ko-fi takes international cards.",
	"support.kofi.cta": "Buy a coffee on Ko-fi",
} as const;

export type StringKey = keyof typeof en;

const vi: Record<StringKey, string> = {
	"meta.title": "hoandat · Một tài khoản, cả vũ trụ app",
	"meta.description":
		"hoandat là một gia đình app không ngừng lớn lên, dùng chung một tài khoản. Đăng nhập một lần bằng Google, GitHub hoặc Apple, app mới nào cũng mở bằng cùng chìa khoá đó.",

	"nav.skip": "Tới phần ứng dụng",
	"nav.main": "Điều hướng chính",
	"nav.apps": "Ứng dụng",
	"nav.account": "Tài khoản",
	"nav.signin": "Đăng nhập",
	"nav.home": "Trang chủ hoandat",

	"guide.name": "Hoa tiêu · bot dẫn đường",
	"guide.0":
		"Chào bạn, mình là Hoa tiêu. Cuộn xuống, mình chở bạn qua các app đang chạy. Lộ trình còn dài thêm mãi.",
	"guide.1": "Trạm đầu: Chat. Tin nhắn nào cũng tìm lại được, có cả bot.",
	"guide.2":
		"Knowledge Base giữ kiến thức song ngữ Anh – Việt về hạ tầng và kỹ thuật phần mềm. Đọc, tìm hay hỏi AI đều được.",
	"guide.3":
		"Đây là chìa khoá. Đăng nhập một lần là mở được mọi app, kể cả app đang xây.",
	"route.label": "Lộ trình",
	"route.0": "Khởi hành",
	"route.1": "Chat",
	"route.2": "Knowledge Base",
	"route.3": "Chìa khoá",
	"route.4": "Thêm app",

	"hero.title": "Một tài khoản. Cả vũ trụ app.",
	"hero.apps.label": "Các app để bắt đầu",
	"hero.cta.signup": "Tạo tài khoản Hoandat miễn phí",
	"hero.signup.note":
		"Một tài khoản dùng được ở mọi app. Đăng nhập bằng Google, GitHub hoặc Apple.",
	"hero.cta.apps": "Bắt đầu chuyến bay",

	"apps.title": "Các app đang chạy",
	"apps.open": "Mở",

	"chat.title": "Tin nhắn tìm lại được.",
	"chat.body":
		"Nhắn tin nhanh, tìm lại lịch sử tin nhắn và dùng bot, làm cho web trước tiên.",
	"kb.read.ssh": "Khoá SSH thay mật khẩu trên Ubuntu 24.04",
	"kb.read.ssh.url":
		"https://kb.hoandat.com/d/33c6d8db-d54c-4c3a-8564-cafb4be273d6",
	"kb.read.compose": "Chạy ứng dụng nhiều dịch vụ bằng Docker Compose",
	"kb.read.compose.url":
		"https://kb.hoandat.com/d/c7d3c643-b5ac-4c48-86b1-75bec87dfb30",
	"kb.read.dns": "DNS trên Ubuntu: máy bạn tra tên miền thế nào",
	"kb.read.dns.url":
		"https://kb.hoandat.com/d/98e55f1d-23ce-49d7-97f6-6cfae88e4dca",
	"kb.title": "Kho tri thức song ngữ Anh – Việt.",
	"kb.body":
		"Hạ tầng và kỹ thuật phần mềm, xếp thành một vũ trụ để bạn đọc, tìm và hỏi AI.",

	"key.title": "Một chìa khoá mở mọi cửa.",
	"key.body":
		"Đăng nhập bằng Google, GitHub hoặc Apple. Ở đây không có mật khẩu để quên hay bị lộ. Cùng một tài khoản dùng được ở mọi app, cả app hôm nay lẫn app đang xây, và bạn quyết định thiết bị, ứng dụng nào được giữ quyền.",
	"key.cta": "Quản lý tài khoản",

	"workshop.title": "Thêm app trên quỹ đạo",

	"group.tools.title": "Công cụ",
	"group.tools.intro": "Làm việc nhanh hơn mỗi ngày.",
	"group.learn.title": "Học tập",
	"group.learn.intro": "Tra cứu là có.",
	"group.app.chat":
		"Nhắn tin, nhóm chat và bot; gom chat Telegram, Zalo về một chỗ và điều khiển AI trên máy riêng của bạn.",
	"group.app.hanhtrinh":
		"Kho trí nhớ sự nghiệp riêng tư: công việc, thu nhập, kỹ năng và kế hoạch các năm tới, AI của bạn ghi giúp qua MCP.",
	"group.app.scribe": "Ghi âm rồi chép lời tiếng Việt để tìm lại và chỉnh sửa.",
	"group.app.localman": "Mock API và gửi thử request ngay trên trình duyệt.",
	"group.app.tunelo":
		"Đưa app đang chạy ở localhost ra internet bằng một lệnh.",
	"group.app.kb":
		"Kho kiến thức song ngữ Anh – Việt về hạ tầng và kỹ thuật phần mềm: đọc không cần tài khoản, tự viết bài, hỏi AI bằng key riêng.",

	"made.title": "Làm tại Việt Nam bởi một người và đội AI agent.",
	"made.body":
		"Mọi app ở đây do một người thiết kế, xây dựng và vận hành cùng các AI agent. Nhờ vậy mỗi app nhỏ gọn, tập trung và cải tiến nhanh.",
	"made.p1.title": "Không mật khẩu",
	"made.p1.body": "Đăng nhập qua Google, GitHub hoặc Apple.",
	"made.p2.title": "Không gửi email",
	"made.p2.body":
		"Tin mới hiện ngay trong app, không bao giờ vào hộp thư của bạn.",
	"made.p3.title": "Tài khoản do bạn làm chủ",
	"made.p3.body": "Xem thiết bị và quyền của ứng dụng tại auth.hoandat.com.",

	"next.title": "Đang xây",
	"next.tag": "App mới đang được làm trong cùng xưởng.",
	"next.body":
		"Khi ra mắt, chúng nhập vào lộ trình này, và tài khoản bạn đang dùng mở được luôn. Không cần đăng ký lại.",
	"next.follow": "Theo dõi các lần ra mắt",
	"made.source": "Mã nguồn mở trên GitHub",
	"close.title": "Lên tàu một lần, app nào cũng mở.",
	"footer.account": "Tài khoản của bạn",
	"footer.rights": "© 2026 hoandat.com",
	"footer.privacy": "Quyền riêng tư",
	"footer.support": "Ủng hộ ☕",
	"footer.support.url": "/vi/ung-ho",
	"nav.home.url": "/vi/",

	"support.meta.title": "Mời mình ly cà phê · hoandat",
	"support.meta.description":
		"Mọi app hoandat đều miễn phí, do một người làm. Thấy có ích thì mời mình ly cà phê qua chuyển khoản VietQR hoặc Ko-fi. Hoàn toàn tự nguyện.",
	"support.title": "Mời mình ly cà phê",
	"support.lead":
		"Mọi app hoandat đều miễn phí, do một người cùng đội AI agent làm. Thấy app nào có ích thì một ly cà phê giúp máy chủ chạy tiếp.",
	"support.note":
		"Hoàn toàn tự nguyện, không mua bán gì, không có quà đổi lại.",
	"support.qr.title": "Chuyển khoản trong nước (VietQR)",
	"support.amount.label": "Số tiền (VND)",
	"support.amount.hint": "Từ 5.000 đến 5.000.000 đ.",
	"support.submit": "Lấy mã QR",
	"support.busy": "Đang tạo mã QR…",
	"support.qr.alt": "Mã VietQR để chuyển khoản",
	"support.scan": "Quét bằng app ngân hàng, hoặc chép thông tin bên dưới.",
	"support.field.amount": "Số tiền",
	"support.field.content": "Nội dung chuyển khoản",
	"support.field.bank": "Ngân hàng",
	"support.field.account": "Số tài khoản",
	"support.field.name": "Chủ tài khoản",
	"support.content.note":
		"Giữ nguyên nội dung chuyển khoản để mình nhận ra ly cà phê của bạn.",
	"support.copy": "Chép",
	"support.copied": "Đã chép",
	"support.copy.failed":
		"Không chép được ở đây. Bạn chọn chữ rồi chép tay giúp mình nhé.",
	"support.currency": "đ",
	"support.status.waiting": "Đang chờ chuyển khoản… trang tự cập nhật.",
	"support.status.paid": "Đã nhận được. Cảm ơn bạn nhiều vì ly cà phê!",
	"support.status.timeout":
		"Đã ngừng kiểm sau 20 phút. Nếu bạn đã chuyển khoản thì tiền vẫn tới. Cảm ơn bạn!",
	"support.status.unknown":
		"Mã này không kiểm được nữa. Nếu chưa chuyển khoản, bạn lấy mã QR mới nhé.",
	"support.error.amount": "Nhập số tiền nguyên từ 5.000 đến 5.000.000 đ.",
	"support.error.busy": "Bạn thử nhiều lần quá, chờ vài phút rồi thử lại nhé.",
	"support.error.server":
		"Chưa tạo được mã QR lúc này. Bạn thử lại sau, hoặc dùng Ko-fi nhé.",
	"support.kofi.title": "Thẻ quốc tế (Ko-fi)",
	"support.kofi.body": "Ở ngoài Việt Nam? Ko-fi nhận thẻ quốc tế.",
	"support.kofi.cta": "Mời cà phê qua Ko-fi",
};

/** Simplified Chinese. Product names stay as they are written everywhere else. */
const zhCN: Record<StringKey, string> = {
	"meta.title": "hoandat · 一个账号，一整个应用宇宙",
	"meta.description":
		"hoandat 是一个不断壮大的应用家族，所有应用共用一个账号。用 Google、GitHub 或 Apple 登录一次，之后每个新应用都能用同一把钥匙打开。",

	"nav.skip": "跳到应用",
	"nav.main": "主导航",
	"nav.apps": "应用",
	"nav.account": "账号",
	"nav.signin": "登录",
	"nav.home": "hoandat 首页",

	"guide.name": "Nav · 你的向导机器人",
	"guide.0":
		"你好，我是 Nav。向下滚动，我带你飞过现在已上线的应用。航线还在不断延长。",
	"guide.1": "第一站：Chat。每条消息都能再搜到，机器人的也一样。",
	"guide.2":
		"Knowledge Base 收录英语和越南语的基础设施与软件工程文章。可以阅读、搜索，也可以问 AI。",
	"guide.3": "这就是钥匙。登录一次就能打开所有应用，包括还在开发中的。",
	"route.label": "航线",
	"route.0": "出发",
	"route.1": "Chat",
	"route.2": "Knowledge Base",
	"route.3": "钥匙",
	"route.4": "更多应用",

	"hero.title": "一个账号，一整个应用宇宙。",
	"hero.apps.label": "从这些应用开始",
	"hero.cta.signup": "免费创建 Hoandat 账号",
	"hero.signup.note":
		"一个账号通用于所有应用。用 Google、GitHub 或 Apple 登录。",
	"hero.cta.apps": "开始旅程",

	"apps.title": "已上线的应用",
	"apps.open": "打开",

	"chat.title": "找得回来的消息。",
	"chat.body": "快速聊天，历史消息可搜索，还有机器人，为网页优先打造。",
	"kb.read.ssh": "在 Ubuntu 24.04 上用 SSH 密钥代替密码",
	"kb.read.ssh.url":
		"https://kb.hoandat.com/d/a8bf024c-06ed-422f-a792-1bd57eb46ae8",
	"kb.read.compose": "用 Docker Compose 运行多服务应用",
	"kb.read.compose.url":
		"https://kb.hoandat.com/d/a5f88d06-5b86-4d7b-8f08-211d82ce3634",
	"kb.read.dns": "Ubuntu 上的 DNS：电脑如何查询域名",
	"kb.read.dns.url":
		"https://kb.hoandat.com/d/6b35faed-7fa3-4ae0-a748-e57895fec0cc",
	"kb.title": "值得了解的知识，英语和越南语双语。",
	"kb.body":
		"涵盖基础设施和软件工程，排成一个宇宙，你可以阅读、搜索，也可以问 AI。",

	"key.title": "一把钥匙，打开每一扇门。",
	"key.body":
		"用 Google、GitHub 或 Apple 登录。这里没有会忘记或泄露的密码。同一个账号适用于所有应用，包括现在的和还在开发中的，由你决定哪些设备和应用保留访问权限。",
	"key.cta": "管理你的账号",

	"workshop.title": "轨道上的更多应用",

	"group.tools.title": "工具",
	"group.tools.intro": "每天更快把事做完。",
	"group.learn.title": "学习",
	"group.learn.intro": "几秒就能查到。",
	"group.app.chat":
		"聊天、群聊和机器人；把 Telegram、Zalo 聊天汇到一处，还能操控你自己电脑上的 AI。",
	"group.app.hanhtrinh":
		"私密的职业记忆库：工作、收入、技能和未来几年的计划，由你自己的 AI 通过 MCP 帮你记录。",
	"group.app.scribe": "录音并生成可搜索、可编辑的越南语文字稿。",
	"group.app.localman": "在浏览器里模拟 API、发送测试请求。",
	"group.app.tunelo": "一条命令把 localhost 上运行的应用发布到互联网。",
	"group.app.kb":
		"英越双语的基础设施与软件工程知识库：无需账号即可阅读，可自己写文章，用自己的密钥向 AI 提问。",

	"made.title": "越南制造，由一个人和一支 AI 智能体团队打造。",
	"made.body":
		"这里的每个应用都由一个人和 AI 智能体一起设计、开发和运营。所以每个应用都小巧、专注，改进得很快。",
	"made.p1.title": "没有密码",
	"made.p1.body": "通过 Google、GitHub 或 Apple 登录。",
	"made.p2.title": "我们不发邮件",
	"made.p2.body": "新消息只在应用内显示，绝不会进入你的收件箱。",
	"made.p3.title": "账号由你掌控",
	"made.p3.body": "在 auth.hoandat.com 查看设备和应用权限。",

	"next.title": "建设中",
	"next.tag": "新应用正在同一个工坊里打造。",
	"next.body":
		"上线后，它们会加入这条航线，你现在用的账号也能直接打开。无需重新注册。",
	"next.follow": "关注上线动态",
	"made.source": "在 GitHub 上开源",
	"close.title": "登船一次，每个应用都能打开。",
	"footer.account": "你的账号",
	"footer.rights": "© 2026 hoandat.com",
	"footer.privacy": "隐私",
	"footer.support": "支持 ☕",
	"footer.support.url": "/zh-CN/ung-ho",
	"nav.home.url": "/zh-CN/",

	"support.meta.title": "请我喝杯咖啡 · hoandat",
	"support.meta.description":
		"hoandat 的每个应用都免费，由一个人打造。如果对你有帮助，可以通过 VietQR 转账或 Ko-fi 请我喝杯咖啡。完全自愿。",
	"support.title": "请我喝杯咖啡",
	"support.lead":
		"hoandat 的每个应用都免费，由一个人和一支 AI 智能体团队打造。如果某个应用帮到了你，一杯咖啡能让服务器继续运转。",
	"support.note": "完全自愿：不买卖任何东西，也没有回报。",
	"support.qr.title": "越南银行转账（VietQR）",
	"support.amount.label": "金额（越南盾）",
	"support.amount.hint": "5,000 至 5,000,000 越南盾。",
	"support.submit": "获取二维码",
	"support.busy": "正在生成二维码…",
	"support.qr.alt": "用于转账的 VietQR 二维码",
	"support.scan": "用银行应用扫码，或复制下面的信息。",
	"support.field.amount": "金额",
	"support.field.content": "转账备注",
	"support.field.bank": "银行",
	"support.field.account": "账号",
	"support.field.name": "户名",
	"support.content.note": "请保持转账备注与显示的完全一致，以便核对。",
	"support.copy": "复制",
	"support.copied": "已复制",
	"support.copy.failed": "这里无法复制，请手动选择文字复制。",
	"support.currency": "越南盾",
	"support.status.waiting": "正在等待转账……页面会自动更新。",
	"support.status.paid": "已收到。非常感谢你请的咖啡！",
	"support.status.timeout":
		"20 分钟后已停止检查。如果你已经转账，款项仍会到账。谢谢你！",
	"support.status.unknown":
		"此代码已无法查询。如果还没转账，请重新获取二维码。",
	"support.error.amount":
		"请输入 5,000 至 5,000,000 之间的整数金额（越南盾）。",
	"support.error.busy": "短时间内尝试次数过多，请等几分钟再试。",
	"support.error.server": "暂时无法生成二维码。请稍后再试，或使用 Ko-fi。",
	"support.kofi.title": "国际银行卡（Ko-fi）",
	"support.kofi.body": "在越南以外付款？Ko-fi 支持国际银行卡。",
	"support.kofi.cta": "在 Ko-fi 请咖啡",
};

export const STRINGS: Readonly<Record<Locale, Record<StringKey, string>>> = {
	en,
	vi,
	"zh-CN": zhCN,
};

export function isStringKey(key: string): key is StringKey {
	return Object.hasOwn(en, key);
}

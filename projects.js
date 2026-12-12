// Each pair is [Simplified Chinese, English]. Completed steps and next steps
// are kept separate so the milestone count always matches the detail view.
export const projects = [
  {
    id: 'mail',
    name: ['Hachmail', 'Hachmail'],
    summary: ['申请 @hachile.org 邮箱，等待开通通知。', 'Request an @hachile.org address and await activation.'],
    done: [
      ['提交邮箱申请并查看提交结果', 'Submit an address request and see confirmation'],
      ['中英文申请页与语言切换', 'Switch between Chinese and English'],
      ['提交前展示资料用途和处理流程', 'Explain how each request is processed']
    ],
    next: [
      ['接入邮箱托管服务', 'Connect a mailbox provider'],
      ['为申请人分配地址并开通收发信', 'Provision addresses and enable email delivery']
    ],
    updates: [
      ['2026-12-13', '提交前可以查看申请资料的用途和开通流程。目前仅受理申请。', 'The form now explains how requests are processed. Address requests are open, with mailbox access still pending.'],
      ['2026-11-30', '开放邮箱地址申请，支持中英文切换。', 'Opened mailbox requests in Chinese and English.']
    ]
  },
  {
    id: 'room',
    name: ['同济空教室', 'Tongji Room'],
    summary: ['按校区和时段找自习空间，查看课表和现场空位。', 'Find study spaces by campus and time, with timetables and seat reports.'],
    done: [
      ['收录 216 间教室和 5 处图书馆空间', 'Index 216 classrooms and five library spaces'],
      ['按周次和时段查询部分秋季课表', 'Search available autumn timetable data by week and time'],
      ['支持收藏、空位反馈与环境评分', 'Save places, report seats and rate study conditions']
    ],
    next: [['核对连堂课间隙的查询结果', 'Check availability during breaks between consecutive classes']],
    test: [
      ['选择四平路校区，日期设为 2026 年 12 月 14 日，找到教学北楼 101。', 'Choose Siping campus and December 14, 2026. Find room 101 in the North Teaching Building.'],
      ['查询 08:45–08:50。这是连堂课内的休息时间，课表应显示占用。', 'Check 08:45–08:50. This break falls within a double period and should count as occupied.'],
      ['再查 09:35–10:00，这段时间应无排课。如果结果不同，请附上查询时段。', 'Then check 09:35–10:00. No class is scheduled. If the result differs, include the time window.']
    ],
    updates: [
      ['2026-12-13', '上线四平路和嘉定校区查询。190 间教室有 2026 年秋季排课记录，现场空位反馈显示 30 分钟。', 'Opened searches for Siping and Jiading. Autumn 2026 schedules cover 190 rooms. Seat reports stay visible for 30 minutes.']
    ]
  },
  {
    id: 'os',
    name: ['Hachile OS', 'Hachile OS'],
    summary: ['在像素桌面上浏览站点、写便笺，或打开终端。', 'Browse the network, write notes or open a terminal on a pixel desktop.'],
    done: [
      ['桌面窗口与移动端任务栏', 'Desktop windows and a mobile taskbar'],
      ['文件管理器和终端共用站点目录', 'Share one directory between the file manager and terminal'],
      ['本地便笺、回收站与音乐播放器', 'Local notes, a recycle bin and a music player'],
      ['自动补充目录中的新站点', 'Load new sites from the network directory']
    ],
    next: [],
    updates: [
      ['2026-12-13', '像素桌面上线。启动时读取本地目录，再补充站点目录里的新成员。', 'Launched the pixel desktop. It opens with a built-in catalog and then picks up new sites from the directory.']
    ]
  },
  {
    id: 'learn',
    name: ['AI 视频课堂', 'AI Video Classroom'],
    path: '#samples',
    summary: ['把一个学习问题做成一节带旁白和字幕的动画课。', 'Turn a question into an animated lesson with narration and captions.'],
    done: [
      ['在本地生成课程大纲和动画视频', 'Generate lesson outlines and videos locally'],
      ['公开三节带中文配音与字幕的样课', 'Publish three samples with Chinese narration and captions'],
      ['支持在线播放与拖动进度', 'Support playback and seeking on the web']
    ],
    next: [
      ['开放个人创作内测', 'Open a private beta for lesson creation'],
      ['开放账号注册与积分充值', 'Enable registration and credit purchases']
    ],
    updates: [
      ['2026-12-13', '补充样课与隐私说明。目前可试看三节课，个人创作尚未开放。', 'Clarified the sample and privacy notices. Three lessons are available to watch. Personal creation is pending.'],
      ['2026-11-26', '样课播放器支持拖动进度，方便反复查看动画步骤。', 'Added video seeking for replaying individual steps.']
    ]
  },
  {
    id: 'team',
    name: ['同济组队广场', 'Tongji Team'],
    summary: ['发布招募、寻找队友，申请通过后再交换联系方式。', 'Find teammates and exchange contact details once an application is accepted.'],
    done: [
      ['按校区、项目和技能查找队伍', 'Search by campus, project and skill'],
      ['提供九种可修改的招募模板', 'Offer nine editable recruitment templates'],
      ['申请审批与联系方式授权', 'Review applications before sharing contact details'],
      ['八种语言的界面和表单', 'Localize forms and navigation in eight languages']
    ],
    next: [['检查不同语言下的模板填写流程', 'Review template editing across languages']],
    test: [
      ['在组队广场筛选「只看模板」，选择一个竞赛模板。', 'Filter the board to templates and pick a competition.'],
      ['打开模板，检查招募要求、已有成员和空缺人数，无需发布。', 'Open the draft and check the requirements, team size and vacancies. No post is needed.'],
      ['切换语言后再打开同一模板，记录缺失的译文或排版问题。', 'Switch languages and reopen the same template. Note missing translations or layout issues.']
    ],
    updates: [
      ['2026-12-13', '支持发布招募和申请入队。九种模板和申请表单可切换八种语言。', 'Opened team recruitment and applications with nine templates and forms in eight languages.']
    ]
  },
  {
    id: 'tap',
    name: ['循济 TongjiTap', 'TongjiTap'],
    summary: ['给安卓手机设定重复点按、Wi-Fi 倒计时和音乐倍速。', 'Set up repeated taps, Wi-Fi timers and music speed on Android.'],
    done: [
      ['为指定应用编排点按步骤', 'Set tap sequences for individual apps'],
      ['Wi-Fi 定时提醒与系统面板', 'Show timed Wi-Fi reminders with system controls'],
      ['随步调节音乐播放速度', 'Adjust music speed with StrideTune'],
      ['发布 Android 1.2.0 正式版', 'Release Android version 1.2.0']
    ],
    next: [],
    updates: [
      ['2026-12-13', '发布 1.2.0 正式版。Android 10 及以上设备可从定时提醒打开系统面板，确认 Wi-Fi 开关。', 'Released version 1.2.0. On Android 10 and later, timer notifications open system controls to confirm a Wi-Fi change.'],
      ['2026-11-24', '上线 Android 应用介绍、下载入口和使用指南。', 'Published the Android app page, download link and user guide.']
    ]
  },
  {
    id: 'tj',
    name: ['同济账号证明', 'Tongji Account Proof'],
    summary: ['用一次性证明码验证同济身份。等待学校批准接入。', 'A single-use proof of affiliation, pending university approval.'],
    done: [
      ['完成生成页与验证页', 'Build the generation and verification screens'],
      ['提供八种语言的操作说明', 'Provide instructions in eight languages']
    ],
    next: [
      ['等待学校批准统一身份认证接入', 'Obtain approval to connect university sign-in'],
      ['联调登录与一次性证明码核验', 'Test sign-in and one-time proof verification together']
    ],
    updates: [
      ['2026-12-13', '新增八种语言入口。学校认证尚未接入，目前无法生成有效证明码。', 'Added eight language options. University sign-in is pending, so valid codes cannot yet be issued.'],
      ['2026-10-11', '上线生成和验证页面，说明一次性匿名证明码的有效期和用途。', 'Published the two screens explaining how one-time anonymous codes work and expire.']
    ]
  },
  {
    id: 'campus',
    name: ['Hachile Campus', 'Hachile Campus'],
    summary: ['在虚拟校园里穿过六个校区，从不同建筑进入个人站点。', 'Explore six illustrated districts where buildings lead to personal sites.'],
    done: [
      ['绘制六个校区与 120 处地标', 'Illustrate six districts and 120 landmarks'],
      ['按建筑名称和网站地址查找地点', 'Search for buildings and website addresses'],
      ['切换鸟瞰图和平面图，下载矢量地图', 'Switch maps and download the printable plan']
    ],
    next: [['检查地图切换后能否保留选中地点', 'Verify that switching maps preserves the selected place']],
    test: [
      ['按 / 搜索「寰宇图书馆」，选中这座建筑。', 'Press / and search for the library. Select it from the results.'],
      ['在鸟瞰图和平面图之间切换，然后打开建筑详情。', 'Switch between the illustrated view and the plan, then open the building details.'],
      ['确认选中的仍是图书馆，且博客入口可用。遇到偏移请附上屏幕尺寸。', 'Check that the library remains selected and its blog link works. Include your screen size if the marker shifts.']
    ],
    updates: [
      ['2026-12-13', '虚拟校园开放漫游，六个校区的 120 处地标有了中英文索引和可下载的总平面图。', 'Opened the virtual campus with an indexed, downloadable map of 120 landmarks across six districts.']
    ]
  },
  {
    id: 'relay',
    name: ['同济接力', 'Tongji Relay'],
    path: '#explore',
    summary: ['读前一届的选课、科研和竞赛经验，续写自己的经历。', 'Read advice on courses, research and competitions, then pass on your own story.'],
    done: [
      ['上线九篇学生指南和八种语言入口', 'Publish nine guides in eight languages'],
      ['按年级、专业和课程筛选', 'Filter by year, major and course'],
      ['收藏文章与保存投稿草稿', 'Save bookmarks and keep drafts locally'],
      ['支持接着前一届的投稿续写', 'Let students add their own follow-up stories']
    ],
    next: [],
    updates: [
      ['2026-12-13', '九篇学生指南上线。可以收藏文章，也可以从文末的「接着写」补上新一年的变化。', 'Published nine guides. Save a favorite or add a follow-up to record what changed this year.']
    ]
  }
];

export function status(project) {
  if (project.test) return 'testing';
  return project.next.length ? 'building' : 'shipped';
}

export const stages = ['building', 'testing', 'shipped'];

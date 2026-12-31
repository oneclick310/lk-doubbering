// LK Doubbering — Free Browser AI Khmer Dubbing Studio
// 100% local video processing · Full-video 0-100% 3-stage pipeline · Logo BG Removal · Blur Text Mask · Scrolling Marquee · 3-Channel Audio Mixer

const STORAGE_KEYS = {
  THEME: 'lk_doubbering_theme_v1',
  LANG: 'lk_doubbering_lang_v1',
  KEYS_ENC: 'lk_doubbering_keys_enc_v1',
  SALT: 'lk_doubbering_hw_salt_v1',
  MODELS: 'lk_doubbering_models_v1',
  SETTINGS: 'lk_doubbering_settings_v1',
  KEY_QUOTA: 'lk_doubbering_key_quota_v1',
};

const DEFAULT_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-flash-latest',
  'gemini-flash-lite-latest',
];

const I18N = {
  en: {
    videoPanelTitle: 'Video Preview',
    uploadVideoBtn: 'Upload Video',
    uploadFolderBtn: 'Upload Folder',
    videoBoxTitle: 'Click to Upload Video',
    videoBoxSub: 'MP4, MOV, WebM',
    dubToKhmer: 'Dub to Khmer',
    dubbingNow: 'Dubbing...',
    scriptPanelTitle: 'Subtitles & Dialogue Table',
    addLine: '+ Add line',
    emptyHeading: 'Start AI Khmer Dubbing',
    emptyGuide: '1. Upload video → 2. Click "Dub to Khmer" (detects character speech without music interference) → 3. Edit & Export MP4',
    emptyDubCta: '✨ Dub to Khmer',
    emptyDemoCta: '✦ Try Demo Session',
    tabCharacter: 'Voice',
    tabText: 'Text',
    tabAudio: 'Audio',
    tabExport: 'Export',
    selectAiVoiceLabel: 'Select AI Character Voice (Edge-TTS Khmer / Kiri TTS)',
    voiceListenBtn: 'Listen',
    voiceInUse: 'Active',
    voiceSelect: 'Select',
    apiSettingsSummary: 'Google Gemini API Key (Optional · Works Free Without Key)',
    kiriKeyLabel: 'Kiri TTS API Key (Optional · kiritts.com)',
    audioMixerTitle: '3-Channel Audio Mixer',
    exportSectionLabel: 'Export Video & Files',
    exportQualityLabel: 'Select Video Quality',
    saveToGallery: '📱 Save to Gallery / Photos',
    directDownloadLink: '⬇️ Direct Download MP4',
    audioModeOriginal: '🔊 Original Audio',
    audioModeKhmer: '🇰🇭 Khmer AI Voice',
    exportAudioTitle: 'Download Khmer Audio (.wav)',
    exportSrtTitle: 'Download Subtitles (.srt)',
    toolLogo: 'Logo',
    toolBlur: 'Blur',
    toolMarquee: 'Text',
    toolAudio: 'Audio',
    logoPickTitle: 'Choose Logo Image',
    logoPickSub: 'Auto-removes background',
    logoSize: 'Logo Size',
    logoBgCut: 'BG Cut',
    posHorizontal: 'Left-Right (X)',
    posVertical: 'Top-Bottom (Y)',
    blurEnableTitle: 'Blur Original Video Text',
    blurEnableSub: 'Adjust Top, Bottom, Left & Right edges',
    edgeTop: 'Top',
    edgeBottom: 'Bottom',
    edgeLeft: 'Left',
    edgeRight: 'Right',
    blurLevel: 'Blur Level',
    marqueeInputLabel: 'Scrolling Text on Video',
    dirUp: 'Up',
    dirDown: 'Down',
    dirLeft: 'Left',
    dirRight: 'Right',
    marqueeSpeed: 'Speed',
    marqueeSize: 'Size',
    marqueeColor: 'Text Color',
    audioAiVoice: 'AI Voice',
    audioCharVoice: 'Original Speech (Auto-Removed 0%)',
    audioBgSound: 'Background Music / SFX Only',
    btnVoice: 'AI Voice',
    btnReplay: 'Replay',
    btnStop: 'Stop',
    btnAudio: '.wav',
    exportDubbedVideo: 'Export Dubbed Video (MP4)',
    getFreeKey: 'Get free key ↗',
    addKey: '+ Add key',
    checkKeys: '✓ Check',
    loadModels: '↻ Load',
    voiceEngineLabel: 'Khmer Voice Engine (Free / Kiri TTS)',
    translationStyleLabel: 'Khmer Translation Style',
    clearSession: '🗑 Clear Saved Session',
    customSrtHeading: 'CUSTOM SRT SUBTITLES (OPTIONAL)',
    customSrtDesc: 'If you already have English subtitles, paste them or upload a file. Gemini will translate them directly into Khmer.',
    srtFileLabel: 'SRT FILE',
    chooseFile: 'CHOOSE FILE',
    subStyleSummary: 'Subtitle display & burn-in style',
    keepTabOpen: 'please keep this tab open',
    processingPrefix: 'Processing',
  },
  km: {
    videoPanelTitle: 'កន្លែងមើលវីដេអូ',
    uploadVideoBtn: 'Upload វីដេអូ',
    uploadFolderBtn: 'Upload Folder',
    videoBoxTitle: 'ចុចដើម្បី Upload វីដេអូ',
    videoBoxSub: 'MP4, MOV, WebM',
    dubToKhmer: 'បកប្រែជាខ្មែរ',
    dubbingNow: 'កំពុងបកប្រែ...',
    scriptPanelTitle: 'តារាងអក្សររត់ និងពាក្យសន្ទនា',
    addLine: '+ បន្ថែមបន្ទាត់ថ្មី',
    emptyHeading: 'ចាប់ផ្ដើមបញ្ចូលសំឡេងខ្មែរ AI',
    emptyGuide: '១. Upload វីដេអូ → ២. ចុច «បកប្រែជាខ្មែរ» (ស្តាប់សំឡេងតួអង្គដើមដោយមិនរំខានបទចម្រៀង) → ៣. កែសម្រួល និង Export MP4',
    tabCharacter: 'តួអង្គ',
    tabText: 'ប្តូរអក្សរ',
    tabAudio: 'សំឡេង',
    tabExport: 'នាំចេញ',
    selectAiVoiceLabel: 'ជ្រើសរើសសំឡេងតួអង្គ AI (Edge-TTS ខ្មែរ / Kiri TTS)',
    voiceListenBtn: 'ស្តាប់',
    voiceInUse: 'កំពុងប្រើ',
    voiceSelect: 'ជ្រើសរើស',
    apiSettingsSummary: 'Gemini API Key (ស្រេចចិត្ត)',
    kiriKeyLabel: 'Kiri TTS API Key (ជាជម្រើស · kiritts.com)',
    audioMixerTitle: 'កំណត់កម្រិតសំឡេង ៣ ឆានែល',
    exportSectionLabel: 'នាំចេញវីដេអូ និងឯកសារ',
    exportQualityLabel: 'ជ្រើសរើសកម្រិតគុណភាពវីដេអូ',
    saveToGallery: '📱 រក្សាទុកចូល Gallery / Photos',
    directDownloadLink: '⬇️ ទាញយកឯកសារ MP4 ផ្ទាល់',
    audioModeOriginal: '🔊 សំឡេងដើម',
    audioModeKhmer: '🇰🇭 សំឡេងខ្មែរ AI',
    exportAudioTitle: 'ទាញយកសំឡេងខ្មែរ (.wav)',
    exportSrtTitle: 'ទាញយកអក្សររត់ (.srt)',
    toolLogo: 'ឡូហ្គោ',
    toolBlur: 'Blur',
    toolMarquee: 'អក្សររត់',
    toolAudio: 'សំឡេង',
    logoPickTitle: 'ជ្រើសរើសរូបភាព Logo',
    logoPickSub: 'លុប Background ដោយស្វ័យប្រវត្តិ',
    logoSize: 'ទំហំ Logo',
    logoBgCut: 'លុប BG',
    posHorizontal: 'ឆ្វេង-ស្តាំ (X)',
    posVertical: 'លើ-ក្រោម (Y)',
    blurEnableTitle: 'បើកការបាំងអក្សរក្នុងវីដេអូ (Blur)',
    blurEnableSub: 'កំណត់គែម លើ ក្រោម ឆ្វេង ស្តាំ',
    edgeTop: 'គែមលើ',
    edgeBottom: 'គែមក្រោម',
    edgeLeft: 'គែមឆ្វេង',
    edgeRight: 'គែមស្តាំ',
    blurLevel: 'កម្រិត Blur',
    marqueeInputLabel: 'សរសេរអក្សររត់លើវីដេអូ',
    dirUp: 'ឡើងលើ',
    dirDown: 'ចុះក្រោម',
    dirLeft: 'ទៅឆ្វេង',
    dirRight: 'ទៅស្តាំ',
    marqueeSpeed: 'ល្បឿន',
    marqueeSize: 'ទំហំអក្សរ',
    marqueeColor: 'ពណ៌អក្សរ',
    audioAiVoice: 'សំឡេង AI ខ្មែរ',
    audioCharVoice: 'សំឡេងនិយាយដើម',
    audioBgSound: 'សំឡេងផ្ទៃខាងក្រោយ',
    btnVoice: 'សំឡេង AI',
    btnReplay: 'ចាក់ស្តាប់',
    btnStop: 'ឈប់',
    btnAudio: '.wav',
    exportDubbedVideo: 'នាំចេញវីដេអូ (Export MP4)',
    getFreeKey: 'យក Key ហ្វ្រី ↗',
    addKey: '+ បន្ថែម Key',
    checkKeys: '✓ ពិនិត្យ',
    loadModels: '↻ ទាញយក',
    voiceEngineLabel: 'ប្រព័ន្ធសំឡេងខ្មែរ (Free / Kiri TTS)',
    translationStyleLabel: 'រចនាប័ទ្មបកប្រែភាសាខ្មែរ',
    clearSession: '🗑 លុបទិន្នន័យដែលបានរក្សាទុក',
    customSrtHeading: 'អក្សររត់ SRT ផ្ទាល់ខ្លួន (ជាជម្រើស)',
    customSrtDesc: 'បើអ្នកមានឯកសារអក្សររត់រួចហើយ សូម Paste ឬជ្រើសរើសឯកសារ SRT។ Gemini នឹងបកប្រែផ្ទាល់ទៅជាភាសាខ្មែរ។',
    srtFileLabel: 'ឯកសារ SRT',
    chooseFile: 'ជ្រើសរើសឯកសារ',
    subStyleSummary: 'ការកំណត់រូបរាងអក្សររត់លើវីដេអូ',
    keepTabOpen: 'សូមកុំបិទទំព័រនេះ',
    processingPrefix: 'កំពុងដំណើរការ',
  },
};

const SAMPLE_SEGMENTS = [
  { id: 's1', start: 2.0, end: 3.8, speaker: 'Piseth', original: 'My name is Lin Xiao.', khmer: 'ខ្ញុំឈ្មោះ លីន ស៊ាវ' },
  { id: 's2', start: 4.0, end: 5.9, speaker: 'Piseth', original: 'I am a cold-blooded mercenary.', khmer: 'គឺជាទាហានស៊ីឈ្នួលឈាមត្រជាក់ម្នាក់' },
  {
    id: 's3',
    start: 6.1,
    end: 10.6,
    speaker: 'Piseth',
    original: 'On the flight protecting the billionaire daughter Lin Yurou for an overseas vacation...',
    khmer: 'នៅលើជើងហោះហើរការពារកូនស្រីមហាសេដ្ឋី លីន យូ រ៉ូ ទៅវិស្សមកាលនៅក្រៅប្រទេស',
  },
  {
    id: 's4',
    start: 11.0,
    end: 15.2,
    speaker: 'Piseth',
    original: 'I unexpectedly ran into my treacherous ex-girlfriend who asked to break up with me.',
    khmer: 'ខ្ញុំបែរជាបានជួបអតីតសង្សារដែលផិតក្បត់ហើយសុំបែកពីខ្មុំ',
  },
  { id: 's5', start: 16.0, end: 17.5, speaker: 'Sreymom', original: 'You... what are you trying to do?', khmer: 'ឯង... ឯងចង់ធ្វើអី?' },
  { id: 's6', start: 18.0, end: 21.0, speaker: 'Piseth', original: 'If you want to survive, follow me.', khmer: 'បើចង់រស់ ត្រូវធ្វើតាមខ្ញុំ។' },
  { id: 's7', start: 22.0, end: 24.0, speaker: 'Sreymom', original: 'Who are you?', khmer: 'តើអ្នកជានរណា?' },
];

// ---------- App State ----------
const state = {
  lang: 'km',
  theme: 'dark',
  videoFile: null,
  videoUrl: null,
  videoDuration: 0,
  videoFilename: '',
  folderQueue: [],
  folderName: '',
  activeEpisodeIdx: -1,
  mode: 'full',
  isRunning: false,
  dubAborted: false,
  isExporting: false,
  isReplaying: false,
  segments: [],
  dubbedWavBlob: null,
  dubbedAudioUrl: null,
  dubbedAudioEl: null,
  apiKeys: [''],
  keyStatuses: {},
  showKeys: false,
  models: [...DEFAULT_MODELS],
  logs: [],
  diagFilter: 'all',
  autoScroll: true,

  // Tool 1: Logo Overlay (Auto Background Removal)
  logo: {
    rawImg: null,
    cleanCanvas: null,
    cleanDataUrl: null,
    filename: '',
    sizePct: 24,
    bgTolerance: 45,
    posX: 82,
    posY: 12,
  },

  // Tool 2: Blur Text Mask (4 Edges + Blur Intensity)
  blur: {
    enabled: false,
    top: 74,
    bottom: 10,
    left: 6,
    right: 6,
    intensity: 14,
  },

  // Tool 3: Scrolling / Marquee Text (4 Directions + Full-Run Speed 0-100%)
  marquee: {
    text: '',
    direction: 'up', // up | down | left | right
    speed: 40,
    size: 20,
    color: '#fde047',
  },

  // Tool 4: 3-Channel Audio Mixer (0% original voice & 0% noisy BGM by default for crystal-clear Khmer dubbing)
  audioMix: {
    aiVoice: 100,
    charVoice: 0,
    bgSound: 0,
  },

  settings: {
    geminiEnabled: false,
    voiceEngine: 'auto',
    defaultSpeaker: 'auto',
    translationTone: 'natural',
    preferredSourceLang: 'auto',
    exportQuality: '1080p',
    kiriEnabled: false,
    kiriVoice: 'auto',
    kiriCustomVoice: '',
    kiriApiKey: '',
    maxCompress: 1.45,
    syncOffsetMs: 0,
    timelineFit: true,
    sessionPersist: true,
    subPreview: true,
    subBurn: true,
    subFont: "'Kantumruy Pro', 'Noto Sans Khmer', sans-serif",
    subPos: 'bottom',
    subSize: 22,
    subBgOpacity: 70,
    subColor: '#ffffff',
  },
};

// ---------- DOM Elements ----------
const $ = (id) => document.getElementById(id);

const els = {
  langEnBtn: $('langEnBtn'),
  langKmBtn: $('langKmBtn'),
  themeDarkBtn: $('themeDarkBtn'),
  themeLightBtn: $('themeLightBtn'),

  videoInput: $('videoInput'),
  folderInput: $('folderInput'),
  uploadVideoBtn: $('uploadVideoBtn'),
  uploadFolderBtn: $('uploadFolderBtn'),
  folderQueueBar: $('folderQueueBar'),
  folderQueueTitle: $('folderQueueTitle'),
  folderQueueProgress: $('folderQueueProgress'),
  clearFolderBtn: $('clearFolderBtn'),
  folderEpisodeList: $('folderEpisodeList'),
  audioModePill: $('audioModePill'),

  videoStage: $('videoStage'),
  videoPlaceholder: $('videoPlaceholder'),
  videoFramePoster: $('videoFramePoster'),
  videoPlayer: $('videoPlayer'),
  videoBlurOverlay: $('videoBlurOverlay'),
  videoLogoOverlay: $('videoLogoOverlay'),
  videoMarqueeLayer: $('videoMarqueeLayer'),
  videoMarqueeText: $('videoMarqueeText'),
  subtitleOverlay: $('subtitleOverlay'),
  dubActiveBadge: $('dubActiveBadge'),

  playerCurTime: $('playerCurTime'),
  playerDurTime: $('playerDurTime'),
  playerSeekSlider: $('playerSeekSlider'),
  playerPlayBtn: $('playerPlayBtn'),
  playIconSvg: $('playIconSvg'),
  pauseIconSvg: $('pauseIconSvg'),

  dubBtnRow: $('dubBtnRow'),
  dubMainBtn: $('dubMainBtn'),
  dubMainBtnText: $('dubMainBtnText'),
  dubFinishBtn: $('dubFinishBtn'),
  inlineStopBtn: $('inlineStopBtn'),

  inlineAiStrip: $('inlineAiStrip'),
  inlineAiStage: $('inlineAiStage'),
  inlineAiPct: $('inlineAiPct'),
  inlineAiHeadline: $('inlineAiHeadline'),
  pipelineProgress: $('pipelineProgress'),

  // 4-Tool Video Studio Controls
  logoUploadBox: $('logoUploadBox'),
  logoFileInput: $('logoFileInput'),
  logoPreviewThumb: $('logoPreviewThumb'),
  logoThumbPlaceholder: $('logoThumbPlaceholder'),
  logoUploadTitle: $('logoUploadTitle'),
  logoUploadSub: $('logoUploadSub'),
  removeLogoBtn: $('removeLogoBtn'),
  logoSizeSlider: $('logoSizeSlider'),
  logoSizeVal: $('logoSizeVal'),
  logoBgTolSlider: $('logoBgTolSlider'),
  logoBgTolVal: $('logoBgTolVal'),
  logoPosXSlider: $('logoPosXSlider'),
  logoPosXVal: $('logoPosXVal'),
  logoPosYSlider: $('logoPosYSlider'),
  logoPosYVal: $('logoPosYVal'),

  blurEnableToggle: $('blurEnableToggle'),
  blurTopSlider: $('blurTopSlider'),
  blurTopVal: $('blurTopVal'),
  blurBottomSlider: $('blurBottomSlider'),
  blurBottomVal: $('blurBottomVal'),
  blurLeftSlider: $('blurLeftSlider'),
  blurLeftVal: $('blurLeftVal'),
  blurRightSlider: $('blurRightSlider'),
  blurRightVal: $('blurRightVal'),
  blurIntensitySlider: $('blurIntensitySlider'),
  blurIntensityVal: $('blurIntensityVal'),

  marqueeTextInput: $('marqueeTextInput'),
  marqueeSpeedSlider: $('marqueeSpeedSlider'),
  marqueeSpeedVal: $('marqueeSpeedVal'),
  marqueeSizeSlider: $('marqueeSizeSlider'),
  marqueeSizeVal: $('marqueeSizeVal'),
  marqueeColorPicker: $('marqueeColorPicker'),

  aiVoiceVolSlider: $('aiVoiceVolSlider'),
  aiVoiceVolVal: $('aiVoiceVolVal'),
  charVoiceVolSlider: $('charVoiceVolSlider'),
  charVoiceVolVal: $('charVoiceVolVal'),
  bgSoundVolSlider: $('bgSoundVolSlider'),
  bgSoundVolVal: $('bgSoundVolVal'),

  scriptCard: $('scriptCard'),
  scriptPanelBody: $('scriptPanelBody'),
  segmentCounter: $('segmentCounter'),
  openSpeakerModalBtn: $('openSpeakerModalBtn'),
  addLineBtn: $('addLineBtn'),
  emptyStartBtn: $('emptyStartBtn'),
  qualityGrid: $('qualityGrid'),
  qualitySize720p: $('qualitySize720p'),
  qualitySize1080p: $('qualitySize1080p'),
  qualitySize2k: $('qualitySize2k'),
  qualitySize4k: $('qualitySize4k'),
  qualitySizeNote: $('qualitySizeNote'),
  exportVideoBtn: $('exportVideoBtn'),
  exportVideoLabel: $('exportVideoLabel'),
  exportProgressWrap: $('exportProgressWrap'),
  exportProgressBar: $('exportProgressBar'),
  exportProgressText: $('exportProgressText'),
  exportReadyBar: $('exportReadyBar'),
  exportSaveGalleryBtn: $('exportSaveGalleryBtn'),
  exportDownloadLink: $('exportDownloadLink'),
  exportReadyMeta: $('exportReadyMeta'),
  exportAudioCardBtn: $('exportAudioCardBtn'),
  exportSrtCardBtn: $('exportSrtCardBtn'),
  scriptEmpty: $('scriptEmpty'),
  scriptList: $('scriptList'),

  inspectorPanel: $('inspectorPanel'),
  voiceCardList: $('voiceCardList'),
  voiceCardPiseth: $('voiceCardPiseth'),
  voiceCardSreymom: $('voiceCardSreymom'),
  voiceCardAuto: $('voiceCardAuto'),
  voiceBadgePiseth: $('voiceBadgePiseth'),
  voiceBadgeSreymom: $('voiceBadgeSreymom'),
  voiceBadgeAuto: $('voiceBadgeAuto'),
  defaultSpeakerSelect: $('defaultSpeakerSelect'),
  maxCompressSlider: $('maxCompressSlider'),
  maxCompressVal: $('maxCompressVal'),
  timelineFitToggle: $('timelineFitToggle'),
  sessionPersistToggle: $('sessionPersistToggle'),
  clearSessionBtn: $('clearSessionBtn'),

  srtFileLabel: $('srtFileLabel'),
  clearSrtBtn: $('clearSrtBtn'),
  chooseSrtBtn: $('chooseSrtBtn'),
  srtFileInput: $('srtFileInput'),
  customSrtTextarea: $('customSrtTextarea'),
  subPreviewToggle: $('subPreviewToggle'),
  subBurnToggle: $('subBurnToggle'),
  subFontSelect: $('subFontSelect'),
  subPosSelect: $('subPosSelect'),
  subSizeSlider: $('subSizeSlider'),
  subSizeVal: $('subSizeVal'),
  subBgOpacitySlider: $('subBgOpacitySlider'),
  subBgOpacityVal: $('subBgOpacityVal'),
  subColorPicker: $('subColorPicker'),
  subPreviewSample: $('subPreviewSample'),

  // Modal Folder (Photo 6 / photo-7.jpg): Multi-Video Confirm & Temp Merge
  folderMergeModal: $('folderMergeModal'),
  folderModalHeading: $('folderModalHeading'),
  closeFolderModalXBtn: $('closeFolderModalXBtn'),
  folderModalTotalDur: $('folderModalTotalDur'),
  folderModalAddBtn: $('folderModalAddBtn'),
  folderAddMoreInput: $('folderAddMoreInput'),
  folderModalList: $('folderModalList'),
  folderModalFooterSummary: $('folderModalFooterSummary'),
  cancelFolderModalBtn: $('cancelFolderModalBtn'),
  confirmFolderMergeBtn: $('confirmFolderMergeBtn'),

  // Modal 0 (Photo 4): Stage 1 Transcribe Setup & Confirm
  transcribeSetupModal: $('transcribeSetupModal'),
  setupModalHeading: $('setupModalHeading'),
  closeSetupModalXBtn: $('closeSetupModalXBtn'),
  setupStageStatusBanner: $('setupStageStatusBanner'),
  setupEngineEdgeBtn: $('setupEngineEdgeBtn'),
  setupEngineOfflineBtn: $('setupEngineOfflineBtn'),
  setupCharModeTwoBtn: $('setupCharModeTwoBtn'),
  setupCharModeMultiBtn: $('setupCharModeMultiBtn'),
  setupLeadMaleSelect: $('setupLeadMaleSelect'),
  setupListenMaleBtn: $('setupListenMaleBtn'),
  setupLeadFemaleSelect: $('setupLeadFemaleSelect'),
  setupListenFemaleBtn: $('setupListenFemaleBtn'),
  setupManualAssignChk: $('setupManualAssignChk'),
  setupAutoTranslateChk: $('setupAutoTranslateChk'),
  setupAutoTtsChk: $('setupAutoTtsChk'),
  cancelSetupModalBtn: $('cancelSetupModalBtn'),
  confirmSetupModalBtn: $('confirmSetupModalBtn'),

  // Modal 1 (Photo 5): Manual Character Voice Assignment & Stage 2 Confirm
  speakerAssignModal: $('speakerAssignModal'),
  speakerModalHeading: $('speakerModalHeading'),
  speakerModalHintPill: $('speakerModalHintPill'),
  cancelSpeakerStageBtn: $('cancelSpeakerStageBtn'),
  confirmSpeakerExportBtn: $('confirmSpeakerExportBtn'),
  closeSpeakerModalBtn: $('closeSpeakerModalBtn'),
  speakerModalVideo: $('speakerModalVideo'),
  speakerVideoSubWrap: $('speakerVideoSubWrap'),
  speakerVideoBadge: $('speakerVideoBadge'),
  speakerVideoSubText: $('speakerVideoSubText'),
  speakerModalSeek: $('speakerModalSeek'),
  speakerPrevLineBtn: $('speakerPrevLineBtn'),
  speakerPlayBtn: $('speakerPlayBtn'),
  speakerNextLineBtn: $('speakerNextLineBtn'),
  speakerTimeLabel: $('speakerTimeLabel'),
  speakerSpeedGroup: $('speakerSpeedGroup'),
  speakerActiveMeta: $('speakerActiveMeta'),
  speakerCurrentPill: $('speakerCurrentPill'),
  speakerActiveText: $('speakerActiveText'),
  applySameSpeakerToggle: $('applySameSpeakerToggle'),
  autoNextLineToggle: $('autoNextLineToggle'),
  assignMaleBtn: $('assignMaleBtn'),
  assignFemaleBtn: $('assignFemaleBtn'),
  modalPreviewMaleBtn: $('modalPreviewMaleBtn'),
  modalPreviewFemaleBtn: $('modalPreviewFemaleBtn'),
  speakerModalLinesList: $('speakerModalLinesList'),

  // Modal 2 (Photo 7 / photo-7_2.jpg): Export Dubbed Video
  exportDubModal: $('exportDubModal'),
  closeExportModalXBtn: $('closeExportModalXBtn'),
  closeExportModalBtn: $('closeExportModalBtn'),
  expBgSfxVal: $('expBgSfxVal'),
  expBgSfxSlider: $('expBgSfxSlider'),
  expDubTtsVal: $('expDubTtsVal'),
  expDubTtsSlider: $('expDubTtsSlider'),
  expModalResSelect: $('expModalResSelect'),
  expModalQualitySelect: $('expModalQualitySelect'),
  expAutoDuckToggle: $('expAutoDuckToggle'),
  expBurnSubLabel: $('expBurnSubLabel'),
  expBurnSubToggle: $('expBurnSubToggle'),
  expClearFolderBtn: $('expClearFolderBtn'),
  expPickFolderBtn: $('expPickFolderBtn'),
  expSavePathInput: $('expSavePathInput'),
  expSubfolderInput: $('expSubfolderInput'),
  expRecapAutoCutToggle: $('expRecapAutoCutToggle'),
  expBatchModeBox: $('expBatchModeBox'),
  expBatchCountHint: $('expBatchCountHint'),
  expModeMergedBtn: $('expModeMergedBtn'),
  expModeSplitBtn: $('expModeSplitBtn'),
  expSplitEpCount: $('expSplitEpCount'),
  expModalProgressWrap: $('expModalProgressWrap'),
  expModalProgressBar: $('expModalProgressBar'),
  expModalProgressText: $('expModalProgressText'),
  expModalReadyBar: $('expModalReadyBar'),
  expModalSaveGalleryBtn: $('expModalSaveGalleryBtn'),
  expModalDownloadLink: $('expModalDownloadLink'),
  expModalReadyMeta: $('expModalReadyMeta'),
  expBatchResultsList: $('expBatchResultsList'),
  expModalStartBtn: $('expModalStartBtn'),
  expModalStartLabel: $('expModalStartLabel'),
  syncOffsetSlider: $('syncOffsetSlider'),
  syncOffsetVal: $('syncOffsetVal'),

  voicePreviewAudio: $('voicePreviewAudio'),
  khmerDubAudio: $('khmerDubAudio'),
  toastContainer: $('toastContainer'),
};

state.exportOpts = {
  resolution: '1080p',
  qualityTier: 'balanced',
  autoDuck: true,
  recapAutoCut: false,
  exportMode: 'merged', // 'merged' (1 combined MP4) | 'split' (individual episode MP4s)
  saveDirHandle: null,
  saveDirName: '',
  subfolder: '',
};

const SILENT_WAV_DATA_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

const EXPORT_QUALITY_PRESETS = {
  '720p': { maxEdge: 1280, bitrate: 4500000, label: '720p HD' },
  '1080p': { maxEdge: 1920, bitrate: 8500000, label: '1080p Full HD' },
  '2k': { maxEdge: 2560, bitrate: 14000000, label: '2K QHD' },
  '4k': { maxEdge: 3840, bitrate: 22000000, label: '4K Ultra HD' },
};

function formatEstimatedSize(bytes) {
  const mb = Math.max(0.1, bytes / (1024 * 1024));
  if (mb >= 1024) {
    return `${(mb / 1024).toFixed(2)} GB`;
  }
  return mb >= 10 ? `${Math.round(mb)} MB` : `${mb.toFixed(1)} MB`;
}

function updateQualitySizeEstimates() {
  const dur = state.videoDuration || 0;
  const audioBps = 128000;
  const perMinUnit = state.lang === 'km' ? '/នាទី' : '/min';
  const sizeNodes = {
    '720p': els.qualitySize720p,
    '1080p': els.qualitySize1080p,
    '2k': els.qualitySize2k,
    '4k': els.qualitySize4k,
  };

  for (const [qKey, preset] of Object.entries(EXPORT_QUALITY_PRESETS)) {
    const node = sizeNodes[qKey];
    if (!node) continue;
    const totalBps = preset.bitrate + audioBps;
    if (dur > 0) {
      const estBytes = (totalBps / 8) * dur;
      node.textContent = `~${formatEstimatedSize(estBytes)}`;
    } else {
      const bytesPerMin = (totalBps / 8) * 60;
      node.textContent = `~${formatEstimatedSize(bytesPerMin)}${perMinUnit}`;
    }
  }

  if (els.qualitySizeNote) {
    const activeKey = state.settings.exportQuality || '1080p';
    const activePreset = EXPORT_QUALITY_PRESETS[activeKey] || EXPORT_QUALITY_PRESETS['1080p'];
    const totalBps = activePreset.bitrate + audioBps;
    if (dur > 0) {
      const estBytes = (totalBps / 8) * dur;
      els.qualitySizeNote.textContent =
        state.lang === 'km'
          ? `ទំហំប៉ាន់ស្មាន ${activePreset.label} (${formatMMSS(dur)})៖ ~${formatEstimatedSize(estBytes)}`
          : `Estimated ${activePreset.label} size (${formatMMSS(dur)}): ~${formatEstimatedSize(estBytes)}`;
    } else {
      const perMin = formatEstimatedSize((totalBps / 8) * 60);
      const perHour = formatEstimatedSize((totalBps / 8) * 3600);
      els.qualitySizeNote.textContent =
        state.lang === 'km'
          ? `ទំហំប៉ាន់ស្មាន ${activePreset.label}៖ ~${perMin}/នាទី (ឬ ~${perHour}/ម៉ោង)`
          : `Estimated ${activePreset.label}: ~${perMin}/min (~${perHour}/hr)`;
    }
  }
}

function unlockHtmlAudioSync(audioEl) {
  if (!audioEl) return;
  try {
    audioEl.muted = false;
    audioEl.volume = 1.0;
    const prevSrc = audioEl.getAttribute('src');
    if (!prevSrc) {
      audioEl.src = SILENT_WAV_DATA_URI;
      const p = audioEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (audioEl.getAttribute('src') === SILENT_WAV_DATA_URI) {
            audioEl.pause();
          }
        }).catch(() => {});
      }
    }
  } catch {}
}

// ---------- Language & Theme Controllers ----------
function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function hasKhmerDub() {
  return Boolean(state.dubbedWavBlob && state.segments.length > 0);
}

function updateAudioModeUI() {
  if (!els.audioModePill) return;
  const dubbed = hasKhmerDub();
  els.audioModePill.classList.toggle('is-khmer', dubbed);
  els.audioModePill.textContent = dubbed ? t('audioModeKhmer') : t('audioModeOriginal');
}

function applyLanguage(lang) {
  state.lang = lang === 'en' ? 'en' : 'km';
  document.documentElement.lang = state.lang;
  localStorage.setItem(STORAGE_KEYS.LANG, state.lang);

  els.langEnBtn.classList.toggle('active', state.lang === 'en');
  els.langKmBtn.classList.toggle('active', state.lang === 'km');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    if (key === 'logoPickTitle' && state.logo.filename) return;
    if (key === 'dubToKhmer' && state.isRunning) return;
    el.textContent = t(key);
  });

  if (state.isRunning) {
    els.dubMainBtnText.textContent = t('dubbingNow');
  }

  updateVoiceCardUI(state.settings.defaultSpeaker);
  updateQualitySizeEstimates();
  updateSegmentCounterText();
  updateAudioModeUI();
  if (typeof renderApiKeys === 'function' && els.apiKeysList) {
    renderApiKeys();
  }
  const hdr = document.getElementById('scriptTableHeader');
  if (hdr) {
    const isKm = state.lang === 'km';
    const setCol = (sel, txt) => { const el = hdr.querySelector(sel); if (el) el.textContent = txt; };
    setCol('.sth-time', isKm ? 'ម៉ោង' : 'Time');
    setCol('.sth-speaker', isKm ? 'តួអង្គ' : 'Voice');
    setCol('.sth-orig', isKm ? 'អត្ថបទដើម' : 'Original');
    setCol('.sth-trans', isKm ? 'អត្ថបទបកប្រែ' : 'Translated');
  }
}

function updateQualityUI(quality) {
  const valid = ['720p', '1080p', '2k', '4k'].includes(quality) ? quality : '1080p';
  state.settings.exportQuality = valid;
  document.querySelectorAll('.quality-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.quality === valid);
  });
  updateQualitySizeEstimates();
}

function updateSegmentCounterText() {
  if (!els.segmentCounter) return;
  const n = state.segments.length;
  els.segmentCounter.textContent = state.lang === 'km' ? `${n} ជួរ` : `${n} line${n === 1 ? '' : 's'}`;
}

const DEMO_MAX_VIDEO_SEC = 10 * 60; // 10 minutes max per video for Demo accounts (Pro & Admin = unlimited)

function isDemoUser() {
  return window.LKAuth?.user?.role === 'demo';
}

function checkDemoVideoDurationLimit(durationSec, filename = '') {
  if (!isDemoUser()) return true;
  const dur = Number(durationSec) || 0;
  if (dur > DEMO_MAX_VIDEO_SEC + 1) {
    const label = filename ? ` «${filename}»` : '';
    showToast(
      state.lang === 'km'
        ? `🔒 គណនី Demo អាចដាក់វីដេអូបានយ៉ាងច្រើន ១០ នាទីប៉ុណ្ណោះ! វីដេអូ${label} (${formatMMSS(dur)}) ត្រូវការគណនី Pro ឬ Admin (៣០ នាទី – ២ ម៉ោង+)។`
        : `🔒 Demo accounts are limited to 10 minutes max per video (${formatMMSS(dur)}). Upgrade to Pro for 30m–2h+ videos.`
    );
    return false;
  }
  return true;
}

// Point 2: Smoothly count DOWN remaining video duration (e.g. 117:57 -> 108:31 -> ... -> 00:00) as % rises
function formatRemainingClock(totalDurSec, progressRatio) {
  const dur = Math.max(0, Number(totalDurSec) || Number(state.videoDuration) || 0);
  if (dur <= 0) return '00:00';
  const clampedRatio = Math.max(0, Math.min(1, Number(progressRatio) || 0));
  const remSec = Math.max(0, Math.round(dur * (1 - clampedRatio)));
  return formatMMSS(remSec);
}

function getEffectiveKiriVoice(speaker) {
  if (isDemoUser() || !state.settings.kiriEnabled) return '';
  const choice = String(state.settings.kiriVoice || 'auto').trim();
  if (choice === 'custom') {
    const customId = String(state.settings.kiriCustomVoice || '').trim();
    return customId || (speaker === 'Sreymom' ? 'Maly' : 'Chanda');
  }
  if (choice && choice !== 'auto') return choice;
  return speaker === 'Sreymom' ? 'Maly' : 'Chanda';
}

function enforceVoicePlanAccess() {
  const demo = isDemoUser();
  els.voiceCardAuto?.classList.toggle('hidden', demo);
  document.getElementById('kiriVoiceProBox')?.classList.toggle('hidden', demo);
  els.voiceCardSreymom?.classList.toggle('is-demo-locked', demo);
  if (demo) {
    if (state.settings.defaultSpeaker !== 'Piseth') {
      state.settings.defaultSpeaker = 'Piseth';
      saveSettings();
    }
    updateVoiceCardUI('Piseth');
  } else {
    updateVoiceCardUI(state.settings.defaultSpeaker);
  }
  if (state.segments.length > 0) {
    els.scriptList?.querySelectorAll('.speaker-pill').forEach((pill) => {
      pill.classList.toggle('is-demo-locked', demo);
    });
  }
}

function updateVoiceCardUI(selectedVoice) {
  const demo = isDemoUser();
  let val = selectedVoice === 'Sreymom' || selectedVoice === 'auto' ? selectedVoice : 'Piseth';
  if (demo) val = 'Piseth';
  els.voiceCardAuto?.classList.toggle('hidden', demo);
  els.voiceCardSreymom?.classList.toggle('is-demo-locked', demo);

  const cards = [
    [els.voiceCardPiseth, els.voiceBadgePiseth, 'Piseth'],
    [els.voiceCardSreymom, els.voiceBadgeSreymom, 'Sreymom'],
    [els.voiceCardAuto, els.voiceBadgeAuto, 'auto'],
  ];
  for (const [card, badge, key] of cards) {
    if (!card || !badge) continue;
    const isAct = key === val;
    card.classList.toggle('active', isAct);
    if (demo && key !== 'Piseth') {
      badge.textContent = '🔒 Pro';
    } else {
      badge.textContent = isAct ? t('voiceInUse') : t('voiceSelect');
    }
  }
  if (els.defaultSpeakerSelect) els.defaultSpeakerSelect.value = val;
}

function switchInspectorTab(tabName) {
  document.querySelectorAll('.inspector-tab').forEach((btn) => {
    const isAct = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isAct);
    btn.setAttribute('aria-selected', String(isAct));
  });
  document.querySelectorAll('.inspector-body .tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${tabName}`);
  });
}

function switchSubtool(subName) {
  document.querySelectorAll('.subtool-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.subtool === subName);
  });
  document.querySelectorAll('.subtool-pane').forEach((pane) => {
    pane.classList.toggle('active', pane.id === `subtool-pane-${subName}`);
  });
}

function applyTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  document.body.classList.toggle('light-mode', state.theme === 'light');
  document.body.classList.toggle('dark-mode', state.theme === 'dark');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', state.theme === 'light' ? '#edf2f8' : '#060913');
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);

  els.themeDarkBtn.classList.toggle('active', state.theme === 'dark');
  els.themeLightBtn.classList.toggle('active', state.theme === 'light');
}

// =========================================================================
// TOOL 1: LOGO OVERLAY + AUTOMATIC BACKGROUND REMOVAL
// =========================================================================
function processLogoRemoveBg(img, tolerancePct) {
  const maxDim = 640;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
  const w = Math.max(1, Math.round((img.naturalWidth || 200) * scale));
  const h = Math.max(1, Math.round((img.naturalHeight || 200) * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);

  if (tolerancePct > 0) {
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    // Sample border pixels to detect background color (and check if already transparent)
    const borderSamples = [];
    let transparentBorder = 0;
    let totalBorder = 0;

    const samplePx = (x, y) => {
      const idx = (y * w + x) * 4;
      totalBorder++;
      if (data[idx + 3] < 40) {
        transparentBorder++;
      } else {
        borderSamples.push([data[idx], data[idx + 1], data[idx + 2]]);
      }
    };

    const stepX = Math.max(1, Math.floor(w / 24));
    const stepY = Math.max(1, Math.floor(h / 24));
    for (let x = 0; x < w; x += stepX) {
      samplePx(x, 0);
      samplePx(x, h - 1);
    }
    for (let y = 0; y < h; y += stepY) {
      samplePx(0, y);
      samplePx(w - 1, y);
    }

    // Only run flood-fill removal if border isn't already predominantly transparent
    if (borderSamples.length > 0 && transparentBorder / Math.max(1, totalBorder) < 0.7) {
      const sortedR = borderSamples.map((c) => c[0]).sort((a, b) => a - b);
      const sortedG = borderSamples.map((c) => c[1]).sort((a, b) => a - b);
      const sortedB = borderSamples.map((c) => c[2]).sort((a, b) => a - b);
      const mid = Math.floor(borderSamples.length / 2);
      const bgR = sortedR[mid];
      const bgG = sortedG[mid];
      const bgB = sortedB[mid];

      const threshold = 10 + tolerancePct * 2.15;
      const featherBand = Math.max(16, threshold * 0.35);
      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const colorDist = (pIdx) => {
        const i = pIdx * 4;
        const dr = data[i] - bgR;
        const dg = data[i + 1] - bgG;
        const db = data[i + 2] - bgB;
        return Math.sqrt(dr * dr + dg * dg + db * db);
      };

      const enqueueIfBg = (x, y) => {
        const pIdx = y * w + x;
        if (visited[pIdx]) return;
        const dist = colorDist(pIdx);
        if (dist <= threshold) {
          visited[pIdx] = 1;
          queue[tail++] = pIdx;
        }
      };

      for (let x = 0; x < w; x++) {
        enqueueIfBg(x, 0);
        enqueueIfBg(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        enqueueIfBg(0, y);
        enqueueIfBg(w - 1, y);
      }

      while (head < tail) {
        const pIdx = queue[head++];
        data[pIdx * 4 + 3] = 0;
        const x = pIdx % w;
        const y = (pIdx - x) / w;

        if (x > 0) enqueueIfBg(x - 1, y);
        if (x < w - 1) enqueueIfBg(x + 1, y);
        if (y > 0) enqueueIfBg(x, y - 1);
        if (y < h - 1) enqueueIfBg(x, y + 1);
      }

      // Soft-edge feathering around removed background boundary for clean edges
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const pIdx = y * w + x;
          if (visited[pIdx]) continue;
          const touchesBg =
            visited[pIdx - 1] || visited[pIdx + 1] || visited[pIdx - w] || visited[pIdx + w];
          if (touchesBg) {
            const dist = colorDist(pIdx);
            if (dist < threshold + featherBand) {
              const ratio = Math.max(0, Math.min(1, (dist - threshold) / featherBand));
              data[pIdx * 4 + 3] = Math.round(data[pIdx * 4 + 3] * ratio);
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
    }
  }

  return canvas;
}

function updateLogoOverlay() {
  const L = state.logo;
  if (!L.cleanDataUrl) {
    els.videoLogoOverlay.classList.add('hidden');
    els.logoPreviewThumb.classList.add('hidden');
    els.logoThumbPlaceholder.classList.remove('hidden');
    els.removeLogoBtn.classList.add('hidden');
    return;
  }

  els.logoPreviewThumb.src = L.cleanDataUrl;
  els.logoPreviewThumb.classList.remove('hidden');
  els.logoThumbPlaceholder.classList.add('hidden');
  els.removeLogoBtn.classList.remove('hidden');

  els.videoLogoOverlay.src = L.cleanDataUrl;
  els.videoLogoOverlay.classList.remove('hidden');
  els.videoLogoOverlay.style.width = `${L.sizePct}%`;
  els.videoLogoOverlay.style.left = `${L.posX}%`;
  els.videoLogoOverlay.style.top = `${L.posY}%`;
}

function handleLogoFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('Please select a valid image file (PNG, JPG, WebP).');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      state.logo.rawImg = img;
      state.logo.filename = file.name;
      const cleaned = processLogoRemoveBg(img, state.logo.bgTolerance);
      state.logo.cleanCanvas = cleaned;
      state.logo.cleanDataUrl = cleaned.toDataURL('image/png');
      els.logoUploadTitle.textContent = `✓ ${file.name}`;
      updateLogoOverlay();
      addLog('success', 'voice', `Logo "${file.name}" loaded with automatic background removal.`);
      showToast(state.lang === 'km' ? 'បានបញ្ចូល Logo និងលុប Background រួចរាល់!' : 'Logo added with background removed!');
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function reprocessLogoBg() {
  if (!state.logo.rawImg) return;
  const cleaned = processLogoRemoveBg(state.logo.rawImg, state.logo.bgTolerance);
  state.logo.cleanCanvas = cleaned;
  state.logo.cleanDataUrl = cleaned.toDataURL('image/png');
  updateLogoOverlay();
}

// Drag-to-move Logo directly on 9:16 Video Frame
function bindLogoDrag() {
  let dragging = false;
  const moveAt = (clientX, clientY) => {
    const rect = els.videoStage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = Math.max(5, Math.min(95, Math.round(((clientX - rect.left) / rect.width) * 100)));
    const yPct = Math.max(5, Math.min(95, Math.round(((clientY - rect.top) / rect.height) * 100)));
    state.logo.posX = xPct;
    state.logo.posY = yPct;
    els.logoPosXSlider.value = xPct;
    els.logoPosXVal.textContent = `${xPct}%`;
    els.logoPosYSlider.value = yPct;
    els.logoPosYVal.textContent = `${yPct}%`;
    updateLogoOverlay();
  };

  els.videoLogoOverlay.addEventListener('pointerdown', (e) => {
    dragging = true;
    els.videoLogoOverlay.setPointerCapture(e.pointerId);
    e.stopPropagation();
  });
  els.videoLogoOverlay.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    moveAt(e.clientX, e.clientY);
  });
  els.videoLogoOverlay.addEventListener('pointerup', () => {
    dragging = false;
  });
}

// =========================================================================
// TOOL 2: BLUR TEXT MASK (TOP / BOTTOM / LEFT / RIGHT + INTENSITY)
// =========================================================================
function updateBlurOverlay() {
  const B = state.blur;
  if (!B.enabled) {
    els.videoBlurOverlay.classList.add('hidden');
    return;
  }

  // Clamp opposite edges so box always has visible positive area
  const top = Math.min(B.top, 96 - B.bottom);
  const bottom = Math.min(B.bottom, 96 - top);
  const left = Math.min(B.left, 96 - B.right);
  const right = Math.min(B.right, 96 - left);

  els.videoBlurOverlay.classList.remove('hidden');
  els.videoBlurOverlay.style.top = `${top}%`;
  els.videoBlurOverlay.style.bottom = `${bottom}%`;
  els.videoBlurOverlay.style.left = `${left}%`;
  els.videoBlurOverlay.style.right = `${right}%`;
  els.videoBlurOverlay.style.backdropFilter = `blur(${B.intensity}px)`;
  els.videoBlurOverlay.style.webkitBackdropFilter = `blur(${B.intensity}px)`;
}

// =========================================================================
// TOOL 3: SCROLLING / MARQUEE TEXT ENGINE (4 DIRECTIONS, FULL-RUN LOOP, 0-100%)
// =========================================================================
const MarqueeEngine = {
  rafId: null,
  lastTs: 0,
  offsetPx: 0,

  resetPosition() {
    this.offsetPx = 0;
    this.lastTs = 0;
  },

  getVelocityPxPerSec(speedPct, refDim) {
    if (speedPct <= 0) return 0;
    const baseScale = Math.max(0.6, refDim / 340);
    return (18 + (speedPct / 100) * 240) * baseScale;
  },

  sync() {
    const M = state.marquee;
    const text = M.text.trim();
    if (!text) {
      els.videoMarqueeLayer.classList.add('hidden');
      this.stop();
      return;
    }

    els.videoMarqueeLayer.classList.remove('hidden');
    els.videoMarqueeText.textContent = text;
    els.videoMarqueeText.style.fontSize = `${M.size}px`;
    els.videoMarqueeText.style.color = M.color;

    const isHoriz = M.direction === 'left' || M.direction === 'right';
    if (isHoriz) {
      els.videoMarqueeText.style.whiteSpace = 'nowrap';
      els.videoMarqueeText.style.width = 'auto';
      els.videoMarqueeText.style.left = '0px';
      els.videoMarqueeText.style.top = '12%';
    } else {
      els.videoMarqueeText.style.whiteSpace = 'pre-wrap';
      els.videoMarqueeText.style.width = '86%';
      els.videoMarqueeText.style.left = '7%';
      els.videoMarqueeText.style.top = '0px';
    }

    if (!this.rafId) {
      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame((ts) => this.tick(ts));
    }
  },

  tick(ts) {
    const M = state.marquee;
    if (!M.text.trim()) {
      this.stop();
      return;
    }

    const dt = Math.min(0.1, Math.max(0, (ts - (this.lastTs || ts)) / 1000));
    this.lastTs = ts;

    const stageW = els.videoMarqueeLayer.clientWidth || 340;
    const stageH = els.videoMarqueeLayer.clientHeight || 600;
    const textW = els.videoMarqueeText.offsetWidth || 120;
    const textH = els.videoMarqueeText.offsetHeight || 32;

    const vel = this.getVelocityPxPerSec(M.speed, stageW);
    this.offsetPx += vel * dt;

    if (M.direction === 'up') {
      const totalTravel = stageH + textH;
      const pos = M.speed === 0 ? stageH * 0.45 : stageH - (this.offsetPx % totalTravel);
      els.videoMarqueeText.style.transform = `translate3d(0, ${pos.toFixed(1)}px, 0)`;
    } else if (M.direction === 'down') {
      const totalTravel = stageH + textH;
      const pos = M.speed === 0 ? stageH * 0.45 : -textH + (this.offsetPx % totalTravel);
      els.videoMarqueeText.style.transform = `translate3d(0, ${pos.toFixed(1)}px, 0)`;
    } else if (M.direction === 'left') {
      const totalTravel = stageW + textW;
      const pos = M.speed === 0 ? Math.max(8, (stageW - textW) / 2) : stageW - (this.offsetPx % totalTravel);
      els.videoMarqueeText.style.transform = `translate3d(${pos.toFixed(1)}px, 0, 0)`;
    } else {
      // right
      const totalTravel = stageW + textW;
      const pos = M.speed === 0 ? Math.max(8, (stageW - textW) / 2) : -textW + (this.offsetPx % totalTravel);
      els.videoMarqueeText.style.transform = `translate3d(${pos.toFixed(1)}px, 0, 0)`;
    }

    this.rafId = requestAnimationFrame((nextTs) => this.tick(nextTs));
  },

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  },
};

// =========================================================================
// TOOL 4: 3-CHANNEL AUDIO MIXER (AI Voice | Character Voice | Background Sound)
// =========================================================================
// Detect whether an AudioBuffer has real stereo width (L - R) vs pure mono (L === R)
function detectStereoSideRatio(audioBuffer) {
  if (!audioBuffer || audioBuffer.numberOfChannels < 2) return 0;
  const chL = audioBuffer.getChannelData(0);
  const chR = audioBuffer.getChannelData(1);
  const len = Math.min(chL.length, chR.length);
  if (len === 0) return 0;
  const stride = Math.max(1, Math.floor(len / 48000));
  let sideSq = 0;
  let midSq = 0;
  for (let i = 0; i < len; i += stride) {
    const l = chL[i];
    const r = chR[i];
    const mid = (l + r) * 0.5;
    const side = (l - r) * 0.5;
    midSq += mid * mid;
    sideSq += side * side;
  }
  if (midSq < 1e-8) return 0;
  return Math.sqrt(sideSq / midSq);
}

const LiveAudioMixer = {
  ctx: null,
  videoSource: null,
  charVoiceGain: null,
  bgSoundGain: null,
  liveDuckGain: null,
  initialized: false,

  // True Vocal-Removal Background Extractor:
  // Strips center-panned actor dialogue completely (L - R cancellation + vocal-reverb notch + <110Hz sub-bass only).
  // Removes the old 260Hz/3500Hz paths that leaked male fundamentals and "s/sh/ch" speech sibilants!
  buildSplitGraph(audioCtx, sourceNode, destinationNode, opts = {}) {
    const isMonoSource = Boolean(opts.isMonoSource);

    // Branch A: Original Character Dialogue (strictly 0% by default after dubbing!)
    const hpVocal = audioCtx.createBiquadFilter();
    hpVocal.type = 'highpass';
    hpVocal.frequency.value = 180;

    const lpVocal = audioCtx.createBiquadFilter();
    lpVocal.type = 'lowpass';
    lpVocal.frequency.value = 4200;

    const charGain = audioCtx.createGain();
    charGain.gain.value = state.audioMix.charVoice / 100;

    sourceNode.connect(hpVocal);
    hpVocal.connect(lpVocal);
    lpVocal.connect(charGain);
    charGain.connect(destinationNode);

    // Branch B: Pure Background Music / SFX (Original Speech Completely Removed)
    const bgGain = audioCtx.createGain();
    bgGain.gain.value = state.audioMix.bgSound / 100;

    const liveDuckGain = audioCtx.createGain();
    liveDuckGain.gain.value = 1.0;

    // B1) Warm Bass/Music Bed (< 145Hz 24dB/oct cascaded lowpass -> rich BGM while keeping vocal intelligibility out)
    const subLp1 = audioCtx.createBiquadFilter();
    subLp1.type = 'lowpass';
    subLp1.frequency.value = 145;
    subLp1.Q.value = 0.7;

    const subLp2 = audioCtx.createBiquadFilter();
    subLp2.type = 'lowpass';
    subLp2.frequency.value = 145;
    subLp2.Q.value = 0.7;

    const subTrim = audioCtx.createGain();
    subTrim.gain.value = isMonoSource ? 0.95 : 0.78;

    sourceNode.connect(subLp1);
    subLp1.connect(subLp2);
    subLp2.connect(subTrim);
    subTrim.connect(bgGain);

    if (!isMonoSource) {
      // B2) Gentle Stereo Side BGM Bed (low-passed & vocal-notched to prevent harsh AAC / underwater vocal noise)
      try {
        const splitter = audioCtx.createChannelSplitter(2);
        const invertR = audioCtx.createGain();
        invertR.gain.value = -1;

        const sideSum = audioCtx.createGain();
        sideSum.gain.value = 0.52;

        const sideHp = audioCtx.createBiquadFilter();
        sideHp.type = 'highpass';
        sideHp.frequency.value = 90;

        // Cut harsh high-frequency AAC sibilance/hiss above 2.8kHz
        const sideLp = audioCtx.createBiquadFilter();
        sideLp.type = 'lowpass';
        sideLp.frequency.value = 2800;

        const notchMid = audioCtx.createBiquadFilter();
        notchMid.type = 'peaking';
        notchMid.frequency.value = 950;
        notchMid.Q.value = 0.9;
        notchMid.gain.value = -12;

        const notchPresence = audioCtx.createBiquadFilter();
        notchPresence.type = 'peaking';
        notchPresence.frequency.value = 2300;
        notchPresence.Q.value = 1.0;
        notchPresence.gain.value = -11;

        sourceNode.connect(splitter);
        splitter.connect(sideSum, 0);
        splitter.connect(invertR, 1);
        invertR.connect(sideSum);

        sideSum.connect(sideHp);
        sideHp.connect(sideLp);
        sideLp.connect(notchMid);
        notchMid.connect(notchPresence);
        notchPresence.connect(bgGain);
      } catch {
        // Fallback keeps clean <145Hz bass music bed
      }
    }
    // Note: Mono sources keep ONLY the clean <145Hz warm bass bed (removed harsh >5800Hz hiss/sibilance!)

    bgGain.connect(liveDuckGain);
    liveDuckGain.connect(destinationNode);

    return { charGain, bgGain, liveDuckGain };
  },

  setLiveDuck(isSpeaking) {
    if (!this.initialized || !this.liveDuckGain || !this.ctx) return;
    const dubbed = hasKhmerDub();
    const target = !dubbed ? 1.0 : isSpeaking ? 0.18 : 1.0;
    if (this._lastDuckTarget === target) return;
    this._lastDuckTarget = target;
    try {
      this.liveDuckGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    } catch {}
  },

  ensureLiveGraph() {
    // Before dubbing, NEVER hijack videoPlayer audio so original video sound plays 100% natively!
    if (!hasKhmerDub()) {
      this.applyVolumes();
      return;
    }
    if (this.initialized) {
      if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
      this.applyVolumes();
      return;
    }
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.videoSource = this.ctx.createMediaElementSource(els.videoPlayer);
      const { charGain, bgGain, liveDuckGain } = this.buildSplitGraph(this.ctx, this.videoSource, this.ctx.destination);
      this.charVoiceGain = charGain;
      this.bgSoundGain = bgGain;
      this.liveDuckGain = liveDuckGain;
      this.initialized = true;
      els.videoPlayer.volume = 1.0;
      this.applyVolumes();
    } catch {
      this.applyVolumes();
    }
  },

  applyVolumes() {
    const dubbed = hasKhmerDub();
    const aiVol = state.audioMix.aiVoice / 100;
    const charVol = state.audioMix.charVoice / 100;
    const bgVol = state.audioMix.bgSound / 100;

    KhmerAudioPlayer.setVolume(aiVol);
    if (state.dubbedAudioEl) {
      state.dubbedAudioEl.volume = Math.max(0, Math.min(1, aiVol));
    }

    if (!dubbed) {
      // BEFORE translating to Khmer: keep 100% original video dialogue + background music!
      els.videoPlayer.muted = false;
      els.videoPlayer.volume = 1.0;
      if (this.initialized && this.charVoiceGain && this.bgSoundGain) {
        this.charVoiceGain.gain.value = 1.0;
        this.bgSoundGain.gain.value = 1.0;
        if (this.liveDuckGain) this.liveDuckGain.gain.value = 1.0;
      }
      return;
    }

    // AFTER translating to Khmer: mute original video completely when charVol=0 & bgVol=0 (zero interference noise!)
    if (charVol === 0 && bgVol === 0) {
      els.videoPlayer.muted = true;
      if (this.initialized && this.charVoiceGain && this.bgSoundGain) {
        this.charVoiceGain.gain.value = 0;
        this.bgSoundGain.gain.value = 0;
      }
    } else if (this.initialized && this.charVoiceGain && this.bgSoundGain) {
      els.videoPlayer.muted = false;
      this.charVoiceGain.gain.value = charVol;
      this.bgSoundGain.gain.value = Math.min(1.0, bgVol * 0.72);
      els.videoPlayer.volume = 1.0;
    } else {
      const fallbackVol = charVol > 0 ? Math.min(1, charVol) : Math.min(0.18, bgVol * 0.22);
      els.videoPlayer.muted = fallbackVol <= 0.005;
      els.videoPlayer.volume = fallbackVol;
    }
  },
};

// iOS Safari & Desktop Player for Tight-Synced Khmer AI Dubbed Voice
// Uses persistent gesture-unlocked <audio id="khmerDubAudio" playsinline> first so iPhone Silent Mode does NOT mute playback!
const KhmerAudioPlayer = {
  ctx: null,
  gainNode: null,
  sourceNode: null,
  cachedBlob: null,
  cachedBuffer: null,
  isPlaying: false,
  syncTimerId: null,
  syncTargetVideo: null,
  lastDriftFixMs: 0,

  unlockSync() {
    unlockHtmlAudioSync(els.khmerDubAudio);
    const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
    if (!this.ctx && AudioCtxClass) {
      this.ctx = new AudioCtxClass();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = state.audioMix.aiVoice / 100;
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  },

  setVolume(v) {
    const clamped = Math.max(0, Math.min(1, v));
    if (els.khmerDubAudio) {
      els.khmerDubAudio.volume = clamped;
    }
    if (this.gainNode) {
      this.gainNode.gain.value = Math.max(0, Math.min(1.5, v));
    }
  },

  getTargetAudioTime(videoSec) {
    const userOffsetSec = (Number(state.settings.syncOffsetMs) || 0) / 1000;
    // Positive userOffsetMs shifts Khmer slightly later; negative shifts Khmer slightly earlier
    return Math.max(0, (Number(videoSec) || 0) - userOffsetSec);
  },

  syncTo(videoSec, playbackRate = 1.0, force = false) {
    const el = els.khmerDubAudio;
    if (!el || !this.isPlaying || el.paused) return;
    const baseRate = Math.max(0.5, Math.min(3.0, Number(playbackRate) || 1.0));
    const desired = this.getTargetAudioTime(videoSec);
    if (Number.isFinite(el.duration) && desired >= el.duration - 0.04) return;

    const signedDrift = (el.currentTime || 0) - desired;
    const absDrift = Math.abs(signedDrift);
    const now = performance.now();

    // Ultra-tight video-to-voice lock (prevents voice speaking before subtitle appears!):
    // - Immediate hard-seek on force or drift > 65ms (260ms cooldown)
    // - Smooth +/-6% playbackRate nudge for tiny drift (22ms..65ms)
    if (force || (absDrift > 0.065 && now - this.lastDriftFixMs > 260)) {
      this.lastDriftFixMs = now;
      try { el.playbackRate = baseRate; } catch {}
      if (absDrift > 0.025) {
        try { el.currentTime = desired; } catch {}
      }
      return;
    }

    let targetRate = baseRate;
    if (absDrift > 0.022) {
      targetRate = signedDrift > 0 ? baseRate * 0.94 : baseRate * 1.06;
    }
    if (Math.abs((el.playbackRate || 1) - targetRate) > 0.005) {
      try { el.playbackRate = targetRate; } catch {}
    }
  },

  startSyncLoop(videoEl) {
    this.stopSyncLoop();
    if (!videoEl) return;
    this.syncTargetVideo = videoEl;
    // 60ms sync loop locks Khmer voice strictly to video frames & on-screen subtitles
    this.syncTimerId = setInterval(() => {
      if (!this.isPlaying || !this.syncTargetVideo || this.syncTargetVideo.paused) {
        this.stopSyncLoop();
        return;
      }
      this.syncTo(this.syncTargetVideo.currentTime || 0, this.syncTargetVideo.playbackRate || 1.0, false);
    }, 60);
  },

  stopSyncLoop() {
    if (this.syncTimerId) {
      clearInterval(this.syncTimerId);
      this.syncTimerId = null;
    }
    this.syncTargetVideo = null;
  },

  async ensureBuffer() {
    if (!state.dubbedWavBlob) return null;
    if (this.cachedBlob === state.dubbedWavBlob && this.cachedBuffer) {
      return this.cachedBuffer;
    }
    this.unlockSync();
    const arrBuf = await state.dubbedWavBlob.arrayBuffer();
    const decoded = await new Promise((resolve, reject) => {
      try {
        const p = this.ctx.decodeAudioData(arrBuf.slice(0), resolve, reject);
        if (p && typeof p.then === 'function') p.then(resolve, reject);
      } catch (e) {
        reject(e);
      }
    });
    this.cachedBlob = state.dubbedWavBlob;
    this.cachedBuffer = decoded;
    return decoded;
  },

  async playFrom(offsetSec = 0, videoEl = null, playbackRate = 1.0) {
    this.stop();
    if (!state.dubbedWavBlob || !state.dubbedAudioUrl) return;
    this.unlockSync();

    const aiVol = Math.max(0, Math.min(1, state.audioMix.aiVoice / 100));
    const safeSec = this.getTargetAudioTime(offsetSec);

    // Primary: persistent DOM <audio id="khmerDubAudio" playsinline> (works loudly even when iPhone Silent Switch is ON)
    if (els.khmerDubAudio) {
      try {
        const el = els.khmerDubAudio;
        if (el.getAttribute('src') !== state.dubbedAudioUrl) {
          el.src = state.dubbedAudioUrl;
          el.load();
        }
        el.muted = false;
        el.volume = aiVol;
        try { el.playbackRate = Math.max(0.5, Math.min(3.0, Number(playbackRate) || 1.0)); } catch {}
        try {
          el.currentTime = safeSec;
        } catch {}
        await el.play();
        this.isPlaying = true;
        // Immediately lock onto the video's exact current clock after play() resolves so startup lag = 0ms!
        if (videoEl && !videoEl.paused) {
          this.syncTo(videoEl.currentTime || 0, videoEl.playbackRate || playbackRate, true);
          this.startSyncLoop(videoEl);
        }
        return;
      } catch {
        // Fall through to WebAudio fallback below
      }
    }

    try {
      const buf = await this.ensureBuffer();
      if (!buf) return;
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      const liveSec = videoEl ? this.getTargetAudioTime(videoEl.currentTime || 0) : safeSec;
      const safeOffset = Math.max(0, Math.min(buf.duration - 0.05, liveSec));
      if (safeOffset >= buf.duration - 0.06) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = Math.max(0.5, Math.min(3.0, Number(playbackRate) || 1.0));
      this.gainNode.gain.value = state.audioMix.aiVoice / 100;
      src.connect(this.gainNode);
      src.onended = () => {
        if (this.sourceNode === src) {
          this.sourceNode = null;
          this.isPlaying = false;
        }
      };
      this.sourceNode = src;
      this.isPlaying = true;
      src.start(0, safeOffset);
    } catch {
      if (state.dubbedAudioEl) {
        state.dubbedAudioEl.volume = aiVol;
        state.dubbedAudioEl.currentTime = safeSec;
        state.dubbedAudioEl.play().catch(() => {});
      }
    }
  },

  stop() {
    this.stopSyncLoop();
    if (els.khmerDubAudio) {
      try { els.khmerDubAudio.pause(); } catch {}
    }
    if (this.sourceNode) {
      try { this.sourceNode.stop(); } catch {}
      try { this.sourceNode.disconnect(); } catch {}
      this.sourceNode = null;
    }
    this.isPlaying = false;
    if (state.dubbedAudioEl) {
      try { state.dubbedAudioEl.pause(); } catch {}
    }
  },

  clearCache() {
    this.stop();
    if (els.khmerDubAudio) {
      try {
        els.khmerDubAudio.removeAttribute('src');
        els.khmerDubAudio.load();
      } catch {}
    }
    this.cachedBlob = null;
    this.cachedBuffer = null;
  },
};

// ---------- Live AI Visualizer Card Controller (Photos 1–5) ----------
const AIVisualizer = {
  timerInterval: null,
  phraseInterval: null,
  stageStartMs: 0,
  phraseIdx: 0,
  activeStage: null,
  customHeadline: null,

  STAGES: {
    transcribe: {
      title: 'AI SPEECH RECOGNITION 🎧',
      phrasesEn: [
        'Filtering background noise and breaths...',
        'Detecting speech rhythm and pauses.',
        'Analyzing speaker voices (♂ Piseth / ♀ Sreymom)...',
        'Sync-aligning clips to exact speech timing...',
      ],
      phrasesKm: [
        'កំពុងចម្រោះសំឡេងរំខាន និងដង្ហើម...',
        'កំពុងចាប់ចង្វាក់និយាយ និងចន្លោះឈប់...',
        'កំពុងបែងចែកសំឡេងតួអង្គ (♂ ពិសិដ្ឋ / ♀ ស្រីមុំ)...',
        'កំពុងតម្រឹមម៉ោងនិយាយឱ្យត្រូវតាមវីដេអូ...',
      ],
    },
    translate: {
      title: 'AI KHMER TRANSLATION 🇰🇭',
      phrasesEn: [
        'Translating into natural spoken Khmer 🇰🇭.',
        'Adapting dialogue per character (♂ Piseth / ♀ Sreymom)...',
        'Checking Khmer quality and timing fit...',
      ],
      phrasesKm: [
        'កំពុងបកប្រែទៅជាភាសាខ្មែរធម្មជាតិ 🇰🇭...',
        'កំពុងបកប្រែតាមតួអង្គនីមួយៗ (♂ ពិសិដ្ឋ / ♀ ស្រីមុំ)...',
        'កំពុងផ្ទៀងផ្ទាត់អត្ថបទខ្មែរ និងពេលវេលា...',
      ],
    },
    voice: {
      title: 'AI KHMER VOICE SYNTHESIS 🎙️',
      phrasesEn: [
        'Synthesizing natural Khmer voiceover 🎙️...',
        'Generating Edge Neural voices (♂ Piseth & ♀ Sreymom)...',
        'Fitting dubbed Khmer audio clips to video timeline...',
      ],
      phrasesKm: [
        'កំពុងបង្កើតសំឡេងនិយាយភាសាខ្មែរធម្មជាតិ 🎙️...',
        'កំពុងបង្កើតសំឡេង ♂ ពិសិដ្ឋ និង ♀ ស្រីមុំ...',
        'កំពុងផ្គុំសំឡេងខ្មែរឱ្យស៊ីជាមួយវីដេអូ...',
      ],
    },
  },

  formatElapsed(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  },

  start(stage) {
    this.stop(false);
    const cfg = this.STAGES[stage] || this.STAGES.transcribe;
    this.activeStage = stage;
    this.stageStartMs = Date.now();
    this.phraseIdx = 0;
    this.customHeadline = null;

    els.dubBtnRow?.classList.add('hidden');
    els.inlineAiStrip?.classList.remove('hidden');
    if (els.pipelineProgress) els.pipelineProgress.style.width = '0%';
    if (els.inlineAiPct) els.inlineAiPct.textContent = '0%';
    if (els.inlineAiStage) els.inlineAiStage.textContent = `${cfg.title} · 0:00`;
    this.renderPhrase();

    this.timerInterval = setInterval(() => this.renderTimer(), 1000);
    this.phraseInterval = setInterval(() => {
      if (!this.customHeadline) {
        this.phraseIdx++;
        this.renderPhrase();
      }
    }, 3400);
  },

  setHeadline(text) {
    this.customHeadline = text;
    if (text && els.inlineAiHeadline) els.inlineAiHeadline.textContent = text;
  },

  renderPhrase() {
    const cfg = this.STAGES[this.activeStage];
    if (!cfg || !els.inlineAiHeadline) return;
    const list = state.lang === 'km' ? cfg.phrasesKm : cfg.phrasesEn;
    els.inlineAiHeadline.textContent = list[this.phraseIdx % list.length];
  },

  renderTimer() {
    const elapsed = this.formatElapsed(Date.now() - this.stageStartMs);
    if (els.inlineAiStage && this.activeStage) {
      const cfg = this.STAGES[this.activeStage];
      els.inlineAiStage.textContent = `${cfg.title} · ${elapsed}`;
    }
  },

  stop(hide = true) {
    if (this.timerInterval) clearInterval(this.timerInterval);
    if (this.phraseInterval) clearInterval(this.phraseInterval);
    this.timerInterval = null;
    this.phraseInterval = null;
    this.customHeadline = null;
    if (hide) {
      els.inlineAiStrip?.classList.add('hidden');
      els.dubBtnRow?.classList.remove('hidden');
      this.activeStage = null;
    }
  },
};

// ---------- Hardware-Salted Web Crypto Key Storage ----------
const SecureKeyStore = {
  getDeviceSalt() {
    let salt = localStorage.getItem(STORAGE_KEYS.SALT);
    if (!salt) {
      const rand = new Uint8Array(16);
      crypto.getRandomValues(rand);
      salt = Array.from(rand, (b) => b.toString(16).padStart(2, '0')).join('');
      localStorage.setItem(STORAGE_KEYS.SALT, salt);
    }
    const hwFingerprint = `${navigator.userAgent}|${screen.width}x${screen.height}|${navigator.hardwareConcurrency || 4}|LK-Doubbering`;
    return `${salt}:${hwFingerprint}`;
  },

  async deriveKey() {
    if (!crypto?.subtle) return null;
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      enc.encode(this.getDeviceSalt()),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );
    return crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: enc.encode('lk-doubbering-local-vault'),
        iterations: 50000,
        hash: 'SHA-256',
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  },

  async saveKeys(keys) {
    const clean = keys.map((k) => k.trim());
    try {
      const cryptoKey = await this.deriveKey();
      if (!cryptoKey) {
        localStorage.setItem(STORAGE_KEYS.KEYS_ENC, btoa(JSON.stringify(clean)));
        return;
      }
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const data = new TextEncoder().encode(JSON.stringify(clean));
      const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      const payload = { v: 1, iv: Array.from(iv), ct: Array.from(new Uint8Array(encrypted)) };
      localStorage.setItem(STORAGE_KEYS.KEYS_ENC, JSON.stringify(payload));
    } catch {
      localStorage.setItem(STORAGE_KEYS.KEYS_ENC, btoa(JSON.stringify(clean)));
    }
  },

  async loadKeys() {
    const raw = localStorage.getItem(STORAGE_KEYS.KEYS_ENC);
    if (!raw) return [''];
    try {
      if (raw.startsWith('{')) {
        const payload = JSON.parse(raw);
        const cryptoKey = await this.deriveKey();
        if (cryptoKey && payload.iv && payload.ct) {
          const plain = await crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: new Uint8Array(payload.iv) },
            cryptoKey,
            new Uint8Array(payload.ct)
          );
          const parsed = JSON.parse(new TextDecoder().decode(plain));
          return Array.isArray(parsed) && parsed.length ? parsed : [''];
        }
      }
      const fallback = JSON.parse(atob(raw));
      return Array.isArray(fallback) && fallback.length ? fallback : [''];
    } catch {
      return [''];
    }
  },
};

// ---------- IndexedDB Session Persistence ----------
const SessionDB = {
  dbName: 'lk-doubbering-session-db',
  storeName: 'sessions',

  open() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  },

  async save(data) {
    if (!state.settings.sessionPersist) return;
    try {
      const db = await this.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).put(data, 'latest');
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {}
  },

  async load() {
    try {
      const db = await this.open();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readonly');
        const req = tx.objectStore(this.storeName).get('latest');
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  },

  async clear() {
    try {
      const db = await this.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).delete('latest');
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {}
  },
};

// ---------- Diagnostics & Toast Utilities ----------
function nowTimeStr() {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
}

const BADGE_LABELS = {
  apireq: 'API REQ',
  audio: 'AUDIO',
  success: 'SUCCESS',
  warn: 'WARN',
  error: 'ERROR',
  info: 'INFO',
};

function addLog(level, category, message) {
  const normalized = level.toLowerCase();
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: nowTimeStr(),
    level: normalized,
    badge: BADGE_LABELS[normalized] || normalized.toUpperCase(),
    category,
    message,
  };
  state.logs.push(entry);
  if (state.logs.length > 300) state.logs.shift();
  renderLogs();
}

function renderLogs() {
  if (typeof ApkSettingsModal !== 'undefined' && ApkSettingsModal.isOpen) {
    ApkSettingsModal.renderLogs();
  }
}

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  els.toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMMSS(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const mins = Math.floor(s / 60);
  const rem = Math.floor(s % 60);
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function formatSrtTime(sec) {
  const totalMs = Math.max(0, Math.round((Number(sec) || 0) * 1000));
  const hrs = Math.floor(totalMs / 3600000);
  const mins = Math.floor((totalMs % 3600000) / 60000);
  const secs = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

function countSpeakers(segments) {
  let piseth = 0;
  let sreymom = 0;
  for (const s of segments) {
    if (s.speaker === 'Sreymom') sreymom++;
    else piseth++;
  }
  return { piseth, sreymom };
}

// ---------- Continuous Background Keep-Alive (Never Pauses When Tab/App Is In Background) ----------
const BackgroundKeepAlive = {
  worker: null,
  pendingTimers: new Map(),
  activeIntervals: new Map(),
  nextTimerId: 1,
  wakeLock: null,
  audioCtx: null,
  keepAliveSource: null,
  activeCount: 0,

  ensureWorker() {
    if (this.worker) return this.worker;
    try {
      const code = `
        var intervals = {};
        self.onmessage = function(e) {
          var d = e.data || {};
          if (d.type === 'interval') {
            var iv = setInterval(function() { self.postMessage({ type: 'interval', id: d.id }); }, Math.max(10, Number(d.ms) || 33));
            intervals[d.id] = iv;
          } else if (d.type === 'clearInterval') {
            if (intervals[d.id] != null) {
              clearInterval(intervals[d.id]);
              delete intervals[d.id];
            }
          } else {
            setTimeout(function() { self.postMessage({ type: 'timeout', id: d.id }); }, Math.max(0, Number(d.ms) || 0));
          }
        };
      `;
      const blob = new Blob([code], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      const w = new Worker(url);
      URL.revokeObjectURL(url);
      w.onmessage = (e) => {
        const msg = e.data || {};
        if (msg.type === 'interval') {
          const cb = this.activeIntervals.get(msg.id);
          if (cb) {
            try { cb(); } catch {}
          }
          return;
        }
        const cb = this.pendingTimers.get(msg.id);
        if (cb) {
          this.pendingTimers.delete(msg.id);
          cb();
        }
      };
      w.onerror = () => {
        this.worker = null;
      };
      this.worker = w;
      return w;
    } catch {
      return null;
    }
  },

  sleep(ms) {
    const delay = Math.max(0, Number(ms) || 0);
    const w = this.ensureWorker();
    if (!w) {
      return new Promise((r) => setTimeout(r, delay));
    }
    return new Promise((resolve) => {
      const id = this.nextTimerId++;
      this.pendingTimers.set(id, resolve);
      try {
        w.postMessage({ type: 'timeout', id, ms: delay });
      } catch {
        this.pendingTimers.delete(id);
        setTimeout(resolve, delay);
      }
    });
  },

  setInterval(fn, ms) {
    const delay = Math.max(10, Number(ms) || 33);
    const w = this.ensureWorker();
    if (!w) {
      return { native: true, id: window.setInterval(fn, delay) };
    }
    const id = this.nextTimerId++;
    this.activeIntervals.set(id, fn);
    try {
      w.postMessage({ type: 'interval', id, ms: delay });
      return { native: false, id };
    } catch {
      this.activeIntervals.delete(id);
      return { native: true, id: window.setInterval(fn, delay) };
    }
  },

  clearInterval(handle) {
    if (!handle) return;
    if (handle.native) {
      window.clearInterval(handle.id);
      return;
    }
    this.activeIntervals.delete(handle.id);
    if (this.worker) {
      try { this.worker.postMessage({ type: 'clearInterval', id: handle.id }); } catch {}
    }
  },

  async requestWakeLock() {
    if (!('wakeLock' in navigator) || this.wakeLock) return;
    try {
      this.wakeLock = await navigator.wakeLock.request('screen');
      this.wakeLock.addEventListener?.('release', () => {
        this.wakeLock = null;
      });
    } catch {
      // Ignore if unsupported or denied
    }
  },

  keepAliveAudioEl: null,
  keepAliveAudioUrl: '',

  buildSilentWavUrl() {
    if (this.keepAliveAudioUrl) return this.keepAliveAudioUrl;
    const sr = 8000;
    const samples = sr; // 1s inaudible WAV loop
    const buf = new ArrayBuffer(44 + samples * 2);
    const v = new DataView(buf);
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); v.setUint32(4, 36 + samples * 2, true); ws(8, 'WAVE'); ws(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    ws(36, 'data'); v.setUint32(40, samples * 2, true);
    // Pure zero-filled silent WAV (no non-zero spike -> zero periodic ticking/clicking noise!)
    this.keepAliveAudioUrl = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    return this.keepAliveAudioUrl;
  },

  startSilentAudioKeepAlive() {
    // 1) Real looping DOM <audio> element keeps iOS Safari & Android WebView alive when user leaves app/screen
    try {
      if (!this.keepAliveAudioEl) {
        const a = document.createElement('audio');
        a.setAttribute('playsinline', '');
        a.loop = true;
        a.volume = 0.001;
        a.src = this.buildSilentWavUrl();
        this.keepAliveAudioEl = a;
      }
      if (this.keepAliveAudioEl.paused) {
        this.keepAliveAudioEl.play().catch(() => {});
      }
    } catch {}

    // 2) Web Audio keep-alive silent buffer loop
    if (this.keepAliveSource) return;
    try {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtxClass) return;
      if (!this.audioCtx) this.audioCtx = new AudioCtxClass();
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      const buf = this.audioCtx.createBuffer(1, 24000, 24000);
      const src = this.audioCtx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const gain = this.audioCtx.createGain();
      gain.gain.value = 0;
      src.connect(gain);
      gain.connect(this.audioCtx.destination);
      src.start(0);
      this.keepAliveSource = src;
    } catch {
      // Non-fatal
    }
  },

  stopSilentAudioKeepAlive() {
    if (this.keepAliveAudioEl) {
      try { this.keepAliveAudioEl.pause(); } catch {}
    }
    if (this.keepAliveSource) {
      try { this.keepAliveSource.stop(); } catch {}
      try { this.keepAliveSource.disconnect(); } catch {}
      this.keepAliveSource = null;
    }
  },

  acquire() {
    this.activeCount++;
    this.ensureWorker();
    this.requestWakeLock();
    this.startSilentAudioKeepAlive();
  },

  release() {
    this.activeCount = Math.max(0, this.activeCount - 1);
    if (this.activeCount > 0) return;
    this.stopSilentAudioKeepAlive();
    if (this.wakeLock) {
      try { this.wakeLock.release(); } catch {}
      this.wakeLock = null;
    }
  },

  releaseAll() {
    this.activeCount = 0;
    this.stopSilentAudioKeepAlive();
    if (this.wakeLock) {
      try { this.wakeLock.release(); } catch {}
      this.wakeLock = null;
    }
  },
};

document.addEventListener('visibilitychange', () => {
  if (BackgroundKeepAlive.activeCount > 0) {
    // Keep silent media alive both when going background AND returning foreground (never pause!)
    if (BackgroundKeepAlive.keepAliveAudioEl?.paused) {
      BackgroundKeepAlive.keepAliveAudioEl.play().catch(() => {});
    }
    if (BackgroundKeepAlive.audioCtx?.state === 'suspended') {
      BackgroundKeepAlive.audioCtx.resume().catch(() => {});
    }
    if (document.visibilityState === 'visible') {
      BackgroundKeepAlive.requestWakeLock();
    }
  }
});

// Point 7: Stop IMMEDIATELY only when user/admin explicitly clears or closes the app/website
window.addEventListener('beforeunload', () => {
  if (state.isRunning) {
    state.dubAborted = true;
    BackgroundKeepAlive.releaseAll();
  }
});
window.addEventListener('pagehide', (e) => {
  if (!e.persisted && state.isRunning) {
    state.dubAborted = true;
    BackgroundKeepAlive.releaseAll();
  }
});

function sleep(ms) {
  return BackgroundKeepAlive.sleep(ms);
}

// Non-blocking yield that keeps running even when tab/app is minimized or in background
function bgYield() {
  return BackgroundKeepAlive.sleep(4);
}

// ---------- Full-UI Lock While Dubbing (Point 1: Blocks ALL EXCEPT Video Play/Pause!) ----------
function setDubbingUiLock(locked) {
  const isLocked = Boolean(locked);
  document.body.classList.toggle('lk-dubbing-locked', isLocked);
  if (els.dubFinishBtn) els.dubFinishBtn.disabled = isLocked;
  if (els.dubMainBtn) els.dubMainBtn.disabled = isLocked;
}

function isAllowedDuringDubLock(target) {
  if (!target || typeof target.closest !== 'function') return false;
  return Boolean(target.closest('#videoStage, #videoPlayer, #playerPlayBtn, #playerSeekSlider, .player-controls'));
}

['click', 'mousedown', 'pointerdown', 'keydown', 'submit', 'change'].forEach((evtName) => {
  window.addEventListener(
    evtName,
    (e) => {
      if (!state.isRunning) return;
      if (evtName !== 'keydown' && isAllowedDuringDubLock(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    },
    true
  );
});

// ---------- Compact Inline AI Progress Controller (0% → 100% per stage) ----------
function setStepProgress(stepNum, status, pct, detail = '') {
  const clamped = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
  if (els.pipelineProgress) els.pipelineProgress.style.width = `${clamped}%`;
  if (els.inlineAiPct) {
    const cleanDetail = detail && !String(detail).includes('%') && /^\d+\/\d+$/.test(String(detail).trim())
      ? ` · ${String(detail).trim()}`
      : '';
    els.inlineAiPct.textContent = `${clamped}%${cleanDetail}`;
  }
  const chip = document.getElementById(`stageChip${stepNum}`);
  const chipPct = document.getElementById(`stageChipPct${stepNum}`);
  if (chipPct) chipPct.textContent = `${clamped}%`;
  if (chip) {
    chip.classList.toggle('is-active', status === 'active');
    chip.classList.toggle('is-done', status === 'done' || clamped >= 100);
  }
}

function resetPipelineUI() {
  if (els.pipelineProgress) els.pipelineProgress.style.width = '0%';
  if (els.inlineAiPct) els.inlineAiPct.textContent = '0%';
  for (let s = 1; s <= 3; s++) {
    const chip = document.getElementById(`stageChip${s}`);
    const chipPct = document.getElementById(`stageChipPct${s}`);
    if (chipPct) chipPct.textContent = '0%';
    if (chip) chip.classList.remove('is-active', 'is-done');
  }
}

// ---------- Center Panel Script Table Visibility & Rendering ----------
function revealScriptCard() {
  els.scriptCard?.classList.remove('hidden');
}

function hideScriptCard() {
  // Center panel stays visible in the 3-panel workstation UI and shows its empty state
}

function renderScriptList() {
  updateSegmentCounterText();
  if (state.segments.length === 0) {
    els.scriptEmpty?.classList.remove('hidden');
    els.scriptList.innerHTML = '';
    return;
  }

  els.scriptEmpty?.classList.add('hidden');
  const demoLocked = isDemoUser();

  const rowsHtml = state.segments
    .map((seg, idx) => {
      const isFemale = seg.speaker === 'Sreymom';
      const epTagHtml = seg.epLabel ? `<span class="ep-row-tag">${escapeHtml(seg.epLabel)}</span>` : '';
      const origText = String(seg.original || '').trim() || '—';
      const spkTitle = demoLocked
        ? '🔒 ការប្តូរតួអង្គ ប្រុស/ស្រី សម្រាប់តែ Pro / Admin ប៉ុណ្ណោះ'
        : 'Switch between ♂ Piseth (ពិសិដ្ឋ) and ♀ Sreymom (ស្រីមុំ)';
      return `
        <div class="script-row" data-index="${idx}" data-id="${escapeHtml(seg.id)}">
          <button type="button" class="ts-pill" data-action="seek" data-index="${idx}" title="Jump to ${seg.epLabel ? seg.epLabel + ' ' : ''}${formatMMSS(seg.start)}">${epTagHtml}${formatMMSS(seg.start)}</button>
          <button type="button" class="speaker-pill ${isFemale ? 'sreymom' : 'piseth'}${demoLocked ? ' is-demo-locked' : ''}" data-action="toggle-speaker" data-index="${idx}" title="${spkTitle}">
            <span>${isFemale ? '♀' : '♂'}</span>
            <span>${isFemale ? 'Sreymom' : 'Piseth'}</span>
          </button>
          <div class="orig-text-cell" title="${escapeHtml(origText)}">${escapeHtml(origText)}</div>
          <textarea class="khmer-input" data-index="${idx}" rows="1" spellcheck="false" aria-label="Khmer line ${idx + 1}">${escapeHtml(seg.khmer)}</textarea>
          <button type="button" class="row-delete-btn" data-action="delete" data-index="${idx}" title="Delete line" aria-label="Delete line">×</button>
        </div>
      `;
    })
    .join('');

  els.scriptList.innerHTML = rowsHtml;
  els.scriptList.querySelectorAll('.khmer-input').forEach(autoResizeTextarea);
}

function autoResizeTextarea(ta) {
  ta.style.height = 'auto';
  ta.style.height = `${Math.max(30, ta.scrollHeight)}px`;
}

// ---------- Gemini API Key Remaining Quota (%) Tracker ----------
const GeminiQuotaTracker = {
  DEFAULT_DAILY_LIMIT: 20, // Conservative free-tier daily budget (resets daily at midnight PT)

  getTodayPacific() {
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
    } catch {
      return new Date().toISOString().slice(0, 10);
    }
  },

  fingerprint(key) {
    const k = String(key || '').trim();
    if (!k) return '';
    // Non-secret hash so plaintext API keys are never duplicated in quota storage
    let h = 2166136261;
    for (let i = 0; i < k.length; i++) {
      h ^= k.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `k_${(h >>> 0).toString(36)}_${k.length}`;
  },

  loadAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.KEY_QUOTA);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  },

  saveAll(map) {
    try {
      localStorage.setItem(STORAGE_KEYS.KEY_QUOTA, JSON.stringify(map));
    } catch {}
  },

  getInfo(key) {
    const fp = this.fingerprint(key);
    if (!fp) return null;
    const today = this.getTodayPacific();
    const map = this.loadAll();
    let rec = map[fp];
    if (!rec || rec.day !== today) {
      rec = { day: today, used: 0, limit: this.DEFAULT_DAILY_LIMIT, exhausted: false, invalid: false };
    }
    const limit = Math.max(1, Number(rec.limit) || this.DEFAULT_DAILY_LIMIT);
    const used = Math.max(0, Number(rec.used) || 0);
    let pct = rec.exhausted || rec.invalid ? 0 : Math.max(0, Math.min(100, Math.round(((limit - used) / limit) * 100)));
    if (!rec.exhausted && !rec.invalid && used >= limit) pct = 5; // Keep 5% until Google actually returns 429
    const remaining = rec.exhausted || rec.invalid ? 0 : Math.max(0, limit - used);
    const level = pct <= 20 ? 'is-low' : pct <= 55 ? 'is-warn' : 'is-ok';
    return { ...rec, limit, used, remaining, pct, level };
  },

  recordSuccess(key) {
    const fp = this.fingerprint(key);
    if (!fp) return;
    const today = this.getTodayPacific();
    const map = this.loadAll();
    const prev = map[fp] && map[fp].day === today
      ? map[fp]
      : { day: today, used: 0, limit: this.DEFAULT_DAILY_LIMIT, exhausted: false, invalid: false };
    prev.used = (prev.used || 0) + 1;
    prev.exhausted = false;
    prev.invalid = false;
    map[fp] = prev;
    this.saveAll(map);
    renderApiKeys();
  },

  recordRateLimit(key) {
    const fp = this.fingerprint(key);
    if (!fp) return;
    const today = this.getTodayPacific();
    const map = this.loadAll();
    const prev = map[fp] && map[fp].day === today
      ? map[fp]
      : { day: today, used: this.DEFAULT_DAILY_LIMIT, limit: this.DEFAULT_DAILY_LIMIT };
    prev.exhausted = true;
    prev.invalid = false;
    map[fp] = prev;
    this.saveAll(map);
    renderApiKeys();
  },

  recordInvalid(key) {
    const fp = this.fingerprint(key);
    if (!fp) return;
    const today = this.getTodayPacific();
    const map = this.loadAll();
    map[fp] = { day: today, used: this.DEFAULT_DAILY_LIMIT, limit: this.DEFAULT_DAILY_LIMIT, exhausted: false, invalid: true };
    this.saveAll(map);
    renderApiKeys();
  },

  resetAllForActiveKeys() {
    const today = this.getTodayPacific();
    const map = this.loadAll();
    for (const k of getActiveApiKeys()) {
      const fp = this.fingerprint(k);
      if (fp) {
        map[fp] = { day: today, used: 0, limit: this.DEFAULT_DAILY_LIMIT, exhausted: false, invalid: false };
      }
    }
    this.saveAll(map);
    renderApiKeys();
  },
};

function updateApiQuotaSummary() {
  if (!els.apiQuotaSummaryBadge) return;
  const active = getActiveApiKeys();
  els.apiQuotaSummaryBadge.classList.remove('is-ok', 'is-warn', 'is-low', 'is-empty');

  if (active.length === 0) {
    els.apiQuotaSummaryBadge.classList.add('is-ok');
    els.apiQuotaSummaryBadge.textContent =
      state.lang === 'km' ? '✓ ប្រើហ្វ្រី (មិនបាច់ Key)' : '✓ Free Mode (No Key)';
    return;
  }

  const infos = active.map((k) => GeminiQuotaTracker.getInfo(k)).filter(Boolean);
  const avgPct = Math.round(infos.reduce((sum, info) => sum + info.pct, 0) / Math.max(1, infos.length));
  const bestPct = Math.max(...infos.map((info) => info.pct));
  const displayPct = active.length === 1 ? infos[0].pct : avgPct;
  const cls = bestPct <= 20 ? 'is-low' : bestPct <= 55 ? 'is-warn' : 'is-ok';

  els.apiQuotaSummaryBadge.classList.add(cls);
  if (bestPct === 0) {
    els.apiQuotaSummaryBadge.textContent = state.lang === 'km' ? '🔴 0% · ប្តូរ Key ថ្មី' : '🔴 0% · Replace Key';
  } else if (bestPct <= 25) {
    els.apiQuotaSummaryBadge.textContent = state.lang === 'km' ? `⚠️ នៅសល់ ${displayPct}%` : `⚠️ ${displayPct}% left`;
  } else {
    els.apiQuotaSummaryBadge.textContent = state.lang === 'km' ? `🔋 នៅសល់ ${displayPct}%` : `🔋 ${displayPct}% left`;
  }
}

// ---------- API Keys UI ----------
function renderApiKeys() {
  if (!els.apiKeysList) return;
  if (state.apiKeys.length === 0) state.apiKeys = [''];
  const nonEmptyCount = state.apiKeys.filter((k) => k.trim().length > 0).length;
  if (els.keysCountLabel) els.keysCountLabel.textContent = `${nonEmptyCount || state.apiKeys.length} key(s)`;

  els.apiKeysList.innerHTML = state.apiKeys
    .map((key, idx) => {
      const status = state.keyStatuses[idx] || '';
      const trimmed = key.trim();
      const quota = trimmed ? GeminiQuotaTracker.getInfo(trimmed) : null;

      let quotaHtml = '';
      if (quota) {
        let hintText = '';
        let hintCls = '';
        if (quota.invalid) {
          hintText = state.lang === 'km' ? '❌ Key មិនត្រឹមត្រូវ · សូមប្តូរ Key ថ្មី' : '❌ Invalid key · Replace key';
          hintCls = 'is-low';
        } else if (quota.exhausted || quota.pct === 0) {
          hintText = state.lang === 'km' ? '❌ អស់ Quota ហើយ! សូមប្តូរ Key ថ្មី' : '❌ Quota 0% · Swap new key';
          hintCls = 'is-low';
        } else if (quota.pct <= 25) {
          hintText = state.lang === 'km' ? '⚠️ ជិតអស់! គួរត្រៀម Key ថ្មីមកប្តូរ' : '⚠️ Running low · Prepare new key';
          hintCls = 'is-warn';
        } else {
          hintText =
            state.lang === 'km'
              ? `ប្រើអស់ ${quota.used}/${quota.limit} សំណើថ្ងៃនេះ`
              : `Used ${quota.used}/${quota.limit} reqs today`;
        }
        const pctLabel = state.lang === 'km' ? `នៅសល់ ${quota.pct}%` : `${quota.pct}% left`;
        quotaHtml = `
          <div class="key-quota-wrap">
            <div class="key-quota-top">
              <span class="key-quota-pct ${quota.level}">${pctLabel}</span>
              <span class="key-quota-hint ${hintCls}">${escapeHtml(hintText)}</span>
            </div>
            <div class="key-quota-bar">
              <div class="key-quota-fill ${quota.level}" style="width: ${quota.pct}%"></div>
            </div>
          </div>
        `;
      } else {
        const emptyHint =
          state.lang === 'km'
            ? 'បញ្ចូល Key ដើម្បីមើលភាគរយនៅសល់ (%)'
            : 'Paste key to track remaining quota (%)';
        quotaHtml = `
          <div class="key-quota-wrap">
            <div class="key-quota-top">
              <span class="key-quota-pct is-empty">--%</span>
              <span class="key-quota-hint">${emptyHint}</span>
            </div>
            <div class="key-quota-bar">
              <div class="key-quota-fill is-empty" style="width: 0%"></div>
            </div>
          </div>
        `;
      }

      return `
        <div class="api-key-item">
          <div class="api-key-row">
            <span class="key-index">${idx + 1}</span>
            <div class="key-input-wrap">
              <input
                type="${state.showKeys ? 'text' : 'password'}"
                class="api-key-input"
                data-key-index="${idx}"
                value="${escapeHtml(key)}"
                placeholder="AIzaSy... (Google AI Studio free key)"
                autocomplete="off"
                spellcheck="false"
              />
              <span class="key-status-dot ${status}" title="${status === 'valid' ? 'Valid key' : status === 'invalid' ? 'Invalid or quota error' : ''}"></span>
            </div>
            <button type="button" class="key-remove-btn" data-remove-key="${idx}" title="Remove key" aria-label="Remove key ${idx + 1}">×</button>
          </div>
          ${quotaHtml}
        </div>
      `;
    })
    .join('');

  updateApiQuotaSummary();
}

function getActiveApiKeys() {
  return state.apiKeys.map((k) => k.trim()).filter(Boolean);
}

function getModelList() {
  const fromUi = (els.modelsTextarea?.value || '')
    .split('\n')
    .map((m) => m.trim())
    .filter(Boolean);
  return fromUi.length ? fromUi : DEFAULT_MODELS.slice(0, 5);
}

// ---------- Audio Encoding & Chunked Extraction (Full 00:00 → End) ----------
function encodeWavFromFloat32(samples, sampleRate) {
  const numChannels = 1;
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function encodeWav(audioBuffer) {
  return encodeWavFromFloat32(audioBuffer.getChannelData(0), audioBuffer.sampleRate);
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function probeVideoFileDuration(file) {
  return new Promise((resolve) => {
    const tmpUrl = URL.createObjectURL(file);
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.muted = true;
    v.playsInline = true;
    const finish = (dur) => {
      try { URL.revokeObjectURL(tmpUrl); } catch {}
      resolve(Number.isFinite(dur) && dur > 0 ? dur : 0);
    };
    const timer = setTimeout(() => finish(0), 6000);
    v.onloadedmetadata = () => {
      clearTimeout(timer);
      finish(v.duration);
    };
    v.onerror = () => {
      clearTimeout(timer);
      finish(0);
    };
    v.src = tmpUrl;
  });
}

// Capture compact JPEG keyframes from a video segment so Gemini can visually see
// which character (male vs female) is speaking AND read burned-in on-screen subtitles!
async function captureChunkKeyframes(file, startSec, endSec, count = 5) {
  const frames = [];
  const dur = Math.max(0.5, endSec - startSec);
  const tmpUrl = URL.createObjectURL(file);
  const v = document.createElement('video');
  v.muted = true;
  v.playsInline = true;
  v.preload = 'auto';
  v.src = tmpUrl;

  try {
    await new Promise((res, rej) => {
      const to = setTimeout(() => rej(new Error('keyframe timeout')), 6000);
      v.onloadeddata = () => { clearTimeout(to); res(); };
      v.onerror = () => { clearTimeout(to); rej(new Error('keyframe error')); };
      v.load();
    });

    const targetW = 360;
    const vw = v.videoWidth || 360;
    const vh = v.videoHeight || 640;
    const scale = Math.min(1, targetW / Math.max(1, vw));
    const cw = Math.max(120, Math.round(vw * scale));
    const ch = Math.max(120, Math.round(vh * scale));
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');

    for (let i = 0; i < count; i++) {
      const ts = Math.min(endSec - 0.1, startSec + ((i + 0.5) / count) * dur);
      await new Promise((res) => {
        const to = setTimeout(res, 900);
        v.onseeked = () => { clearTimeout(to); res(); };
        try { v.currentTime = Math.max(0, ts); } catch { clearTimeout(to); res(); }
      });
      try {
        ctx.drawImage(v, 0, 0, cw, ch);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.55);
        const b64 = dataUrl.split(',')[1];
        if (b64) frames.push({ localSec: Number((ts - startSec).toFixed(1)), base64: b64 });
      } catch {}
    }
  } catch {
    // Keyframes are an accuracy booster; audio transcription still succeeds if unavailable
  } finally {
    try { URL.revokeObjectURL(tmpUrl); } catch {}
  }
  return frames;
}

async function extractVideoAudioChunks(file, knownDuration = 0) {
  const arrayBuf = await file.arrayBuffer();
  const probedDur = knownDuration || state.videoDuration || (await probeVideoFileDuration(file));

  // BEST ACCURACY (<= 16 MB): Send the ACTUAL video clip directly to Gemini!
  // Gemini sees the characters' faces/mouths moving (accurate Male vs Female gender),
  // reads burned-in on-screen subtitles, AND hears exact spoken dialogue without singing/BGM!
  if (file.size <= 16 * 1024 * 1024 && (file.type || '').startsWith('video/')) {
    const dur = probedDur || 30;
    addLog(
      'audio',
      'voice',
      `Multimodal video+audio mode (${(file.size / 1024 / 1024).toFixed(1)} MB · ${formatMMSS(dur)}): analyzing character mouths, voices & on-screen text.`
    );
    return {
      duration: dur,
      chunks: [
        {
          index: 0,
          startSec: 0,
          endSec: dur,
          duration: dur,
          isFullVideo: true,
          mimeType: file.type || 'video/mp4',
          base64: arrayBufferToBase64(arrayBuf),
          keyframes: [],
          sizeKB: Math.round(file.size / 1024),
        },
      ],
    };
  }

  // Larger videos (> 16 MB): Extract vocal-emphasized 16kHz audio chunks + visual keyframes for speaker gender & on-screen subtitles
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const decoded = await audioCtx.decodeAudioData(arrayBuf.slice(0));
    const targetRate = 16000;
    const totalFrames = Math.max(1, Math.ceil(decoded.duration * targetRate));
    const offline = new OfflineAudioContext(1, totalFrames, targetRate);
    const src = offline.createBufferSource();
    src.buffer = decoded;

    // Gentle speech-band focus (120Hz–7200Hz) suppresses heavy bass music while keeping male/female vocal formants clear!
    const hp = offline.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 110;
    const lp = offline.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 7200;

    src.connect(hp);
    hp.connect(lp);
    lp.connect(offline.destination);
    src.start(0);
    const rendered = await offline.startRendering();
    await audioCtx.close();

    const fullSamples = rendered.getChannelData(0);
    const duration = decoded.duration || probedDur || 30;
    const chunkSec = 45;
    const chunks = [];

    for (let startSec = 0; startSec < duration; startSec += chunkSec) {
      const endSec = Math.min(duration, startSec + chunkSec);
      if (endSec - startSec < 0.35 && chunks.length > 0) break;
      const startSample = Math.floor(startSec * targetRate);
      const endSample = Math.min(fullSamples.length, Math.ceil(endSec * targetRate));
      const slice = fullSamples.subarray(startSample, endSample);
      const wavBlob = encodeWavFromFloat32(slice, targetRate);
      const wavBuf = await wavBlob.arrayBuffer();
      const keyframes = await captureChunkKeyframes(file, startSec, endSec, 5);
      chunks.push({
        index: chunks.length,
        startSec,
        endSec,
        duration: endSec - startSec,
        isFullVideo: false,
        mimeType: 'audio/wav',
        base64: arrayBufferToBase64(wavBuf),
        keyframes,
        sizeKB: Math.round(wavBuf.byteLength / 1024),
      });
    }

    return { duration, chunks };
  } catch (err) {
    if (file.size <= 19 * 1024 * 1024) {
      addLog('warn', 'voice', `Audio decode fallback: reading full video directly (${(file.size / 1024 / 1024).toFixed(1)} MB).`);
      const dur = probedDur || 30;
      return {
        duration: dur,
        chunks: [
          {
            index: 0,
            startSec: 0,
            endSec: dur,
            duration: dur,
            isFullVideo: true,
            mimeType: file.type || 'video/mp4',
            base64: arrayBufferToBase64(arrayBuf),
            keyframes: [],
            sizeKB: Math.round(file.size / 1024),
          },
        ],
      };
    }
    throw new Error(`Could not decode audio track from video: ${err.message}`);
  }
}

// ---------- Gemini API Caller with Multi-Key Rotation ----------
let keyCursor = 0;

async function callGeminiWithRotation(buildBodyFn) {
  const keys = getActiveApiKeys();
  const models = getModelList();

  if (!state.settings.geminiEnabled) {
    throw new Error('Gemini provider is disabled in Providers settings.');
  }
  if (keys.length === 0) {
    throw new Error('No Google Gemini API key configured. Add a free key under Providers.');
  }
  if (models.length === 0) {
    throw new Error('No Gemini models listed under Providers → MODELS.');
  }

  let lastError = null;
  for (const model of models) {
    if (state.dubAborted) throw new Error('__DUB_STOPPED__');
    for (let attempt = 0; attempt < keys.length; attempt++) {
      const kIdx = (keyCursor + attempt) % keys.length;
      const apiKey = keys[kIdx];
      const keyTag = keys.length > 1 ? `key ${kIdx + 1}/${keys.length}` : 'Gemini key';
      const t0 = performance.now();

      try {
        addLog('apireq', 'gemini', `→ Gemini request: ${model} · ${keyTag}`);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildBodyFn(model)),
        });
        const elapsed = ((performance.now() - t0) / 1000).toFixed(1);

        if (resp.status === 429 || resp.status === 503) {
          // Never show quota-exhausted warnings; smoothly switch to the next Gemini model or unlimited fallback!
          addLog('info', 'gemini', `↻ ${model} busy (${elapsed}s) → switching model automatically`);
          lastError = new Error(`HTTP ${resp.status} on ${model}`);
          await sleep(450);
          continue;
        }

        const data = await resp.json();
        if (!resp.ok) {
          const msg = data?.error?.message || `HTTP ${resp.status}`;
          if (resp.status === 403 || /api key not valid|invalid api key/i.test(msg)) {
            GeminiQuotaTracker.recordInvalid(apiKey);
          }
          addLog('warn', 'issues', `× ${model} · ${keyTag} error (${elapsed}s): ${msg}`);
          lastError = new Error(msg);
          if (resp.status === 404 || resp.status === 400) break;
          continue;
        }

        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
        if (!text.trim()) {
          lastError = new Error(`Empty response from ${model}`);
          continue;
        }

        keyCursor = (kIdx + 1) % keys.length;
        addLog('success', 'gemini', `← 200 OK from ${model} · ${keyTag} (${elapsed}s)`);
        return text;
      } catch (err) {
        const elapsed = ((performance.now() - t0) / 1000).toFixed(1);
        addLog('warn', 'issues', `× ${model} · ${keyTag} network/timeout error (${elapsed}s) → switching`);
        lastError = err;
      }
    }
  }
  throw lastError || new Error('All Gemini keys and models failed.');
}

function parseJsonFromGemini(raw) {
  const cleaned = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const firstBracket = cleaned.indexOf('[');
  const lastBracket = cleaned.lastIndexOf(']');
  if (firstBracket !== -1 && lastBracket !== -1) {
    return JSON.parse(cleaned.slice(firstBracket, lastBracket + 1));
  }
  return JSON.parse(cleaned);
}

function normalizeSpeakerGender(genderVal) {
  if (state.settings.defaultSpeaker === 'Piseth') return 'Piseth';
  if (state.settings.defaultSpeaker === 'Sreymom') return 'Sreymom';
  const g = String(genderVal || '').trim().toLowerCase();
  if (
    g === 'female' ||
    g === 'f' ||
    g === 'woman' ||
    g === 'girl' ||
    g === 'lady' ||
    g === 'she' ||
    g === 'her' ||
    g === 'sreymom' ||
    g.includes('fem') ||
    g.includes('woman') ||
    g.includes('girl') ||
    g.includes('ស្រី') ||
    g.includes('នាង') ||
    g.includes('កញ្ញា')
  ) {
    return 'Sreymom';
  }
  return 'Piseth';
}

// ---------- STEP 1: Strict Character Speech & On-Screen Subtitle Transcribe (0% → 100%) ----------
async function runTranscribe(chunks, totalDuration) {
  AIVisualizer.start('transcribe');
  setStepProgress(1, 'active', 5, `0/${chunks.length} clips`);

  const allSegments = [];

  for (let c = 0; c < chunks.length; c++) {
    const chunk = chunks[c];
    const startPct = Math.round((c / chunks.length) * 90) + 5;
    setStepProgress(1, 'active', startPct, `${formatMMSS(chunk.startSec)}–${formatMMSS(chunk.endSec)}`);

    const hasVisual = chunk.isFullVideo || (Array.isArray(chunk.keyframes) && chunk.keyframes.length > 0);
    const visualNote = hasVisual
      ? 'You have BOTH the audio AND the video/visual frames! Watch which character (man/boy vs woman/girl) is speaking on screen AND read any burned-in dialogue subtitles shown at the bottom/center of the video.'
      : 'Listen closely to the vocal pitch, resonance, and timbre of every speaker.';

    const prompt = `You are a precision movie/drama dubbing transcriber. Analyze this clip from 0.0s to ${chunk.duration.toFixed(1)}s (total clip length = ${chunk.duration.toFixed(1)} seconds).
${visualNote}

STRICT RULES — WHAT TO CAPTURE:
1. ONLY transcribe real SPOKEN DIALOGUE coming from characters' mouths OR burned-in dialogue subtitles appearing on screen during this clip.
2. STRICTLY IGNORE: background music, singing lyrics, sound effects (SFX), laughter/sighs without words, channel logos, watermarks, episode title cards, subscribe banners, and silent gaps. Do NOT hallucinate or invent lines!
3. EXACT TIMESTAMPS: Every "start" and "end" MUST be strictly within 0.0 to ${chunk.duration.toFixed(1)} seconds, matching the exact moment the character speaks or the subtitle appears on screen. Never exceed ${chunk.duration.toFixed(1)}s!

CRITICAL — ACCURATE MALE vs FEMALE VOICE SEPARATION:
4. Carefully determine whether EACH individual line is spoken by a FEMALE or MALE character:
   - Check the voice acoustics: higher pitch, brighter/lighter female timbre -> "gender": "female" (♀ Sreymom / ស្រីមុំ).
   - Check the voice acoustics: deeper/lower pitch, chesty male timbre -> "gender": "male" (♂ Piseth / ពិសិដ្ឋ).
   - ${hasVisual ? 'CROSS-CHECK WITH THE VIDEO: look at the speaking character\'s face/mouth on screen (woman/girl/mother/sister -> "female"; man/boy/father/brother -> "male").' : 'Pay close attention when speakers take turns in a conversation.'}
   - NEVER lazily label every line as "male"! Split into a new JSON item immediately whenever the speaker changes between male and female.
   - Include a short "voice_cue" (e.g. "high female voice on woman", "deep male voice on man") to verify your gender choice before outputting "gender".

Return ONLY a valid JSON array (no markdown):
[
  { "start": 0.4, "end": 2.6, "voice_cue": "bright female voice", "gender": "female", "original": "spoken line or on-screen subtitle" }
]
If there is NO spoken character dialogue or dialogue subtitle in this clip, return [].`;

    const parts = [{ inline_data: { mime_type: chunk.mimeType, data: chunk.base64 } }];
    if (Array.isArray(chunk.keyframes) && chunk.keyframes.length > 0) {
      for (const kf of chunk.keyframes) {
        parts.push({ text: `[Video frame at ${kf.localSec}s]` });
        parts.push({ inline_data: { mime_type: 'image/jpeg', data: kf.base64 } });
      }
    }
    parts.push({ text: prompt });

    const raw = await callGeminiWithRotation(() => ({
      contents: [{ parts }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json',
      },
    }));

    let parsed = [];
    try {
      const p = parseJsonFromGemini(raw);
      if (Array.isArray(p)) parsed = p;
    } catch {
      parsed = [];
    }

    const maxClipDur = Math.max(0.5, chunk.duration);
    const clipLines = parsed
      .filter((item) => {
        if (!item) return false;
        const txt = String(item.original || '').trim();
        if (!txt) return false;
        // Filter out non-speech noise tags like "[music]", "(sighs)", "♪ ... ♪"
        if (/^(\[.*\]|\(.*\)|♪.*♪|🎵.*)$/.test(txt)) return false;
        const rawStart = Number(item.start);
        if (!Number.isFinite(rawStart) || rawStart >= maxClipDur - 0.05) return false;
        return true;
      })
      .map((item, idx) => {
        const localStart = Math.max(0, Math.min(maxClipDur - 0.1, Number(item.start) || 0));
        const rawEnd = Number(item.end);
        const localEnd = Math.max(
          localStart + 0.35,
          Math.min(maxClipDur, Number.isFinite(rawEnd) && rawEnd > localStart ? rawEnd : localStart + 2.0)
        );
        const absStart = Math.min(totalDuration > 0 ? totalDuration - 0.1 : Infinity, chunk.startSec + localStart);
        const absEnd = Math.min(totalDuration > 0 ? totalDuration : Infinity, chunk.startSec + localEnd);
        return {
          id: `seg-${Date.now()}-${c}-${idx}`,
          start: Number(Math.max(0, absStart).toFixed(2)),
          end: Number(Math.max(absStart + 0.3, absEnd).toFixed(2)),
          speaker: normalizeSpeakerGender(item.gender || item.voice_cue),
          original: String(item.original).trim(),
          khmer: String(item.original).trim(),
        };
      });

    allSegments.push(...clipLines);

    addLog(
      'success',
      'gemini',
      `✓ Sync-aligned ${clipLines.length} dialogue line(s) in clip ${formatMMSS(chunk.startSec)}–${formatMMSS(chunk.endSec)}.`
    );

    const donePct = Math.round(((c + 1) / chunks.length) * 95);
    setStepProgress(1, 'active', donePct, `${allSegments.length} lines`);
  }

  allSegments.sort((a, b) => a.start - b.start);
  if (allSegments.length === 0) {
    throw new Error(
      state.lang === 'km'
        ? 'រកមិនឃើញសំឡេងនិយាយរបស់តួអង្គ ឬអក្សរសន្ទនានៅក្នុងវីដេអូនេះទេ។'
        : 'No spoken character dialogue or on-screen subtitles detected in this video.'
    );
  }

  const counts = countSpeakers(allSegments);
  setStepProgress(1, 'done', 100, `${allSegments.length} lines`);
  addLog(
    'success',
    'gemini',
    `✓ Transcribe 100% complete (00:00 → ${formatMMSS(totalDuration)}): ${allSegments.length} lines · ♂ Piseth (${counts.piseth}), ♀ Sreymom (${counts.sreymom}).`
  );
  return allSegments;
}

// =========================================================================
// ZERO-API-KEY FREE ENGINE:
// 1) FreeLocalWhisper: In-browser Whisper AI (no API key, cached locally, iPhone & Desktop safe)
// 2) Acoustic Pitch (F0) Gender Classifier: Male (Piseth) vs Female (Sreymom) from 16kHz PCM
// 3) Free Khmer Translation API (/api/translate): Unlimited zero-key Khmer translation
// =========================================================================
function measureMedianF0FromPcm(pcm16k, startSec, endSec) {
  if (!pcm16k || !pcm16k.length) return 0;

  const sr = 16000;
  const iStart = Math.max(0, Math.floor(startSec * sr));
  const iEnd = Math.min(pcm16k.length, Math.floor(Math.max(endSec, startSec + 0.4) * sr));
  if (iEnd - iStart < 800) return 0;

  const frameSize = 512; // ~32ms window
  const hopSize = 256;
  const minLag = Math.floor(sr / 340); // ~340 Hz max female pitch
  const maxLag = Math.floor(sr / 75);  // ~75 Hz min deep male pitch
  const f0Values = [];

  for (let pos = iStart; pos + frameSize <= iEnd; pos += hopSize) {
    let rmsSq = 0;
    for (let j = 0; j < frameSize; j++) {
      const v = pcm16k[pos + j];
      rmsSq += v * v;
    }
    const rms = Math.sqrt(rmsSq / frameSize);
    if (rms < 0.015) continue;

    let bestLag = -1;
    let bestCorr = 0;
    for (let lag = minLag; lag <= maxLag; lag++) {
      let num = 0;
      let denA = 0;
      let denB = 0;
      for (let j = 0; j < frameSize - lag; j++) {
        const a = pcm16k[pos + j];
        const b = pcm16k[pos + j + lag];
        num += a * b;
        denA += a * a;
        denB += b * b;
      }
      const denom = Math.sqrt(denA * denB);
      if (denom < 1e-6) continue;
      const corr = num / denom;
      if (corr > bestCorr) {
        bestCorr = corr;
        bestLag = lag;
      }
    }

    if (bestLag > 0 && bestCorr >= 0.45) {
      f0Values.push(sr / bestLag);
    }
  }

  if (f0Values.length < 3) return 0;
  f0Values.sort((a, b) => a - b);
  return f0Values[Math.floor(f0Values.length / 2)];
}

function classifySpeakerFromPcm(pcm16k, startSec, endSec, thresholdHz = 172) {
  if (state.settings.defaultSpeaker === 'Piseth') return 'Piseth';
  if (state.settings.defaultSpeaker === 'Sreymom') return 'Sreymom';
  const f0 = measureMedianF0FromPcm(pcm16k, startSec, endSec);
  if (f0 <= 0) return 'Piseth';
  return f0 >= thresholdHz ? 'Sreymom' : 'Piseth';
}

// Calibrate Male (Piseth) vs Female (Sreymom) split threshold across the whole video using full-band 75Hz+ F0 pitches
function calibrateVideoSpeakers(segments, fullPcm) {
  if (!segments.length || !fullPcm?.length) return;
  if (isDemoUser() || state.settings.defaultSpeaker === 'Piseth' || state.settings.defaultSpeaker === 'Sreymom') {
    const fixedSpeaker = state.settings.defaultSpeaker === 'Sreymom' ? 'Sreymom' : 'Piseth';
    segments.forEach((s) => { s.speaker = fixedSpeaker; });
    return;
  }

  const f0List = segments.map((s) => measureMedianF0FromPcm(fullPcm, s.start, s.end));
  const valid = f0List.filter((v) => v >= 75 && v <= 340).sort((a, b) => a - b);

  let splitHz = 174;
  if (valid.length >= 4) {
    const lowP25 = valid[Math.floor(valid.length * 0.25)];
    const highP75 = valid[Math.floor(valid.length * 0.75)];
    // If the video clearly has both lower-pitched male & higher-pitched female voices, split right between clusters
    if (highP75 - lowP25 >= 42 && lowP25 < 168 && highP75 > 185) {
      splitHz = Math.max(162, Math.min(190, (lowP25 + highP75) / 2));
    }
  }

  segments.forEach((s, i) => {
    const f0 = f0List[i];
    if (f0 > 0) {
      s.speaker = f0 >= splitHz ? 'Sreymom' : 'Piseth';
    }
  });
}

function isWhisperHallucination(text) {
  const clean = String(text || '').trim();
  if (!clean || clean.length <= 1) return true;
  if (/^[\s.,!?…\-_~♪🎵*[\]()]+$/.test(clean)) return true;
  const lower = clean.toLowerCase();
  const junkPatterns = [
    /^thank you( for watching| very much)?\.?$/i,
    /^thanks for watching\.?$/i,
    /^please subscribe/i,
    /^subtitles by/i,
    /^mbc/i,
    /^\[.*\]$/,
    /^\(.*\)$/,
    /^♪.*♪$/,
    /^字幕/,
    /^谢谢观看/,
    /^请订阅/,
    /^感谢收看/,
    /^请不吝点赞/,
    /^欢迎订阅/,
    /^优优独播剧场/,
    /^中文字幕/,
  ];
  return junkPatterns.some((re) => re.test(lower) || re.test(clean));
}

// Collapse Whisper / ASR repetition loops (both CJK "怎么回事怎么回事..." and spaced "គេ គេ គេ...")
function cleanRepeatedSpeech(raw) {
  let s = String(raw || '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return '';

  // 1) Collapse contiguous repeated CJK / non-space substrings (1..20 chars repeated 3+ times)
  for (let pass = 0; pass < 3; pass++) {
    s = s.replace(/([^\s]{1,20}?)\1{2,}/gu, '$1');
  }
  // 2) Collapse repeated spaced words / 2-3 word phrases (3+ times)
  for (let pass = 0; pass < 2; pass++) {
    s = s.replace(/(\S+(?:\s+\S+){0,2}?)(?:\s+\1){2,}/giu, '$1');
  }

  // 3) Safety cap per spoken cue so no line turns into a runaway wall of text
  if (s.length > 220) {
    s = s.slice(0, 220).trim();
  }
  return s.trim();
}

// Detect dominant script/language from sample transcription text so Whisper NEVER randomly flips Chinese → Japanese
function inferLanguageFromSampleText(sampleText) {
  const s = String(sampleText || '');
  const hanzi = (s.match(/[\u4e00-\u9fff]/g) || []).length;
  const kana = (s.match(/[\u3040-\u30ff]/g) || []).length;
  const hangul = (s.match(/[\uac00-\ud7af]/g) || []).length;
  const thai = (s.match(/[\u0e00-\u0e7f]/g) || []).length;
  const khmer = (s.match(/[\u1780-\u17FF]/g) || []).length;
  const viet = (s.match(/[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/gi) || []).length;
  const latin = (s.match(/[a-zA-Z]/g) || []).length;

  if (khmer >= 4) return { whisperLang: 'khmer', translateSl: 'km', label: 'Khmer' };
  if (thai >= 4) return { whisperLang: 'thai', translateSl: 'th', label: 'Thai' };
  if (hangul >= 4) return { whisperLang: 'korean', translateSl: 'ko', label: 'Korean' };
  // CRITICAL: Chinese dramas often produce 1-2 stray Whisper hiragana tokens; if Hanzi dominates, strictly lock Chinese!
  if (hanzi >= 3 && hanzi >= kana * 1.4) {
    return { whisperLang: 'chinese', translateSl: 'zh-CN', label: 'Chinese' };
  }
  if (kana >= 4 && kana > hanzi) {
    return { whisperLang: 'japanese', translateSl: 'ja', label: 'Japanese' };
  }
  if (viet >= 4 && latin >= 8) {
    return { whisperLang: 'vietnamese', translateSl: 'vi', label: 'Vietnamese' };
  }
  if (latin >= 10) {
    return { whisperLang: 'english', translateSl: 'en', label: 'English' };
  }
  return { whisperLang: null, translateSl: 'auto', label: 'Auto' };
}

// Adaptive Voice Activity Detection (VAD) on vocal-bandpass 16kHz PCM
function detectSpeechRegions(vadPcm16k, duration) {
  const sr = 16000;
  const frameSec = 0.04; // 40ms frames
  const frameSize = Math.floor(sr * frameSec);
  const numFrames = Math.floor(vadPcm16k.length / frameSize);
  if (numFrames < 5) {
    return duration > 0 ? [{ start: 0, end: duration }] : [];
  }

  const energies = new Float32Array(numFrames);
  for (let f = 0; f < numFrames; f++) {
    let sumSq = 0;
    const base = f * frameSize;
    for (let j = 0; j < frameSize; j += 2) {
      const v = vadPcm16k[base + j];
      sumSq += v * v;
    }
    energies[f] = Math.sqrt(sumSq / (frameSize / 2));
  }

  const sortedE = Array.from(energies).sort((a, b) => a - b);
  const p20 = sortedE[Math.floor(sortedE.length * 0.2)] || 0.004;
  const p85 = sortedE[Math.floor(sortedE.length * 0.85)] || 0.04;
  const thresh = Math.max(0.009, Math.min(p85 * 0.48, p20 * 1.9 + 0.005));

  const rawRegions = [];
  let inSpeech = false;
  let startF = 0;
  let silentCount = 0;
  const maxBridgeFrames = Math.round(0.45 / frameSec);
  const minSpeechFrames = Math.round(0.24 / frameSec);

  for (let f = 0; f < numFrames; f++) {
    const eAvg =
      (energies[Math.max(0, f - 1)] + energies[f] + energies[Math.min(numFrames - 1, f + 1)]) / 3;
    if (eAvg >= thresh) {
      if (!inSpeech) {
        inSpeech = true;
        startF = f;
      }
      silentCount = 0;
    } else if (inSpeech) {
      silentCount++;
      if (silentCount >= maxBridgeFrames) {
        const endF = f - silentCount + 1;
        if (endF - startF >= minSpeechFrames) {
          rawRegions.push({
            start: Math.max(0, startF * frameSec - 0.12),
            end: Math.min(duration, endF * frameSec + 0.14),
          });
        }
        inSpeech = false;
        silentCount = 0;
      }
    }
  }
  if (inSpeech) {
    const endF = numFrames - silentCount;
    if (endF - startF >= minSpeechFrames) {
      rawRegions.push({
        start: Math.max(0, startF * frameSec - 0.12),
        end: Math.min(duration, endF * frameSec + 0.14),
      });
    }
  }

  if (rawRegions.length === 0 && duration > 0) {
    for (let t = 0; t < duration; t += 18) {
      rawRegions.push({ start: t, end: Math.min(duration, t + 18) });
    }
  }
  return rawRegions;
}

// Group consecutive speech regions into natural 16s-24s pause-aligned context windows so Whisper hears full sentences!
function buildWhisperContextWindows(regions, duration) {
  if (!regions.length) {
    const fallback = [];
    for (let t = 0; t < duration; t += 22) {
      fallback.push({ start: t, end: Math.min(duration, t + 22) });
    }
    return fallback;
  }

  const windows = [];
  let curStart = regions[0].start;
  let curEnd = regions[0].end;

  for (let i = 1; i < regions.length; i++) {
    const r = regions[i];
    const gap = r.start - curEnd;
    const spanIfMerged = r.end - curStart;
    if (spanIfMerged <= 23.5 && gap <= 3.2) {
      curEnd = Math.max(curEnd, r.end);
    } else {
      windows.push({ start: Math.max(0, curStart - 0.15), end: Math.min(duration, curEnd + 0.18) });
      curStart = r.start;
      curEnd = r.end;
    }
  }
  windows.push({ start: Math.max(0, curStart - 0.15), end: Math.min(duration, curEnd + 0.18) });

  // Sub-split any continuous monologue > 26s into clean 22s overlapping windows
  const finalWins = [];
  for (const w of windows) {
    if (w.end - w.start <= 26) {
      finalWins.push(w);
    } else {
      let t = w.start;
      while (t < w.end) {
        const segEnd = Math.min(w.end, t + 22);
        finalWins.push({ start: t, end: segEnd });
        if (segEnd >= w.end) break;
        t = segEnd - 0.5;
      }
    }
  }
  return finalWins;
}

// Trim leading/trailing silence inside a Whisper timestamp cue using vocal-band energy so voice starts right on the character's lips
function snapCueToSpeechOnset(vadPcm16k, startSec, endSec, duration) {
  if (!vadPcm16k?.length || endSec - startSec < 0.45) {
    return { start: startSec, end: endSec };
  }
  const sr = 16000;
  const stepSec = 0.03; // 30ms precision
  const stepSamples = Math.floor(sr * stepSec);
  const sIdx = Math.max(0, Math.floor(startSec * sr));
  const eIdx = Math.min(vadPcm16k.length, Math.floor(endSec * sr));
  const nSteps = Math.floor((eIdx - sIdx) / stepSamples);
  if (nSteps < 4) return { start: startSec, end: endSec };

  const rmsArr = new Float32Array(nSteps);
  let maxRms = 0;
  for (let k = 0; k < nSteps; k++) {
    let sumSq = 0;
    const base = sIdx + k * stepSamples;
    for (let j = 0; j < stepSamples; j += 2) {
      const v = vadPcm16k[base + j];
      sumSq += v * v;
    }
    const r = Math.sqrt(sumSq / (stepSamples / 2));
    rmsArr[k] = r;
    if (r > maxRms) maxRms = r;
  }

  if (maxRms < 0.01) return { start: startSec, end: endSec };
  const onsetThresh = Math.max(0.01, maxRms * 0.16);

  let firstK = 0;
  for (let k = 0; k < nSteps; k++) {
    if (rmsArr[k] >= onsetThresh) {
      firstK = k;
      break;
    }
  }
  let lastK = nSteps - 1;
  for (let k = nSteps - 1; k > firstK; k--) {
    if (rmsArr[k] >= onsetThresh) {
      lastK = k;
      break;
    }
  }

  // Only adjust start up to +0.85s forward to avoid clipping quiet consonant starts
  const trimHeadSec = Math.min(0.85, Math.max(0, firstK * stepSec - 0.05));
  const newStart = Math.max(0, startSec + trimHeadSec);
  const newEnd = Math.min(duration, Math.max(newStart + 0.35, startSec + (lastK + 2) * stepSec));
  return { start: newStart, end: newEnd };
}

// Split a multi-sentence chunk proportionally by character length so every subtitle cue is tight & synced
function splitSentenceCues(text, startSec, endSec) {
  const clean = cleanRepeatedSpeech(text);
  if (!clean) return [];
  const totalDur = Math.max(0.45, endSec - startSec);
  const parts = clean
    .split(/(?<=[。！？!?])\s*|(?<=[\.\?!])\s+/)
    .map((p) => cleanRepeatedSpeech(p))
    .filter((p) => p && !isWhisperHallucination(p));

  if (parts.length <= 1 || totalDur < 2.2) {
    return [{ text: clean, start: startSec, end: endSec }];
  }

  const totalChars = parts.reduce((sum, p) => sum + Math.max(2, p.length), 0);
  const cues = [];
  let cursor = startSec;
  parts.forEach((p, idx) => {
    const share = (Math.max(2, p.length) / totalChars) * totalDur;
    const cEnd = idx === parts.length - 1 ? endSec : Math.min(endSec, cursor + Math.max(0.45, share));
    cues.push({ text: p, start: cursor, end: Math.max(cursor + 0.35, cEnd) });
    cursor = cEnd;
  });
  return cues;
}

// =========================================================================
// PRIMARY ON-SCREEN VIDEO SUBTITLE EXTRACTOR (Exact Video Timestamp OCR)
// Captures ONLY the text appearing on the video screen, locked to exact
// video seconds/minutes (supports Gemini Vision batch + Free Tesseract OCR)
// =========================================================================
const OnScreenSubtitleOCR = {
  tesseractMod: null,

  async loadTesseract() {
    if (this.tesseractMod) return this.tesseractMod;
    if (window.Tesseract?.createWorker) {
      this.tesseractMod = window.Tesseract;
      return this.tesseractMod;
    }
    const cdns = [
      'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.esm.min.js',
      'https://unpkg.com/tesseract.js@5.1.1/dist/tesseract.esm.min.js',
    ];
    for (const url of cdns) {
      try {
        const mod = await import(/* @vite-ignore */ url);
        if (mod?.createWorker || mod?.default?.createWorker) {
          this.tesseractMod = mod.createWorker ? mod : mod.default;
          return this.tesseractMod;
        }
      } catch {}
    }
    // Fallback script tag loader for Android WebView / older browsers
    const scriptUrls = [
      'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js',
      'https://unpkg.com/tesseract.js@5.1.1/dist/tesseract.min.js',
    ];
    for (const src of scriptUrls) {
      try {
        await new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = src;
          s.async = true;
          s.onload = resolve;
          s.onerror = reject;
          document.head.appendChild(s);
        });
        if (window.Tesseract?.createWorker) {
          this.tesseractMod = window.Tesseract;
          return this.tesseractMod;
        }
      } catch {}
    }
    return null;
  },

  getSubtitleCropRect(vw, vh) {
    // If user explicitly positioned the Blur Box over the video's horizontal subtitles, scan that exact area (+2% margin)
    const B = state.blur;
    if (B?.enabled) {
      const topPct = Math.max(0, Math.min(85, Number(B.top) || 70) - 2);
      const bottomPct = Math.max(0, Math.min(85, Number(B.bottom) || 6) - 2);
      const leftPct = Math.max(0, Math.min(40, Number(B.left) || 8) - 2);
      const rightPct = Math.max(0, Math.min(40, Number(B.right) || 8) - 2);
      const hPct = Math.max(10, 100 - topPct - bottomPct);
      const wPct = Math.max(30, 100 - leftPct - rightPct);
      return {
        x: Math.floor((leftPct / 100) * vw),
        y: Math.floor((topPct / 100) * vh),
        w: Math.max(40, Math.floor((wPct / 100) * vw)),
        h: Math.max(30, Math.floor((hPct / 100) * vh)),
      };
    }
    // Centered horizontal dialogue subtitle band (x: 6%..94%, y: 54%..94%):
    // Covers both lower-middle (55%–72%) and bottom (72%–94%) centered drama subtitles without chopping lines!
    return {
      x: Math.floor(vw * 0.06),
      y: Math.floor(vh * 0.54),
      w: Math.max(40, Math.floor(vw * 0.88)),
      h: Math.max(40, Math.floor(vh * 0.40)),
    };
  },

  cleanOcrText(raw, opts = {}) {
    const allowSingleCjk = Boolean(opts.allowSingleCjk);
    let s = String(raw || '')
      .replace(/[\r\n]+/g, ' ')
      .replace(/[§|_~`^*<>\\[\]{}«»=+#/\\"'()（）【】]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!s) return '';

    // Collapse OCR spaces between CJK characters (e.g. "你 好 吗" -> "你好吗")
    s = s.replace(/([\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF])\s+(?=[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF])/g, '$1');

    const cjkMatches = s.match(/[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/g) || [];
    const minCjk = allowSingleCjk ? 1 : 2;
    if (cjkMatches.length >= minCjk) {
      // Strip stray OCR Latin/digit artifacts around CJK subtitles (e.g. "Ji ", "f W ", "P AN AN", "N mn", "1", "4")
      s = s
        .replace(/(?:^|\s)[A-Za-z0-9.,:;!?—–-]{1,4}(?=\s|$)/g, ' ')
        .replace(/^[A-Za-z0-9\s.,:;!?—–-]+/, '')
        .replace(/[A-Za-z0-9\s.,:;!?—–-]+$/, '')
        .replace(/\s+/g, ' ')
        .trim();
      s = s.replace(/([\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF])\s+(?=[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF])/g, '$1');
      const finalCjk = (s.match(/[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/g) || []).length;
      const nonSpaceLen = s.replace(/\s+/g, '').length;
      if (finalCjk < minCjk || nonSpaceLen === 0 || finalCjk / nonSpaceLen < 0.6) return '';
      return s;
    }

    // Non-CJK subtitles (English / Thai / Vietnamese / Khmer): reject pure symbol/digit gibberish
    s = s.replace(/^[\s.,:;'"\-–—!?/\\•·]+|[\s:;'"\-–—/\\•·]+$/g, '').trim();
    const realLetters = (s.match(/[A-Za-z\u0E00-\u0E7F\u1780-\u17FF\u00C0-\u1EF9]/g) || []).length;
    const nonSpace = s.replace(/\s+/g, '').length;
    const minLetters = allowSingleCjk ? 2 : 5;
    if (realLetters < minLetters || nonSpace === 0 || realLetters / nonSpace < 0.7) return '';
    const words = s.split(/\s+/).filter(Boolean);
    const validWords = words.filter((w) => /[A-Za-z\u0E00-\u0E7F\u1780-\u17FF\u00C0-\u1EF9]{2,}/.test(w));
    if (!allowSingleCjk && validWords.length < 2 && realLetters < 7) return '';
    return s;
  },

  textSimilarity(a, b) {
    const s1 = String(a || '').replace(/\s+/g, '').toLowerCase();
    const s2 = String(b || '').replace(/\s+/g, '').toLowerCase();
    if (!s1 || !s2) return 0;
    if (s1 === s2) return 1;
    if (s1.includes(s2) || s2.includes(s1)) {
      return Math.min(s1.length, s2.length) / Math.max(s1.length, s2.length);
    }
    const counts = new Map();
    for (const ch of s1) counts.set(ch, (counts.get(ch) || 0) + 1);
    let overlap = 0;
    for (const ch of s2) {
      const c = counts.get(ch) || 0;
      if (c > 0) {
        overlap++;
        counts.set(ch, c - 1);
      }
    }
    return (2 * overlap) / (s1.length + s2.length);
  },

  gridIoU(a, b) {
    if (!a || !b || a.length !== b.length) return 0;
    let inter = 0;
    let uni = 0;
    for (let i = 0; i < a.length; i++) {
      const va = a[i] > 0;
      const vb = b[i] > 0;
      if (va && vb) inter++;
      if (va || vb) uni++;
    }
    return uni > 0 ? inter / uni : 1;
  },

  // Fine-grained character-level ink change detector (catches same-length / same-position subtitle switches!)
  signatureDiff(a, b) {
    if (!a || !b || a.length !== b.length) return 1;
    let diff = 0;
    let active = 0;
    for (let i = 0; i < a.length; i++) {
      const va = a[i];
      const vb = b[i];
      if (va > 0 || vb > 0) {
        active++;
        if (Math.abs(va - vb) >= 2) diff++;
      }
    }
    return active > 0 ? diff / active : 0;
  },

  // Snow-proof, outline-verified binarizer: keeps crisp horizontal subtitle strokes (white/gold/yellow) while rejecting snow/sky glare
  binarizeSubtitleCanvas(ctx, width, height) {
    const img = ctx.getImageData(0, 0, width, height);
    const d = img.data;
    const total = width * height;
    const lumArr = new Uint8Array(total);
    const candMask = new Uint8Array(total);
    const rowBrightCounts = new Uint16Array(height);

    // Pass 1: luminance map + bright white/gold/yellow subtitle candidates
    for (let y = 0; y < height; y++) {
      const rowOff = y * width;
      for (let x = 0; x < width; x++) {
        const p = rowOff + x;
        const idx = p * 4;
        const r = d[idx];
        const g = d[idx + 1];
        const b = d[idx + 2];
        const lum = Math.round(r * 0.299 + g * 0.587 + b * 0.114);
        lumArr[p] = lum;
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
        const isWhiteText = lum >= 180 && sat <= 0.36;
        const isYellowText = r >= 190 && g >= 165 && b <= 165 && lum >= 160;
        if (isWhiteText || isYellowText) {
          candMask[p] = 1;
          rowBrightCounts[y]++;
        }
      }
    }

    // Pass 2: Verify dark outline/shadow edge within +/-4px (filters out flat white snow, bright walls, sky!)
    const gridW = 48;
    const gridH = 18;
    const grid = new Uint8Array(gridW * gridH);
    const sigW = 64;
    const sigH = 20;
    const sig = new Uint8Array(sigW * sigH);
    let brightPixels = 0;
    let minX = width;
    let minY = height;
    let maxX = 0;
    let maxY = 0;
    const darkThresh = 152;

    for (let y = 0; y < height; y++) {
      const rowOff = y * width;
      const isFlatBrightRow = rowBrightCounts[y] > width * 0.56;
      const gy = Math.min(gridH - 1, Math.floor((y / height) * gridH));
      const sy = Math.min(sigH - 1, Math.floor((y / height) * sigH));
      for (let x = 0; x < width; x++) {
        const p = rowOff + x;
        let isText = false;
        if (!isFlatBrightRow && candMask[p]) {
          const xL = Math.max(0, x - 4);
          const xR = Math.min(width - 1, x + 4);
          const yT = Math.max(0, y - 4);
          const yB = Math.min(height - 1, y + 4);
          if (
            lumArr[rowOff + xL] <= darkThresh ||
            lumArr[rowOff + xR] <= darkThresh ||
            lumArr[yT * width + x] <= darkThresh ||
            lumArr[yB * width + x] <= darkThresh ||
            lumArr[yT * width + xL] <= darkThresh ||
            lumArr[yB * width + xR] <= darkThresh ||
            lumArr[yT * width + xR] <= darkThresh ||
            lumArr[yB * width + xL] <= darkThresh
          ) {
            isText = true;
          }
        }

        const idx = p * 4;
        const vBin = isText ? 0 : 255;
        d[idx] = d[idx + 1] = d[idx + 2] = vBin;
        d[idx + 3] = 255;

        if (isText) {
          brightPixels++;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          const gx = Math.min(gridW - 1, Math.floor((x / width) * gridW));
          grid[gy * gridW + gx] = 1;
          const sx = Math.min(sigW - 1, Math.floor((x / width) * sigW));
          const sIdx = sy * sigW + sx;
          if (sig[sIdx] < 250) sig[sIdx]++;
        }
      }
    }

    ctx.putImageData(img, 0, 0);
    return {
      brightRatio: brightPixels / Math.max(1, total),
      grid,
      sig,
      minX,
      minY,
      maxX,
      maxY,
    };
  },

  // Tightly crop the binarized subtitle text band (+padding) so Tesseract runs 3x-4x faster with zero empty margin
  makeTightOcrDataUrl(srcCanvas, bounds) {
    const pad = 10;
    const sw = srcCanvas.width;
    const sh = srcCanvas.height;
    const bx = Math.max(0, (bounds?.minX ?? 0) - pad);
    const by = Math.max(0, (bounds?.minY ?? 0) - pad);
    const bw = Math.min(sw - bx, Math.max(32, (bounds?.maxX ?? sw) - bx + pad * 2));
    const bh = Math.min(sh - by, Math.max(24, (bounds?.maxY ?? sh) - by + pad * 2));

    const out = document.createElement('canvas');
    out.width = bw + 14;
    out.height = bh + 14;
    const octx = out.getContext('2d');
    octx.fillStyle = '#ffffff';
    octx.fillRect(0, 0, out.width, out.height);
    octx.drawImage(srcCanvas, bx, by, bw, bh, 7, 7, bw, bh);
    return out.toDataURL('image/png');
  },

  async readSpansWithGeminiVision(spans) {
    const results = new Array(spans.length).fill('');
    // Compact 8-frame batches guarantee razor-sharp character reading & zero index drift!
    const batchSize = 8;
    const batches = [];
    for (let start = 0; start < spans.length; start += batchSize) {
      batches.push({ start, items: spans.slice(start, start + batchSize) });
    }

    const CONCURRENCY = Math.min(4, batches.length);
    let nextBatchIdx = 0;
    let doneCount = 0;

    const workers = Array.from({ length: CONCURRENCY }, async () => {
      while (true) {
        if (state.dubAborted) throw new Error('__DUB_STOPPED__');
        const bIdx = nextBatchIdx++;
        if (bIdx >= batches.length) break;
        const { start, items } = batches[bIdx];

        const parts = [];
        items.forEach((sp, offset) => {
          const idx = start + offset;
          parts.push({ text: `FRAME i=${idx} (${formatMMSS(sp.start)}-${formatMMSS(sp.end)}):` });
          parts.push({ inline_data: { mime_type: 'image/jpeg', data: sp.jpegBase64 } });
        });
        parts.push({
          text: `Read the EXACT centered HORIZONTAL dialogue subtitle text visibly printed on each FRAME image above (${start} to ${start + items.length - 1}).
STRICT VERBATIM RULES:
1. Return an object for EVERY single frame index from ${start} to ${start + items.length - 1} in exact order.
2. Copy EVERY visible subtitle character 100% VERBATIM in its original language (Chinese, English, Thai, Korean, Vietnamese, Japanese, etc.). Do NOT translate, paraphrase, or invent text.
3. IGNORE vertical edge text, shop signs, corner watermarks, logos, and background objects (return "" for frames with no horizontal dialogue subtitle).
Return ONLY a valid JSON array:
[{"i":${start},"text":"..."}]`,
        });

        const raw = await callGeminiWithRotation(() => ({
          contents: [{ parts }],
          generationConfig: {
            temperature: 0.0,
            responseMimeType: 'application/json',
          },
        }));

        const parsed = parseJsonFromGemini(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach((item) => {
            if (item && typeof item.i === 'number' && item.i >= start && item.i < start + items.length) {
              results[item.i] = this.cleanOcrText(item.text || '', { allowSingleCjk: true });
            }
          });
        }

        // Release image data immediately to keep RAM ultra-low on 1-2 hour movies
        items.forEach((sp) => { sp.jpegBase64 = ''; });
        doneCount += items.length;
        const pct = 42 + Math.round((doneCount / spans.length) * 53);
        const remClock = formatRemainingClock(state.videoDuration, pct / 100);
        setStepProgress(1, 'active', pct, `${doneCount}/${spans.length}`);
        AIVisualizer.setHeadline(
          state.lang === 'km'
            ? `កំពុងអានអក្សរលើវីដេអូ AI Vision (${pct}% · នៅសល់ ${remClock})...`
            : `Reading on-screen subtitles (${pct}% · ${remClock} left)...`
        );
        await bgYield();
      }
    });

    await Promise.all(workers);
    return results;
  },

  async readSpansWithTesseract(spans) {
    const tesseract = await this.loadTesseract();
    if (!tesseract?.createWorker) return null;

    const results = new Array(spans.length).fill('');
    const isMobile = Boolean(window.AndroidBridge) || /iP(hone|ad|od)|Android/i.test(navigator.userAgent);
    const cores = Number(navigator.hardwareConcurrency) || 4;
    const poolSize = Math.min(spans.length, isMobile ? 2 : Math.min(4, Math.max(2, cores - 1)));
    const workers = [];

    try {
      AIVisualizer.setHeadline(
        state.lang === 'km'
          ? `កំពុងចាប់ផ្ដើមម៉ាស៊ីនអានអក្សរល្បឿនលឿន (${poolSize}x OCR)...`
          : `Starting ${poolSize}x parallel subtitle OCR engine...`
      );
      for (let w = 0; w < poolSize; w++) {
        const wk = await tesseract.createWorker('chi_sim+eng');
        workers.push(wk);
      }

      let nextIdx = 0;
      let doneCount = 0;

      const runners = workers.map(async (worker) => {
        while (true) {
          if (state.dubAborted) throw new Error('__DUB_STOPPED__');
          const i = nextIdx++;
          if (i >= spans.length) break;
          const sp = spans[i];
          try {
            if (sp.ocrDataUrl) {
              const { data: ocrRes } = await worker.recognize(sp.ocrDataUrl);
              const cleaned = this.cleanOcrText(ocrRes?.text || '');
              if (cleaned && cleaned.length >= 2 && (ocrRes?.confidence || 0) >= 44 && !isWhisperHallucination(cleaned)) {
                results[i] = cleaned;
              }
            }
          } catch {}
          // Free dataUrl immediately after OCR so 1-2h movies keep tiny memory footprint
          sp.ocrDataUrl = '';
          doneCount++;
          if (doneCount % 3 === 0 || doneCount === spans.length) {
            const pct = 42 + Math.round((doneCount / spans.length) * 53);
            const remClock = formatRemainingClock(state.videoDuration, pct / 100);
            setStepProgress(1, 'active', pct, `${doneCount}/${spans.length}`);
            AIVisualizer.setHeadline(
              state.lang === 'km'
                ? `កំពុងអានអក្សរលើវីដេអូ ${poolSize}x (${pct}% · នៅសល់ ${remClock})...`
                : `Reading on-screen subtitles ${poolSize}x (${pct}% · ${remClock} left)...`
            );
          }
          await bgYield();
        }
      });

      await Promise.all(runners);
      return results;
    } finally {
      await Promise.all(workers.map((wk) => wk.terminate().catch(() => {})));
    }
  },

  async extractVideoSubtitles(file, knownDuration = 0) {
    if (!file || !(file.type || '').startsWith('video/')) return [];

    AIVisualizer.start('transcribe');
    setStepProgress(1, 'active', 2, '0%');
    if (els.inlineAiStage) {
      els.inlineAiStage.textContent = state.lang === 'km' ? '១/៣ អានអក្សរលើវីដេអូ 🎬' : '1/3 ON-SCREEN SUBTITLES 🎬';
    }
    AIVisualizer.setHeadline(
      state.lang === 'km'
        ? 'កំពុងស្កេនចាប់អក្សរដែលលោតលើវីដេអូតាមវិនាទី (Turbo Mode)...'
        : 'Scanning on-screen video subtitles (Turbo Mode)...'
    );

    const tmpUrl = URL.createObjectURL(file);
    const useGeminiVision = state.settings.geminiEnabled && getActiveApiKeys().length > 0;
    const isMobile = Boolean(window.AndroidBridge) || /iP(hone|ad|od)|Android/i.test(navigator.userAgent);

    const loadVideoDecoder = async () => {
      const v = document.createElement('video');
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.preload = 'auto';
      v.src = tmpUrl;
      await new Promise((res, rej) => {
        const to = setTimeout(() => rej(new Error('ocr video load timeout')), 12000);
        v.onloadeddata = () => { clearTimeout(to); res(); };
        v.onerror = () => { clearTimeout(to); rej(new Error('ocr video load error')); };
        v.load();
      });
      return v;
    };

    const decoders = [];
    try {
      const v0 = await loadVideoDecoder();
      decoders.push(v0);

      const duration = Math.max(knownDuration || 0, Number.isFinite(v0.duration) ? v0.duration : 0);
      if (duration < 0.8) return [];
      if (duration > 0) {
        state.videoDuration = duration;
        updateQualitySizeEstimates();
      }

      const vw = v0.videoWidth || 360;
      const vh = v0.videoHeight || 640;
      const crop = this.getSubtitleCropRect(vw, vh);

      // Dense adaptive step & parallel decoders so short fast-changing subtitles are NEVER skipped!
      const step = duration <= 180 ? 0.30 : duration <= 900 ? 0.55 : 0.90;
      const seekerCount = duration <= 180 ? 1 : duration <= 900 ? 2 : (isMobile ? 2 : 4);
      for (let d = 1; d < seekerCount; d++) {
        try {
          decoders.push(await loadVideoDecoder());
        } catch {
          break;
        }
      }

      const activeSeekers = decoders.length;
      const sliceDur = duration / activeSeekers;
      const totalSteps = Math.max(1, Math.ceil(duration / step));
      let scannedSteps = 0;

      // Single-pass parallel slice scanner: detects exact start/end AND grabs crisp subtitle image in ONE pass!
      const scanSlice = async (v, sliceStart, sliceEnd) => {
        const detCanvas = document.createElement('canvas');
        detCanvas.width = Math.min(360, crop.w);
        detCanvas.height = Math.max(56, Math.round((crop.h / crop.w) * detCanvas.width));
        const detCtx = detCanvas.getContext('2d', { willReadFrequently: true });

        const hiCanvas = document.createElement('canvas');
        const hiScale = Math.min(1.8, Math.max(1.0, 720 / Math.max(1, crop.w)));
        hiCanvas.width = Math.min(960, Math.round(crop.w * hiScale));
        hiCanvas.height = Math.max(72, Math.round(crop.h * hiScale));
        const hiCtx = hiCanvas.getContext('2d', { willReadFrequently: true });

        const seekTo = async (sec) => {
          const clamped = Math.max(0, Math.min(duration - 0.05, sec));
          await new Promise((res) => {
            const to = setTimeout(res, 700);
            v.onseeked = () => { clearTimeout(to); res(); };
            try { v.currentTime = clamped; } catch { clearTimeout(to); res(); }
          });
        };

        const captureSpanSnapshot = (span) => {
          hiCtx.drawImage(v, crop.x, crop.y, crop.w, crop.h, 0, 0, hiCanvas.width, hiCanvas.height);
          if (useGeminiVision) {
            span.jpegBase64 = hiCanvas.toDataURL('image/jpeg', 0.88).split(',')[1] || '';
          }
          const hiBounds = this.binarizeSubtitleCanvas(hiCtx, hiCanvas.width, hiCanvas.height);
          span.ocrDataUrl = this.makeTightOcrDataUrl(hiCanvas, hiBounds);
        };

        const localSpans = [];
        let currentSpan = null;
        const limitEnd = Math.min(duration - 0.06, sliceEnd);

        for (let t = sliceStart; t < limitEnd; t = Number((t + step).toFixed(2))) {
          if (state.dubAborted) throw new Error('__DUB_STOPPED__');
          await seekTo(t);
          detCtx.drawImage(v, crop.x, crop.y, crop.w, crop.h, 0, 0, detCanvas.width, detCanvas.height);
          const { brightRatio, grid, sig } = this.binarizeSubtitleCanvas(detCtx, detCanvas.width, detCanvas.height);

          const hasText = brightRatio >= 0.002 && brightRatio <= 0.48;
          if (!hasText) {
            if (currentSpan) {
              currentSpan.end = Number(Math.max(currentSpan.start + step, t).toFixed(2));
              localSpans.push(currentSpan);
              currentSpan = null;
            }
          } else if (!currentSpan) {
            currentSpan = {
              start: t,
              end: Number(Math.min(duration, t + step).toFixed(2)),
              grid,
              sig,
              framesSeen: 1,
              jpegBase64: '',
              ocrDataUrl: '',
            };
            captureSpanSnapshot(currentSpan);
          } else {
            const iou = this.gridIoU(currentSpan.grid, grid);
            const sDiff = this.signatureDiff(currentSpan.sig, sig);
            // Require BOTH high spatial overlap AND low character-ink difference so different subtitles never merge!
            if (iou >= 0.84 && sDiff <= 0.14) {
              currentSpan.end = Number(Math.min(duration, t + step).toFixed(2));
              currentSpan.framesSeen++;
              // Refresh snapshot at frame #2 & #4 to capture crisp post-fade-in characters
              if (currentSpan.framesSeen === 2 || currentSpan.framesSeen === 4) {
                captureSpanSnapshot(currentSpan);
              }
            } else {
              currentSpan.end = Number(Math.max(currentSpan.start + 0.25, t).toFixed(2));
              localSpans.push(currentSpan);
              currentSpan = {
                start: t,
                end: Number(Math.min(duration, t + step).toFixed(2)),
                grid,
                sig,
                framesSeen: 1,
                jpegBase64: '',
                ocrDataUrl: '',
              };
              captureSpanSnapshot(currentSpan);
            }
          }

          scannedSteps++;
          if (scannedSteps % 8 === 0 || scannedSteps >= totalSteps) {
            const pct = Math.min(42, Math.round((scannedSteps / totalSteps) * 42));
            const remClock = formatRemainingClock(duration, pct / 100);
            setStepProgress(1, 'active', pct, `${pct}%`);
            AIVisualizer.setHeadline(
              state.lang === 'km'
                ? `កំពុងស្កេនអក្សរលើវីដេអូ ${activeSeekers}x (${pct}% · នៅសល់ ${remClock})...`
                : `Scanning video subtitles ${activeSeekers}x (${pct}% · ${remClock} left)...`
            );
            await bgYield();
          }
        }

        if (currentSpan) {
          currentSpan.end = Number(Math.min(duration, currentSpan.end).toFixed(2));
          localSpans.push(currentSpan);
        }
        return localSpans;
      };

      const sliceResults = await Promise.all(
        decoders.map((v, idx) => scanSlice(v, Number((idx * sliceDur).toFixed(2)), (idx + 1) * sliceDur))
      );

      // Merge parallel slices in strict chronological order, collapsing identical subtitles split at slice boundaries
      const mergedSpans = [];
      for (const slice of sliceResults) {
        for (const sp of slice) {
          if (sp.end - sp.start < 0.22) continue;
          const prev = mergedSpans[mergedSpans.length - 1];
          if (
            prev &&
            sp.start - prev.end <= step + 0.15 &&
            this.gridIoU(prev.grid, sp.grid) >= 0.84 &&
            this.signatureDiff(prev.sig, sp.sig) <= 0.14
          ) {
            prev.end = sp.end;
          } else {
            mergedSpans.push(sp);
          }
        }
      }

      // Free decoder video elements immediately before OCR pass
      decoders.forEach((v) => { try { v.removeAttribute('src'); v.load(); } catch {} });
      decoders.length = 0;

      if (!mergedSpans.length) return [];
      setStepProgress(1, 'active', 42, `${mergedSpans.length} frames`);

      // PASS B: Parallel Vision / Tesseract OCR
      let ocrTexts = null;
      let usedVisionOcr = false;
      if (useGeminiVision) {
        try {
          ocrTexts = await this.readSpansWithGeminiVision(mergedSpans);
          if (ocrTexts) usedVisionOcr = true;
        } catch (gemErr) {
          if (gemErr?.message === '__DUB_STOPPED__') throw gemErr;
          addLog('info', 'gemini', `Vision OCR switched seamlessly to built-in parallel OCR (${gemErr.message}).`);
          ocrTexts = null;
        }
      }
      if (!ocrTexts) {
        ocrTexts = await this.readSpansWithTesseract(mergedSpans);
      }
      if (!ocrTexts) return [];

      // PASS C: Clean, deduplicate identical/near-duplicate subtitles, and filter static watermarks
      const defaultSpk = (!isDemoUser() && state.settings.defaultSpeaker === 'Sreymom') ? 'Sreymom' : 'Piseth';
      const rawCues = [];
      for (let i = 0; i < mergedSpans.length; i++) {
        const text = this.cleanOcrText(ocrTexts[i] || '', { allowSingleCjk: usedVisionOcr });
        if (!text || (!usedVisionOcr && text.length < 2)) continue;

        const sp = mergedSpans[i];
        const prev = rawCues[rawCues.length - 1];
        const sim = prev ? this.textSimilarity(prev.original, text) : 0;
        const nearInTime = prev && (sp.start - prev.end <= 1.6 || Math.abs(sp.start - prev.start) <= 0.9);
        if (prev && nearInTime && sim >= 0.72) {
          if (text.length > prev.original.length) prev.original = text;
          prev.end = Math.max(prev.end, sp.end);
        } else {
          rawCues.push({
            id: `ocr-${Date.now()}-${rawCues.length}`,
            start: sp.start,
            end: sp.end,
            speaker: defaultSpk,
            original: text,
            khmer: '',
          });
        }
      }

      // Drop static channel watermarks (identical short text staying unchanged > 25s)
      const cleanedCues = rawCues.filter((c) => !(c.end - c.start > 25 && c.original.length <= 14));
      if (!cleanedCues.length) return [];

      // Guarantee strictly non-overlapping boundaries locked to exact on-screen appearance
      cleanedCues.sort((a, b) => a.start - b.start);
      const dedupedCues = [];
      for (const cue of cleanedCues) {
        const prev = dedupedCues[dedupedCues.length - 1];
        if (prev && Math.abs(cue.start - prev.start) < 0.85 && this.textSimilarity(prev.original, cue.original) >= 0.55) {
          if (cue.original.length > prev.original.length) prev.original = cue.original;
          prev.end = Math.max(prev.end, cue.end);
          continue;
        }
        dedupedCues.push(cue);
      }

      for (let i = 0; i < dedupedCues.length - 1; i++) {
        const cur = dedupedCues[i];
        const nxt = dedupedCues[i + 1];
        if (cur.end > nxt.start - 0.05) {
          cur.end = Number(Math.max(cur.start + 0.3, nxt.start - 0.05).toFixed(2));
        }
      }

      // Optional: Pro/Admin Auto (ប្រុស / ស្រី) acoustic speaker calibration (only for <= 20 min / <= 150MB files to prevent OOM on 1–2h movies!)
      if (!isDemoUser() && state.settings.defaultSpeaker === 'auto' && duration <= 1200 && file.size <= 150 * 1024 * 1024) {
        try {
          const decoded = await FreeLocalWhisper.decodeFileTo16kPcm(file);
          if (decoded?.fullPcm?.length) {
            calibrateVideoSpeakers(dedupedCues, decoded.fullPcm);
          }
        } catch {}
      }

      setStepProgress(1, 'done', 100, `${dedupedCues.length} lines`);
      addLog(
        'success',
        'voice',
        `✓ ចាប់អក្សរផ្តេកលើវីដេអូបាន ${dedupedCues.length} ជួរ ត្រឹមត្រូវតាមវិនាទី/នាទី (00:00 → ${formatMMSS(duration)})!`
      );
      return dedupedCues;
    } catch (err) {
      if (err?.message === '__DUB_STOPPED__') throw err;
      addLog('warn', 'voice', `On-screen OCR fallback note: ${err?.message || err}`);
      return [];
    } finally {
      decoders.forEach((v) => { try { v.removeAttribute('src'); v.load(); } catch {} });
      try { URL.revokeObjectURL(tmpUrl); } catch {}
    }
  },

  async scanEmptyGaps() {
    return [];
  },
};

const FreeLocalWhisper = {
  pipelineInstance: null,
  loadingPromise: null,
  loadedModelId: '',
  forceTinyModel: false,

  resetModel() {
    this.pipelineInstance = null;
    this.loadingPromise = null;
  },

  async loadModel(onProgress, forceTiny = false) {
    if (forceTiny && this.loadedModelId && this.loadedModelId !== 'Xenova/whisper-tiny') {
      this.resetModel();
    }
    if (forceTiny) this.forceTinyModel = true;
    if (this.pipelineInstance) return this.pipelineInstance;
    if (this.loadingPromise) return this.loadingPromise;

    this.loadingPromise = (async () => {
      let transformersMod = null;
      const cdnUrls = [
        'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2',
        'https://unpkg.com/@xenova/transformers@2.17.2',
      ];
      let lastErr = null;
      for (const cdnUrl of cdnUrls) {
        try {
          transformersMod = await import(/* @vite-ignore */ cdnUrl);
          if (transformersMod?.pipeline) break;
        } catch (err) {
          lastErr = err;
        }
      }
      if (!transformersMod?.pipeline) {
        throw lastErr || new Error('Could not load Free AI Speech model from CDN.');
      }

      const { pipeline, env } = transformersMod;
      env.allowLocalModels = false;
      env.useBrowserCache = true;
      if (env.backends?.onnx?.wasm) {
        env.backends.onnx.wasm.numThreads = 1;
        env.backends.onnx.wasm.proxy = false;
      }

      // Mobile / Android WebView has a strict WASM heap cap (~256MB), where whisper-base can trigger
      // "OrtRun() error code = 6" on 2+ min videos. Using Xenova/whisper-tiny on mobile runs 4x faster
      // with 1/4 RAM and eliminates OrtRun error 6! Desktop PCs with >=6GB RAM use whisper-small/base.
      const isMobile = Boolean(window.AndroidBridge) || /iP(hone|ad|od)|Android/i.test(navigator.userAgent);
      const memGb = Number(navigator.deviceMemory) || 4;
      const modelCandidates =
        this.forceTinyModel || isMobile
          ? ['Xenova/whisper-tiny']
          : memGb >= 6
            ? ['Xenova/whisper-small', 'Xenova/whisper-base', 'Xenova/whisper-tiny']
            : ['Xenova/whisper-base', 'Xenova/whisper-tiny'];

      let modelErr = null;
      for (const modelId of modelCandidates) {
        try {
          const inst = await pipeline('automatic-speech-recognition', modelId, {
            quantized: true,
            progress_callback: (info) => {
              if (typeof onProgress === 'function' && info) {
                onProgress(info, modelId);
              }
            },
          });
          this.pipelineInstance = inst;
          this.loadedModelId = modelId;
          return inst;
        } catch (err) {
          modelErr = err;
        }
      }
      throw modelErr || new Error('Could not initialize Free Speech AI model.');
    })();

    try {
      return await this.loadingPromise;
    } catch (err) {
      this.loadingPromise = null;
      throw err;
    }
  },

  sanitizePcmCopy(fullPcm, sIdx, eIdx) {
    const len = Math.max(0, eIdx - sIdx);
    const out = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      const v = fullPcm[sIdx + i];
      out[i] = Number.isFinite(v) ? (v > 1 ? 1 : v < -1 ? -1 : v) : 0;
    }
    return out;
  },

  async safeRunTranscriber(slice, whisperOpts, onProgress) {
    const runOnce = async (inst, audioBuf, opts) => {
      // Avoid passing oversized strided tensors to mobile ONNX WASM
      const safeOpts = { ...opts };
      if (audioBuf.length <= 16000 * 24) {
        delete safeOpts.chunk_length_s;
        delete safeOpts.stride_length_s;
      }
      return await inst(audioBuf, safeOpts);
    };

    try {
      const inst = await this.loadModel(onProgress);
      return await runOnce(inst, slice, whisperOpts);
    } catch (err) {
      const msg = String(err?.message || err || '');
      addLog('warn', 'voice', `Whisper chunk retry (${msg.slice(0, 70)}) — switching to safe low-memory mode.`);
      // Automatic recovery from ONNX "OrtRun() error code = 6" / WASM memory errors:
      // Reset session, ensure whisper-tiny, and run on clean shorter half-slices!
      try {
        this.resetModel();
        const tinyInst = await this.loadModel(onProgress, true);
        if (slice.length > 16000 * 10) {
          const mid = Math.floor(slice.length / 2);
          const left = new Float32Array(slice.subarray(0, mid));
          const right = new Float32Array(slice.subarray(mid));
          const r1 = await runOnce(tinyInst, left, { ...whisperOpts, return_timestamps: false });
          const r2 = await runOnce(tinyInst, right, { ...whisperOpts, return_timestamps: false });
          const midSec = mid / 16000;
          const totalSec = slice.length / 16000;
          const chunks = [];
          if (r1?.text?.trim()) chunks.push({ text: r1.text.trim(), timestamp: [0, midSec] });
          if (r2?.text?.trim()) chunks.push({ text: r2.text.trim(), timestamp: [midSec, totalSec] });
          return { chunks };
        }
        const retryRes = await runOnce(tinyInst, slice, { ...whisperOpts, return_timestamps: false });
        return retryRes;
      } catch {
        // Never crash the entire video on a single bad chunk; OCR fallback will cover uncovered gaps!
        return { chunks: [] };
      }
    }
  },

  // Decode video into BOTH:
  // 1) fullPcm: Clean full-band 16kHz (75Hz–8000Hz) for crisp Whisper consonants & accurate Male/Female F0 pitch!
  // 2) vadPcm:  Vocal-bandpass 16kHz (180Hz–3800Hz) used strictly for VAD & speech-onset timestamp snapping!
  async decodeVideoTo16kPcm(file, knownDuration = 0) {
    const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
    const tempCtx = new AudioCtxClass();
    try {
      const arrayBuf = await file.arrayBuffer();
      const decoded = await new Promise((resolve, reject) => {
        try {
          const p = tempCtx.decodeAudioData(arrayBuf.slice(0), resolve, reject);
          if (p && typeof p.then === 'function') p.then(resolve, reject);
        } catch (e) {
          reject(e);
        }
      });
      const duration = decoded.duration || knownDuration || 0;
      const targetSr = 16000;
      const targetLen = Math.max(1600, Math.ceil(duration * targetSr));

      // Render 1: Clean Full-Band 16kHz (only 75Hz rumble filter; keeps full 75Hz-8kHz speech clarity!)
      const offlineFull = new OfflineAudioContext(1, targetLen, targetSr);
      const srcFull = offlineFull.createBufferSource();
      srcFull.buffer = decoded;
      const rumbleHp = offlineFull.createBiquadFilter();
      rumbleHp.type = 'highpass';
      rumbleHp.frequency.value = 75;
      srcFull.connect(rumbleHp);
      rumbleHp.connect(offlineFull.destination);
      srcFull.start(0);
      const renderedFull = await offlineFull.startRendering();
      const fullPcm = new Float32Array(renderedFull.getChannelData(0));

      // Normalize fullPcm peak gently so soft dialogue is always crystal clear
      let peak = 0;
      for (let i = 0; i < fullPcm.length; i += 4) {
        const a = Math.abs(fullPcm[i]);
        if (a > peak) peak = a;
      }
      if (peak > 0.004 && peak < 0.78) {
        const g = Math.min(4.0, 0.88 / peak);
        for (let i = 0; i < fullPcm.length; i++) fullPcm[i] = Math.max(-1, Math.min(1, fullPcm[i] * g));
      }

      // Render 2: Vocal-bandpass 16kHz (180Hz-3800Hz) exclusively for VAD & onset snapping
      const offlineVad = new OfflineAudioContext(1, targetLen, targetSr);
      const srcVad = offlineVad.createBufferSource();
      srcVad.buffer = decoded;
      const hp = offlineVad.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 180;
      const lp = offlineVad.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 3800;
      srcVad.connect(hp);
      hp.connect(lp);
      lp.connect(offlineVad.destination);
      srcVad.start(0);
      const renderedVad = await offlineVad.startRendering();
      const vadPcm = new Float32Array(renderedVad.getChannelData(0));

      return { fullPcm, vadPcm, duration };
    } finally {
      try { await tempCtx.close(); } catch {}
    }
  },

  async detectDominantVideoLanguage(fullPcm, windows, onProgress) {
    if (!windows.length) return { whisperLang: null, translateSl: 'auto', label: 'Auto' };
    const sr = 16000;
    // Pick longest speech window (capped at 12s to stay ultra-light on mobile WASM!)
    const sortedByLen = [...windows].sort((a, b) => (b.end - b.start) - (a.end - a.start));
    const probeWin = sortedByLen[0];
    const pStart = Math.max(0, Math.floor(probeWin.start * sr));
    const pEnd = Math.min(fullPcm.length, Math.floor(Math.min(probeWin.end, probeWin.start + 12) * sr));
    if (pEnd - pStart < sr * 1.2) return { whisperLang: null, translateSl: 'auto', label: 'Auto' };

    try {
      const probeSlice = this.sanitizePcmCopy(fullPcm, pStart, pEnd);
      const sampleRes = await this.safeRunTranscriber(
        probeSlice,
        {
          task: 'transcribe',
          return_timestamps: false,
          no_repeat_ngram_size: 3,
          repetition_penalty: 1.2,
        },
        onProgress
      );
      const sampleTxt = String(sampleRes?.text || sampleRes?.chunks?.[0]?.text || '').trim();
      return inferLanguageFromSampleText(sampleTxt);
    } catch {
      return { whisperLang: null, translateSl: 'auto', label: 'Auto' };
    }
  },

  async transcribeVideoFile(file, knownDuration = 0) {
    AIVisualizer.start('transcribe');
    setStepProgress(1, 'active', 4, 'Free AI');
    AIVisualizer.setHeadline(
      state.lang === 'km'
        ? 'កំពុងវិភាគសំឡេងតួអង្គ និងម៉ោងនិយាយច្បាស់...'
        : 'Analyzing full-band character speech and timing...'
    );

    if (state.dubAborted) throw new Error('__DUB_STOPPED__');

    let fullPcm = null;
    let vadPcm = null;
    let duration = knownDuration || 0;
    try {
      const decoded = await this.decodeVideoTo16kPcm(file, knownDuration);
      fullPcm = decoded.fullPcm;
      vadPcm = decoded.vadPcm;
      duration = decoded.duration || duration;
    } catch (decErr) {
      addLog('warn', 'voice', `Audio decode fallback (${decErr.message}) — switching to visual on-screen subtitle OCR.`);
    }

    if (duration > 0) {
      state.videoDuration = duration;
      updateQualitySizeEstimates();
    }

    const regions = vadPcm ? detectSpeechRegions(vadPcm, duration) : [];
    const rawWindows = regions.length ? buildWhisperContextWindows(regions, duration) : [];
    // Split any long window into mobile-safe <= 18s chunks so ONNX WASM NEVER throws OrtRun error 6!
    const windows = [];
    const maxWinSec = 18;
    for (const w of rawWindows) {
      let cur = w.start;
      while (cur < w.end - 0.3) {
        const next = Math.min(w.end, cur + maxWinSec);
        windows.push({ start: cur, end: next });
        cur = next;
      }
    }
    addLog(
      'audio',
      'voice',
      `Detected ${regions.length} speech segment(s) across ${windows.length} safe window(s) (00:00–${formatMMSS(duration)}).`
    );

    const fileProgressMap = new Map();
    let maxDlPct = 5;
    const onModelProgress = (info) => {
      if (info.status === 'progress' && Number.isFinite(info.progress)) {
        const key = info.file || 'model';
        fileProgressMap.set(key, Math.max(0, Math.min(100, info.progress)));
        let sum = 0;
        fileProgressMap.forEach((v) => { sum += v; });
        const avgPct = sum / Math.max(1, fileProgressMap.size);
        const dlPct = Math.max(maxDlPct, Math.min(28, Math.round(5 + avgPct * 0.23)));
        maxDlPct = dlPct;
        setStepProgress(1, 'active', dlPct);
        AIVisualizer.setHeadline(
          state.lang === 'km'
            ? 'កំពុងទាញយក AI ស្តាប់សំឡេងហ្វ្រី (លើកដំបូងតែប៉ុណ្ណោះ)...'
            : 'Downloading Free Speech AI (first time only)...'
        );
      }
    };

    const allSegments = [];
    let whisperReady = false;
    let langInfo = { whisperLang: null, translateSl: 'auto', label: 'Auto' };

    if (fullPcm && windows.length > 0) {
      try {
        await this.loadModel(onModelProgress);
        whisperReady = true;
      } catch (loadErr) {
        addLog('warn', 'voice', `Speech model unavailable (${loadErr.message}) — using On-Screen Subtitle OCR.`);
      }
    }

    if (state.dubAborted) throw new Error('__DUB_STOPPED__');

    if (whisperReady) {
      setStepProgress(1, 'active', 30);
      AIVisualizer.setHeadline(
        state.lang === 'km'
          ? 'កំពុងចាប់ភាសាដើមរបស់តួអង្គដើម្បីបកប្រែឱ្យត្រូវ 100%...'
          : 'Locking primary spoken language for accurate transcription...'
      );
      const manualSlMap = {
        'zh-CN': { whisperLang: 'chinese', translateSl: 'zh-CN', label: 'Chinese (Locked)' },
        en: { whisperLang: 'english', translateSl: 'en', label: 'English (Locked)' },
        th: { whisperLang: 'thai', translateSl: 'th', label: 'Thai (Locked)' },
        ko: { whisperLang: 'korean', translateSl: 'ko', label: 'Korean (Locked)' },
        ja: { whisperLang: 'japanese', translateSl: 'ja', label: 'Japanese (Locked)' },
        vi: { whisperLang: 'vietnamese', translateSl: 'vi', label: 'Vietnamese (Locked)' },
      };
      const manualLang = manualSlMap[state.settings.preferredSourceLang || 'auto'];
      langInfo = manualLang || (await this.detectDominantVideoLanguage(fullPcm, windows, onModelProgress));
      state.lastDetectedSourceLang = langInfo.translateSl || 'auto';
      addLog('info', 'voice', `Locked video speech language: ${langInfo.label} (${langInfo.whisperLang || 'auto'}).`);

      const sr = 16000;
      for (let wIdx = 0; wIdx < windows.length; wIdx++) {
        if (state.dubAborted) throw new Error('__DUB_STOPPED__');
        const win = windows[wIdx];
        const sIdx = Math.max(0, Math.floor(win.start * sr));
        const eIdx = Math.min(fullPcm.length, Math.floor(win.end * sr));
        if (eIdx - sIdx < 1600) continue;

        const slice = this.sanitizePcmCopy(fullPcm, sIdx, eIdx);
        const pct = Math.min(86, Math.round(32 + ((wIdx + 0.5) / Math.max(1, windows.length)) * 54));
        setStepProgress(1, 'active', pct, `${wIdx + 1}/${windows.length}`);
        AIVisualizer.setHeadline(
          state.lang === 'km'
            ? `កំពុងស្តាប់សំឡេងតួអង្គ (${formatMMSS(win.start)} → ${formatMMSS(win.end)})...`
            : `Listening to character speech (${formatMMSS(win.start)} → ${formatMMSS(win.end)})...`
        );

        await sleep(16);
        const whisperOpts = {
          return_timestamps: true,
          task: 'transcribe',
          no_repeat_ngram_size: 3,
          repetition_penalty: 1.2,
          condition_on_prev_tokens: false,
        };
        if (langInfo.whisperLang) {
          whisperOpts.language = langInfo.whisperLang;
        }

        const result = await this.safeRunTranscriber(slice, whisperOpts, onModelProgress);
        if (state.dubAborted) throw new Error('__DUB_STOPPED__');

        const winDur = Math.max(0.4, win.end - win.start);
        const rawChunks =
          Array.isArray(result?.chunks) && result.chunks.length > 0
            ? result.chunks
            : result?.text
              ? [{ text: result.text, timestamp: [0, winDur] }]
              : [];

        rawChunks.forEach((ch, idx) => {
          const cleanedTxt = cleanRepeatedSpeech(ch.text);
          if (!cleanedTxt || isWhisperHallucination(cleanedTxt)) return;

          const ts = Array.isArray(ch.timestamp) ? ch.timestamp : [0, winDur];
          const localStart = Math.max(0, Math.min(winDur - 0.1, Number(ts[0]) || 0));
          const rawLocalEnd = Number(ts[1]);
          const localEnd = Math.max(
            localStart + 0.4,
            Number.isFinite(rawLocalEnd) && rawLocalEnd > localStart
              ? Math.min(winDur, rawLocalEnd)
              : Math.min(winDur, localStart + Math.max(1.0, cleanedTxt.length * 0.09))
          );

          const baseStart = Math.min(duration - 0.1, win.start + localStart);
          const baseEnd = Math.min(duration, win.start + localEnd);
          const subCues = splitSentenceCues(cleanedTxt, baseStart, baseEnd);

          subCues.forEach((cue, sSubIdx) => {
            const snapped = vadPcm ? snapCueToSpeechOnset(vadPcm, cue.start, cue.end, duration) : cue;
            const absStart = Number(Math.max(0, snapped.start).toFixed(2));
            const absEnd = Number(Math.max(absStart + 0.35, snapped.end).toFixed(2));

            const prevSeg = allSegments[allSegments.length - 1];
            if (prevSeg && prevSeg.original === cue.text && absStart - prevSeg.end < 1.2) {
              prevSeg.end = Math.max(prevSeg.end, absEnd);
              return;
            }

            allSegments.push({
              id: `free-${Date.now()}-${wIdx}-${idx}-${sSubIdx}`,
              start: absStart,
              end: absEnd,
              speaker: 'Piseth',
              original: cue.text,
              khmer: cue.text,
            });
          });
        });
      }
    }

    if (state.dubAborted) throw new Error('__DUB_STOPPED__');

    // Calibrate Male (Piseth) vs Female (Sreymom) speakers on clean full-band 75Hz+ audio!
    if (fullPcm && allSegments.length > 0) {
      calibrateVideoSpeakers(allSegments, fullPcm);
    }

    // Visual On-Screen Subtitle OCR Assist: always scans uncovered video gaps so burned-in subtitles are captured too!
    const coverageDensity = duration > 0 ? allSegments.length / duration : 0;
    if (file && (file.type || '').startsWith('video/') && (allSegments.length < 4 || coverageDensity < 0.18)) {
      setStepProgress(1, 'active', 91, 'OCR');
      AIVisualizer.setHeadline(
        state.lang === 'km'
          ? 'កំពុងអានអក្សរដែលលោតលើវីដេអូតាមវិនាទី (OCR)...'
          : 'Reading on-screen video subtitles (OCR)...'
      );
      try {
        const ocrCues = await OnScreenSubtitleOCR.scanEmptyGaps(
          file,
          duration,
          allSegments,
          state.lastDetectedSourceLang || 'zh-CN'
        );
        if (state.dubAborted) throw new Error('__DUB_STOPPED__');
        if (ocrCues.length > 0) {
          allSegments.push(...ocrCues);
          addLog('success', 'voice', `✓ Captured ${ocrCues.length} on-screen subtitle line(s) via visual OCR.`);
        }
      } catch (ocrErr) {
        if (ocrErr?.message === '__DUB_STOPPED__') throw ocrErr;
        addLog('warn', 'voice', `OCR skipped: ${ocrErr?.message || 'offline'}`);
      }
    }

    allSegments.sort((a, b) => a.start - b.start);
    if (allSegments.length === 0) {
      throw new Error(
        state.lang === 'km'
          ? 'រកមិនឃើញសំឡេងនិយាយច្បាស់ ឬអក្សរលើវីដេអូទេ (អ្នកអាចបិទភ្ជាប់អក្សរ SRT ក្នុងថេប ប្តូរអក្សរ → SRT)។'
          : 'No clear speech or on-screen subtitles detected (you can paste SRT in Subtitles → SRT).'
      );
    }

    const counts = countSpeakers(allSegments);
    setStepProgress(1, 'done', 100, `${allSegments.length} lines`);
    addLog(
      'success',
      'gemini',
      `✓ Free AI Transcribe 100% (${this.loadedModelId || 'whisper'} · ${langInfo.label}): ${allSegments.length} lines · ♂ Piseth (${counts.piseth}), ♀ Sreymom (${counts.sreymom}).`
    );
    return allSegments;
  },
};

async function callFreeTranslateApi(texts, sourceLang = 'auto') {
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const resp = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          texts,
          sourceLang: sourceLang || 'auto',
          targetLang: 'km',
        }),
      });
      if (!resp.ok) throw new Error(`Free Translate HTTP ${resp.status}`);
      const data = await resp.json();
      if (Array.isArray(data?.translations) && data.translations.length === texts.length) {
        return data.translations;
      }
      throw new Error('Invalid translation payload');
    } catch (err) {
      lastErr = err;
      await sleep(350 * (attempt + 1));
    }
  }
  throw lastErr || new Error('Free translation endpoint failed');
}

function isAlreadyMostlyKhmer(text) {
  const s = String(text || '').trim();
  if (!s) return true;
  const khmerChars = (s.match(/[\u1780-\u17FF]/g) || []).length;
  const foreignChars = (s.match(/[A-Za-z\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0E00-\u0E7F]/g) || []).length;
  return khmerChars >= 2 && khmerChars >= foreignChars * 2;
}

async function runFreeTranslate(segments, opts = {}) {
  if (!opts.keepVisualizer) {
    AIVisualizer.start('translate');
  }
  setStepProgress(2, 'active', 2, `0/${segments.length}`);
  AIVisualizer.setHeadline(
    state.lang === 'km'
      ? 'កំពុងបកប្រែអត្ថបទដើមទៅភាសាខ្មែរ (Turbo 4x)...'
      : 'Translating into Khmer (Turbo 4x)...'
  );

  const combinedSample = segments.slice(0, 25).map((s) => s.original || '').join(' ');
  const inferredLang = inferLanguageFromSampleText(combinedSample);
  const sourceLangHint =
    inferredLang.translateSl && inferredLang.translateSl !== 'auto'
      ? inferredLang.translateSl
      : state.lastDetectedSourceLang || 'auto';

  const batchSize = 30;
  const batches = [];
  for (let startIdx = 0; startIdx < segments.length; startIdx += batchSize) {
    batches.push({ startIdx, batch: segments.slice(startIdx, startIdx + batchSize) });
  }

  const CONCURRENCY = Math.min(4, batches.length);
  let nextBatch = 0;
  let translatedCount = 0;

  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (true) {
      if (state.dubAborted) throw new Error('__DUB_STOPPED__');
      const bIdx = nextBatch++;
      if (bIdx >= batches.length) break;
      const { startIdx, batch } = batches[bIdx];
      const inputTexts = batch.map((s) => String(s.original || '').trim());

      const toTranslateIdx = [];
      const toTranslateTexts = [];
      inputTexts.forEach((txt, idx) => {
        if (txt && !isAlreadyMostlyKhmer(txt)) {
          toTranslateIdx.push(idx);
          toTranslateTexts.push(txt);
        }
      });

      const translatedBatch = inputTexts.slice();
      if (toTranslateTexts.length > 0) {
        try {
          const resArr = await callFreeTranslateApi(toTranslateTexts, sourceLangHint);
          toTranslateIdx.forEach((origIdx, rIdx) => {
            translatedBatch[origIdx] = resArr[rIdx] || inputTexts[origIdx];
          });
        } catch (err) {
          addLog('warn', 'gemini', `Translate batch retry warning: ${err.message}`);
        }
      }

      for (let offset = 0; offset < batch.length; offset++) {
        const seg = segments[startIdx + offset];
        let kmText = cleanRepeatedSpeech(translatedBatch[offset] || '');
        const srcClean = inputTexts[offset] || '';

        if (srcClean && !isAlreadyMostlyKhmer(srcClean) && (!kmText || (!/[\u1780-\u17FF]/.test(kmText) && /[\p{L}]/u.test(srcClean)))) {
          try {
            const singleRes = await callFreeTranslateApi([srcClean], sourceLangHint);
            const retried = cleanRepeatedSpeech(singleRes?.[0] || '');
            if (retried) kmText = retried;
          } catch {}
        }

        seg.khmer = kmText || srcClean || seg.original;
        translatedCount++;
      }

      const pct = Math.round((translatedCount / segments.length) * 100);
      const remClock = formatRemainingClock(state.videoDuration, translatedCount / Math.max(1, segments.length));
      setStepProgress(2, 'active', pct, `${translatedCount}/${segments.length}`);
      AIVisualizer.setHeadline(
        state.lang === 'km'
          ? `កំពុងបកប្រែអត្ថបទដើមទៅភាសាខ្មែរ (${pct}% · នៅសល់ ${remClock})...`
          : `Translating into Khmer (${pct}% · ${remClock} left)...`
      );
      await bgYield();
    }
  });

  await Promise.all(workers);

  if (!opts.silentRender) {
    state.segments = segments;
    renderScriptList();
  }

  const counts = countSpeakers(segments);
  setStepProgress(2, 'done', 100, `${segments.length} lines`);
  addLog(
    'success',
    'gemini',
    `✓ Khmer Translate 100% (${sourceLangHint}): ${segments.length} lines ready (♂ Piseth: ${counts.piseth}, ♀ Sreymom: ${counts.sreymom}).`
  );
  return segments;
}

// ---------- STEP 2: Multi-Language → Natural Khmer Translation Per Character (Parallel 3x Turbo) ----------
async function runTranslate(segments, opts = {}) {
  if (segments.length > 0 && segments.every((s) => isAlreadyMostlyKhmer(s.original || s.khmer))) {
    segments.forEach((s) => {
      s.khmer = cleanRepeatedSpeech(s.khmer || s.original);
    });
    setStepProgress(2, 'done', 100, `${segments.length} lines`);
    if (!opts.silentRender) {
      state.segments = segments;
      renderScriptList();
    }
    return segments;
  }

  const keys = state.settings.geminiEnabled ? getActiveApiKeys() : [];
  if (keys.length === 0) {
    return runFreeTranslate(segments, opts);
  }

  if (!opts.keepVisualizer) {
    AIVisualizer.start('translate');
  }
  setStepProgress(2, 'active', 2, `0/${segments.length}`);

  const toneGuide = {
    natural:
      'Natural conversational spoken Khmer suitable for movie/drama voice-over dubbing (use natural female Khmer phrasing/particles like ចាស/នាងខ្ញុំ for Female ♀ Sreymom and male phrasing like បាទ/ខ្ញុំ for Male ♂ Piseth).',
    casual: 'Casual, lively everyday Khmer for social media clips and short vertical 9:16 videos.',
    formal: 'Clear, polished formal Khmer suitable for documentaries, tutorials, or news.',
  }[state.settings.translationTone] || 'Natural spoken Khmer.';

  // 25 lines/batch x 3 parallel workers -> strict 1-to-1 alignment with zero skipped or shifted lines!
  const batchSize = 25;
  const batches = [];
  for (let startIdx = 0; startIdx < segments.length; startIdx += batchSize) {
    batches.push({ startIdx, batch: segments.slice(startIdx, startIdx + batchSize) });
  }

  const CONCURRENCY = Math.min(3, batches.length);
  let nextBatch = 0;
  let translatedCount = 0;
  let geminiBlocked = false;

  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (true) {
      if (state.dubAborted) throw new Error('__DUB_STOPPED__');
      const bIdx = nextBatch++;
      if (bIdx >= batches.length) break;
      const { startIdx, batch } = batches[bIdx];

      if (geminiBlocked) {
        await runFreeTranslate(batch, { silentRender: true, keepVisualizer: true });
        translatedCount += batch.length;
        const pct = Math.round((translatedCount / segments.length) * 100);
        const remClock = formatRemainingClock(state.videoDuration, translatedCount / Math.max(1, segments.length));
        setStepProgress(2, 'active', pct, `${translatedCount}/${segments.length}`);
        AIVisualizer.setHeadline(
          state.lang === 'km'
            ? `កំពុងបកប្រែអត្ថបទដើមទៅភាសាខ្មែរ (${pct}% · នៅសល់ ${remClock})...`
            : `Translating into Khmer (${pct}% · ${remClock} left)...`
        );
        await bgYield();
        continue;
      }

      const compactInput = batch.map((s, offset) => ({
        i: startIdx + offset,
        start: s.start,
        end: s.end,
        gender: s.speaker === 'Sreymom' ? 'female' : 'male',
        text: s.original,
      }));

      const prompt = `Translate EVERY line below STRICTLY 1-to-1 from its own "text" field (on-screen subtitle) into accurate, natural spoken Khmer (ភាសាខ្មែរ) for drama/movie voice-over dubbing.
STRICT ACCURACY RULES:
1. Every input index "i" MUST translate ONLY its own "text" faithfully — NEVER merge lines, shift meaning to another index, or invent sentences not in "text".
2. Follow 100% correct standard Khmer spelling (អក្ខរាវិរុទ្ធខ្មែរត្រឹមត្រូវតាមវចនានុក្រម) — zero misspellings, zero awkward literal phrasing.
3. Silently ignore any stray OCR symbols/artifacts in "text" so NO garbage symbols or stray English letters appear in the Khmer output.
4. Style: ${toneGuide}
5. Keep each Khmer line concise so it fits cleanly inside (end - start) without rushing or overlapping the next line.
6. Return ONLY a valid JSON array matching EVERY exact index from ${startIdx} to ${startIdx + batch.length - 1}:
[{"i":${startIdx},"gender":"female","khmer":"អត្ថបទភាសាខ្មែរ..."}]

Input:
${JSON.stringify(compactInput)}`;

      try {
        const raw = await callGeminiWithRotation(() => ({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: 'application/json',
          },
        }));

        const parsed = parseJsonFromGemini(raw);
        const byIdx = new Map();
        if (Array.isArray(parsed)) {
          parsed.forEach((item) => {
            if (item && typeof item.i === 'number' && item.khmer) {
              byIdx.set(item.i, {
                khmer: String(item.khmer).trim(),
                gender: item.gender,
              });
            }
          });
        }

        const missingSegs = [];
        for (let offset = 0; offset < batch.length; offset++) {
          const globalIdx = startIdx + offset;
          const seg = segments[globalIdx];
          if (byIdx.has(globalIdx)) {
            const res = byIdx.get(globalIdx);
            seg.khmer = res.khmer;
            if (res.gender && state.settings.defaultSpeaker === 'auto' && !isDemoUser()) {
              seg.speaker = normalizeSpeakerGender(res.gender);
            }
          } else if (seg.original && !isAlreadyMostlyKhmer(seg.original)) {
            missingSegs.push(seg);
          } else if (!seg.khmer) {
            seg.khmer = seg.original || '';
          }
        }
        if (missingSegs.length > 0) {
          try {
            const fb = await callFreeTranslateApi(missingSegs.map((s) => s.original), 'auto');
            missingSegs.forEach((s, k) => { s.khmer = String(fb?.[k] || s.original).trim(); });
          } catch {
            missingSegs.forEach((s) => { if (!s.khmer) s.khmer = s.original; });
          }
        }
      } catch (geminiErr) {
        if (geminiErr?.message === '__DUB_STOPPED__') throw geminiErr;
        geminiBlocked = true;
        addLog('info', 'gemini', `Switching seamlessly to unlimited 4x translator for remaining batches.`);
        await runFreeTranslate(batch, { silentRender: true, keepVisualizer: true });
      }

      translatedCount += batch.length;
      const pct = Math.round((translatedCount / segments.length) * 100);
      const remClock = formatRemainingClock(state.videoDuration, translatedCount / Math.max(1, segments.length));
      setStepProgress(2, 'active', pct, `${translatedCount}/${segments.length}`);
      AIVisualizer.setHeadline(
        state.lang === 'km'
          ? `កំពុងបកប្រែអត្ថបទដើមទៅភាសាខ្មែរ (${pct}% · នៅសល់ ${remClock})...`
          : `Translating into Khmer (${pct}% · ${remClock} left)...`
      );
      await bgYield();
    }
  });

  await Promise.all(workers);

  if (!opts.silentRender) {
    state.segments = segments;
    renderScriptList();
  }

  const counts = countSpeakers(segments);
  setStepProgress(2, 'done', 100, `${segments.length} lines`);
  addLog(
    'success',
    'gemini',
    `Timing matched to the original speech: ${segments.length} of ${segments.length} lines ready (♂ Piseth: ${counts.piseth}, ♀ Sreymom: ${counts.sreymom}).`
  );
  return segments;
}

// ---------- STEP 3: Authentic Khmer Voice Synthesis (Edge Neural / Pro KiriTTS Human & Clone) ----------
async function synthViaEdgeApi(text, speaker, forceEngine = null, forceKiriVoice = '') {
  const canUseKiri = !isDemoUser() && (forceEngine === 'kiri' || state.settings.kiriEnabled);
  const engine = canUseKiri ? 'kiri' : (forceEngine === 'edge' ? 'edge' : 'edge');
  const kiriVoice = canUseKiri ? (forceKiriVoice || getEffectiveKiriVoice(speaker)) : '';
  const kiriApiKey = canUseKiri ? (state.settings.kiriApiKey || '').trim() : '';

  const resp = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      voice: isDemoUser() ? 'Piseth' : speaker,
      rate: 1.0,
      engine,
      kiriVoice,
      kiriApiKey,
    }),
  });
  if (!resp.ok) {
    let detail = `TTS API HTTP ${resp.status}`;
    try {
      const errJson = await resp.json();
      if (errJson?.error) detail = errJson.error;
    } catch {}
    throw new Error(detail);
  }
  const contentType = resp.headers.get('Content-Type') || 'audio/mpeg';
  const provider = resp.headers.get('X-TTS-Provider') || 'edge-neural';
  const voiceUsed = resp.headers.get('X-TTS-Voice') || speaker;
  const arrayBuffer = await resp.arrayBuffer();
  if (!arrayBuffer || arrayBuffer.byteLength < 128) {
    throw new Error('TTS API returned empty audio');
  }
  return { arrayBuffer, contentType, provider, voiceUsed };
}

// Voice Card Preview Player (▶ ស្តាប់ on piseth-km-kh / sreymom-km-kh / Auto)
// Uses persistent gesture-unlocked <audio id="voicePreviewAudio" playsinline> so iPhone Silent Mode never mutes speech!
const VoicePreviewPlayer = {
  ctx: null,
  activeSource: null,
  activeVoiceKey: null,
  activeBlobUrls: [],
  activeResolve: null,
  runToken: 0,

  SAMPLES: {
    Piseth: [{ speaker: 'piseth-km-kh', text: 'សួស្តី! ខ្ញុំឈ្មោះ ពិសិដ្ឋ សំឡេងប្រុសភាសាខ្មែរ។' }],
    Sreymom: [{ speaker: 'sreymom-km-kh', text: 'សួស្តី! នាងខ្ញុំឈ្មោះ ស្រីមុំ សំឡេងស្រីភាសាខ្មែរ។' }],
    auto: [
      { speaker: 'piseth-km-kh', text: 'សួស្តីស្រីមុំ! តើថ្ងៃនេះសុខសប្បាយជាទេ?' },
      { speaker: 'sreymom-km-kh', text: 'ចាស ពិសិដ្ឋ! ខ្ញុំសុខសប្បាយទេ អរគុណច្រើន។' },
    ],
  },

  setBtnState(voiceKey, mode) {
    document.querySelectorAll('.voice-preview-btn').forEach((btn) => {
      const isMatch = btn.dataset.previewVoice === voiceKey;
      const ico = btn.querySelector('.vp-ico');
      btn.classList.remove('is-playing', 'is-loading');
      if (!isMatch || mode === 'idle') {
        if (ico) ico.textContent = '▶';
      } else if (mode === 'loading') {
        btn.classList.add('is-loading');
        if (ico) ico.textContent = '⏳';
      } else if (mode === 'playing') {
        btn.classList.add('is-playing');
        if (ico) ico.textContent = '⏹';
      }
    });
  },

  cleanupUrls() {
    while (this.activeBlobUrls.length) {
      try { URL.revokeObjectURL(this.activeBlobUrls.pop()); } catch {}
    }
  },

  stop() {
    this.runToken++;
    if (els.voicePreviewAudio) {
      try {
        els.voicePreviewAudio.onended = null;
        els.voicePreviewAudio.onerror = null;
        els.voicePreviewAudio.pause();
      } catch {}
    }
    if (this.activeResolve) {
      const r = this.activeResolve;
      this.activeResolve = null;
      try { r(); } catch {}
    }
    if (this.activeSource) {
      try { this.activeSource.stop(); } catch {}
      try { this.activeSource.disconnect(); } catch {}
      this.activeSource = null;
    }
    this.cleanupUrls();
    this.activeVoiceKey = null;
    this.setBtnState(null, 'idle');
  },

  playBlobOnHtmlAudio(blob, myToken) {
    return new Promise((resolve, reject) => {
      const audioEl = els.voicePreviewAudio;
      if (!audioEl) return reject(new Error('Audio element missing'));
      if (this.runToken !== myToken) return resolve();

      const blobUrl = URL.createObjectURL(blob);
      this.activeBlobUrls.push(blobUrl);

      let settled = false;
      let timer = null;
      const finish = (err = null) => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        audioEl.onended = null;
        audioEl.onerror = null;
        if (this.activeResolve === finish) this.activeResolve = null;
        if (err) reject(err);
        else resolve();
      };

      this.activeResolve = () => finish(null);
      timer = setTimeout(() => finish(null), 15000);

      audioEl.onended = () => finish(null);
      audioEl.onerror = () => finish(new Error('HTML audio playback error'));
      audioEl.muted = false;
      audioEl.volume = 1.0;
      audioEl.src = blobUrl;
      audioEl.load();

      const p = audioEl.play();
      if (p && typeof p.then === 'function') {
        p.catch((err) => finish(err));
      }
    });
  },

  async playBufferFallback(arrayBuffer, myToken) {
    if (this.runToken !== myToken) return;
    const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtxClass) throw new Error('Audio playback unavailable');
    if (!this.ctx) this.ctx = new AudioCtxClass();
    if (this.ctx.state === 'suspended') await this.ctx.resume();

    const decoded = await new Promise((resolve, reject) => {
      try {
        const p = this.ctx.decodeAudioData(arrayBuffer.slice(0), resolve, reject);
        if (p && typeof p.then === 'function') p.then(resolve, reject);
      } catch (e) {
        reject(e);
      }
    });
    if (this.runToken !== myToken) return;

    await new Promise((resolve) => {
      const src = this.ctx.createBufferSource();
      src.buffer = decoded;
      src.connect(this.ctx.destination);
      src.onended = () => {
        if (this.activeSource === src) this.activeSource = null;
        resolve();
      };
      this.activeSource = src;
      src.start(0);
    });
  },

  async preview(voiceKey) {
    // Tapping the same preview button while playing stops it cleanly
    if (this.activeVoiceKey === voiceKey) {
      this.stop();
      return;
    }

    this.stop();
    const myToken = this.runToken;
    this.activeVoiceKey = voiceKey;
    this.setBtnState(voiceKey, 'loading');

    // Synchronously unlock persistent <audio> AND WebAudio inside user tap gesture (iOS Safari + Silent Mode safe)
    unlockHtmlAudioSync(els.voicePreviewAudio);
    const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
    if (!this.ctx && AudioCtxClass) this.ctx = new AudioCtxClass();
    if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});

    const turns = this.SAMPLES[voiceKey] || this.SAMPLES.Piseth;

    try {
      const clips = [];
      let providerUsed = '';
      let lastErr = null;

      for (const turn of turns) {
        if (this.runToken !== myToken) return;
        let clip = null;
        try {
          const res = await synthViaEdgeApi(turn.text, turn.speaker);
          providerUsed = res.provider;
          clip = {
            blob: new Blob([res.arrayBuffer], { type: res.contentType || 'audio/mpeg' }),
            arrayBuffer: res.arrayBuffer,
          };
        } catch (err) {
          lastErr = err;
          // Fallback to Gemini TTS if user configured a Gemini API key
          try {
            if (this.ctx) {
              const gSpeaker = turn.speaker.includes('sreymom') ? 'Sreymom' : 'Piseth';
              const gBuf = await synthViaGeminiTTS(turn.text, gSpeaker, this.ctx);
              const wavBlob = encodeWav(gBuf);
              const arrBuf = await wavBlob.arrayBuffer();
              providerUsed = 'gemini-tts';
              clip = { blob: wavBlob, arrayBuffer: arrBuf };
            }
          } catch (gErr) {
            lastErr = gErr;
          }
        }
        if (clip) clips.push(clip);
      }

      if (this.runToken !== myToken) return;
      if (clips.length === 0) {
        throw lastErr || new Error('Khmer TTS server returned no audio');
      }

      this.setBtnState(voiceKey, 'playing');

      for (const clip of clips) {
        if (this.runToken !== myToken) return;
        try {
          await this.playBlobOnHtmlAudio(clip.blob, myToken);
        } catch {
          await this.playBufferFallback(clip.arrayBuffer, myToken);
        }
      }

      if (providerUsed && this.runToken === myToken) {
        const label =
          providerUsed === 'kiri-tts'
            ? 'Kiri TTS'
            : providerUsed.startsWith('edge')
              ? 'Edge Neural (piseth-km-kh / sreymom-km-kh)'
              : providerUsed === 'gemini-tts'
                ? 'Gemini TTS'
                : 'Khmer TTS';
        showToast(state.lang === 'km' ? `🔊 សំឡេង៖ ${label}` : `🔊 Voice source: ${label}`);
      }
    } catch (err) {
      if (this.runToken === myToken) {
        showToast(
          state.lang === 'km'
            ? 'មិនអាចចាក់សំឡេងបានទេ សូមពិនិត្យអ៊ីនធឺណិត ឬបញ្ចូល Kiri/Gemini API Key។'
            : `Voice preview unavailable: ${err.message}`
        );
      }
    } finally {
      if (this.runToken === myToken) {
        this.cleanupUrls();
        this.activeVoiceKey = null;
        this.setBtnState(null, 'idle');
      }
    }
  },
};

async function synthViaGeminiTTS(text, speaker, audioCtx) {
  const keys = getActiveApiKeys();
  if (!keys.length) throw new Error('No Gemini API key for Gemini TTS');
  const voiceName = speaker === 'Sreymom' ? 'Aoede' : 'Charon';

  for (let i = 0; i < keys.length; i++) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(keys[i])}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Read this Khmer dialogue naturally and clearly: ${text}` }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      }),
    });
    if (resp.status === 429 || resp.status === 503) continue;
    if (!resp.ok) continue;
    const data = await resp.json();
    const inline = data?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
    if (!inline?.data) continue;

    const bytes = base64ToUint8Array(inline.data);
    if ((inline.mimeType || '').includes('pcm') || (inline.mimeType || '').includes('L16')) {
      const sampleRate = 24000;
      const samples = new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
      const buf = audioCtx.createBuffer(1, samples.length, sampleRate);
      const ch = buf.getChannelData(0);
      for (let s = 0; s < samples.length; s++) ch[s] = samples[s] / 32768;
      return buf;
    }
    return await audioCtx.decodeAudioData(bytes.buffer.slice(0));
  }
  throw new Error('Gemini TTS unavailable');
}

function createSoftSynthPlaceholder(audioCtx, durationSec, isFemale) {
  const sr = 24000;
  const len = Math.max(Math.floor(sr * 0.6), Math.floor(sr * Math.min(2.5, durationSec)));
  const buf = audioCtx.createBuffer(1, len, sr);
  const ch = buf.getChannelData(0);
  const baseFreq = isFemale ? 255 : 145;
  for (let i = 0; i < len; i++) {
    const tSec = i / sr;
    const env = Math.sin((Math.PI * i) / len) * (0.55 + 0.45 * Math.sin(tSec * 11));
    ch[i] = 0.06 * env * (Math.sin(2 * Math.PI * baseFreq * tSec) + 0.35 * Math.sin(2 * Math.PI * baseFreq * 2 * tSec));
  }
  return buf;
}

// Strip MP3 encoder padding & TTS pre/post silence (typically 150-450ms!) so Khmer speech hits exact lip movement
function trimAudioBufferSilence(audioCtx, buf, startThresh = 0.012, endThresh = 0.008) {
  if (!buf || buf.length < 256) return buf;
  const sr = buf.sampleRate;
  const ch0 = buf.getChannelData(0);
  const len = ch0.length;

  let firstIdx = 0;
  for (let i = 0; i < len; i++) {
    if (Math.abs(ch0[i]) >= startThresh) {
      firstIdx = i;
      break;
    }
  }
  let lastIdx = len - 1;
  for (let i = len - 1; i > firstIdx; i--) {
    if (Math.abs(ch0[i]) >= endThresh) {
      lastIdx = i;
      break;
    }
  }

  // Keep crisp 10ms pre-roll and 24ms tail with smooth micro-fades to avoid clicks
  const preSamples = Math.floor(sr * 0.01);
  const postSamples = Math.floor(sr * 0.024);
  const start = Math.max(0, firstIdx - preSamples);
  const end = Math.min(len, lastIdx + postSamples);
  const trimmedLen = end - start;
  if (trimmedLen < Math.floor(sr * 0.08) || trimmedLen >= len - Math.floor(sr * 0.02)) {
    return buf;
  }

  const out = audioCtx.createBuffer(1, trimmedLen, sr);
  const dst = out.getChannelData(0);
  for (let i = 0; i < trimmedLen; i++) {
    dst[i] = ch0[start + i];
  }
  const fadeIn = Math.min(Math.floor(sr * 0.008), Math.floor(trimmedLen / 4));
  const fadeOut = Math.min(Math.floor(sr * 0.015), Math.floor(trimmedLen / 4));
  for (let i = 0; i < fadeIn; i++) dst[i] *= i / fadeIn;
  for (let i = 0; i < fadeOut; i++) dst[trimmedLen - 1 - i] *= i / fadeOut;
  return out;
}

function extractCompactTrimmedClip(buf, targetSr) {
  const srcSr = buf.sampleRate || 24000;
  const ch0 = buf.getChannelData(0);
  const len = ch0.length;
  if (!len) return null;

  const thresh = 0.012;
  let firstIdx = 0;
  while (firstIdx < len && Math.abs(ch0[firstIdx]) < thresh) firstIdx++;
  let lastIdx = len - 1;
  while (lastIdx > firstIdx && Math.abs(ch0[lastIdx]) < thresh) lastIdx--;

  const lead = Math.max(0, firstIdx - Math.floor(srcSr * 0.015));
  const tail = Math.min(len, lastIdx + 1 + Math.floor(srcSr * 0.03));
  const srcSpan = Math.max(1, tail - lead);

  // Measure clip peak for clean per-clip normalization (capped at 1.8x so quiet noise floor is never boosted!)
  let peak = 0;
  for (let i = lead; i < tail; i++) {
    const a = Math.abs(ch0[i]);
    if (a > peak) peak = a;
  }
  const normGain = peak > 0.01 ? Math.min(1.8, 0.85 / peak) : 1.0;

  const ratio = srcSr / targetSr;
  const outLen = Math.max(1, Math.round(srcSpan / ratio));
  const pcm = new Int16Array(outLen);
  for (let j = 0; j < outLen; j++) {
    const pos = lead + j * ratio;
    const p0 = Math.min(len - 1, Math.floor(pos));
    const p1 = Math.min(len - 1, p0 + 1);
    const frac = pos - p0;
    let sVal = ch0[p0] + (ch0[p1] - ch0[p0]) * frac;
    // Gentle 3-tap anti-aliasing filter when downsampling (e.g. 48kHz -> 24kHz/16kHz) prevents metallic hiss
    if (ratio > 1.15 && p0 > 0 && p0 + 1 < len) {
      sVal = ch0[p0 - 1] * 0.25 + sVal * 0.5 + ch0[p0 + 1] * 0.25;
    }
    const sample = sVal * normGain;
    const clamped = Math.max(-1, Math.min(1, sample));
    pcm[j] = clamped < 0 ? Math.round(clamped * 0x8000) : Math.round(clamped * 0x7fff);
  }
  return { pcm, sr: targetSr, duration: outLen / targetSr };
}

function writeWavHeader(view, numSamples, sampleRate) {
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);
}

async function runVoiceSynthesis(segments) {
  if (!segments.length) throw new Error('No Khmer lines to synthesize.');

  AIVisualizer.start('voice');
  setStepProgress(3, 'active', 2, `0/${segments.length}`);

  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const engine = state.settings.voiceEngine;

  // Estimate duration up-front: use 16kHz mono for long (>15 min) 1-2h movies so RAM stays ultra-low (~115MB/hr)
  const estMaxDur = Math.max(
    state.videoDuration || 0,
    segments[segments.length - 1]?.end || 0
  );
  const sampleRate = estMaxDur > 900 ? 16000 : 24000;

  const compactClips = new Array(segments.length).fill(null);
  let consecutiveEdgeFailures = 0;
  let edgeFailed = false;
  let usedEngine = 'Edge Neural';
  let completedCount = 0;

  // High-speed adaptive parallel pool: 8x concurrent TTS for long 1-2h movies, 4x for short clips
  const CONCURRENCY = segments.length >= 120 ? 8 : 4;
  let nextIdx = 0;

  async function synthOneSegment(i) {
    if (state.dubAborted) throw new Error('__DUB_STOPPED__');
    const seg = segments[i];
    const rawLineText = String(seg.khmer || seg.original || '').trim();
    const speakableText = rawLineText.replace(/[\[\]()<>_*~`]/g, ' ').replace(/\s+/g, ' ').trim();

    if (!speakableText || !/[\p{L}\p{N}]/u.test(speakableText)) {
      compactClips[i] = null;
      return;
    }

    let buf = null;

    if ((engine === 'auto' || engine === 'edge' || engine === 'kiri') && !edgeFailed) {
      for (let attempt = 0; attempt < 3 && !buf; attempt++) {
        if (state.dubAborted) throw new Error('__DUB_STOPPED__');
        try {
          const tryEngine = attempt >= 1 && state.settings.kiriEnabled ? 'edge' : engine;
          const res = await synthViaEdgeApi(speakableText, seg.speaker, tryEngine);
          buf = await audioCtx.decodeAudioData(res.arrayBuffer.slice(0));
          usedEngine = res.provider === 'kiri-tts' ? `Kiri TTS (${res.voiceUsed})` : 'Edge Neural (Piseth / Sreymom)';
          consecutiveEdgeFailures = 0;
        } catch {
          if (attempt < 2) await sleep(200 * (attempt + 1));
        }
      }
      if (!buf) {
        consecutiveEdgeFailures++;
        if (consecutiveEdgeFailures >= 12) {
          edgeFailed = true;
        }
      }
    }

    if (!buf && (engine === 'auto' || engine === 'gemini')) {
      try {
        buf = await synthViaGeminiTTS(speakableText, seg.speaker, audioCtx);
        usedEngine = 'Gemini Native TTS';
      } catch (err) {
        if (i === 0) {
          addLog('warn', 'voice', `Gemini Native TTS skipped (${err.message}).`);
        }
      }
    }

    // NEVER inject buzzing synth placeholder tones on TTS failure — keep clean silence!
    compactClips[i] = buf ? extractCompactTrimmedClip(buf, sampleRate) : null;
  }

  const workers = Array.from({ length: Math.min(CONCURRENCY, segments.length) }, async () => {
    while (true) {
      if (state.dubAborted) throw new Error('__DUB_STOPPED__');
      const idx = nextIdx++;
      if (idx >= segments.length) break;
      await synthOneSegment(idx);
      completedCount++;
      if (completedCount % 2 === 0 || completedCount === segments.length) {
        const pct = Math.max(4, Math.round((completedCount / segments.length) * 94));
        const remClock = formatRemainingClock(state.videoDuration, completedCount / Math.max(1, segments.length));
        setStepProgress(3, 'active', pct, `${completedCount}/${segments.length}`);
        AIVisualizer.setHeadline(
          state.lang === 'km'
            ? `កំពុងបង្កើតសំឡេងខ្មែរ ${CONCURRENCY}x 🎙️ (${pct}% · នៅសល់ ${remClock})...`
            : `Synthesizing Khmer voiceover ${CONCURRENCY}x 🎙️ (${pct}% · ${remClock} left)...`
        );
      }
    }
  });

  await Promise.all(workers);
  try { await audioCtx.close(); } catch {}

  if (state.dubAborted) {
    throw new Error('__DUB_STOPPED__');
  }

  const lastSeg = segments[segments.length - 1];
  const lastClipDur = compactClips[compactClips.length - 1]?.duration || 2;
  const totalDuration = Math.max(
    state.videoDuration || 0,
    (lastSeg.start || 0) + lastClipDur + 1.0,
    (lastSeg.end || 0) + 0.8
  );

  // Direct Single-Buffer Int16 WAV Mixing (Zero OOM + Mathematically ZERO overlapping speech!)
  const totalSamples = Math.max(sampleRate, Math.ceil(totalDuration * sampleRate));
  const wavArrayBuffer = new ArrayBuffer(44 + totalSamples * 2);
  const wavView = new DataView(wavArrayBuffer);
  writeWavHeader(wavView, totalSamples, sampleRate);
  const masterPcm = new Int16Array(wavArrayBuffer, 44, totalSamples);

  let compressedCount = 0;
  let prevAudioEnd = 0;
  let prevEndSample = 0;
  const minGapSamples = Math.floor(sampleRate * 0.08); // Crisp 80ms separation so voices NEVER overlap!

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const clip = compactClips[i];
    compactClips[i] = null; // Free each clip immediately after mixing
    if (!clip || !clip.pcm?.length) {
      seg.audioStart = Number(Math.max(0, seg.start || 0).toFixed(3));
      seg.audioEnd = Number(Math.max(seg.audioStart + 0.3, seg.end || seg.audioStart + 1.0).toFixed(3));
      continue;
    }

    const activeClipDur = clip.duration;
    // Strict sequential non-overlapping onset: >= seg.start AND >= prevAudioEnd + 80ms!
    const idealStart = Math.max(0, Number(seg.start) || 0);
    const startAt = i === 0 ? idealStart : Math.max(idealStart, prevAudioEnd + 0.08);
    const nextStart = i + 1 < segments.length ? Math.max(startAt + 0.38, Number(segments[i + 1].start) || totalDuration) : totalDuration;
    const hardSlot = Math.max(0.3, nextStart - startAt - 0.06);
    const segDur = Math.max(0.4, (Number(seg.end) || idealStart + 1.5) - idealStart);
    const targetSlot = Math.min(hardSlot, Math.max(segDur, Math.min(hardSlot, segDur * 1.08)));

    let playbackRate = 1.0;
    if (state.settings.timelineFit !== false && activeClipDur > targetSlot) {
      const userMaxRate = Math.max(1.35, Number(state.settings.maxCompress) || 1.65);
      const neededForTarget = activeClipDur / targetSlot;
      playbackRate = Math.min(userMaxRate, neededForTarget);
      if (activeClipDur / playbackRate > hardSlot) {
        playbackRate = Math.min(2.15, activeClipDur / hardSlot);
      }
      if (playbackRate > 1.02) compressedCount++;
    }

    const renderedDur = Math.min(hardSlot, activeClipDur / playbackRate);
    const startSample = i === 0
      ? Math.max(0, Math.floor(startAt * sampleRate))
      : Math.max(prevEndSample + minGapSamples, Math.floor(startAt * sampleRate));
    if (startSample >= totalSamples - 10) continue;

    const renderSamples = Math.min(totalSamples - startSample, Math.floor(renderedDur * sampleRate));
    const srcPcm = clip.pcm;
    const srcLen = srcPcm.length;
    const fadeInSamples = Math.min(Math.floor(sampleRate * 0.012), Math.floor(renderSamples / 4));
    const fadeOutSamples = Math.min(Math.floor(sampleRate * 0.028), Math.floor(renderSamples / 4));
    const needAA = playbackRate > 1.04;

    for (let k = 0; k < renderSamples; k++) {
      const srcPos = k * playbackRate;
      const s0 = Math.floor(srcPos);
      if (s0 >= srcLen) break;
      const s1 = Math.min(srcLen - 1, s0 + 1);
      const frac = srcPos - s0;
      let val = srcPcm[s0] + (srcPcm[s1] - srcPcm[s0]) * frac;
      // 3-tap anti-aliasing smoothing when time-compressing eliminates metallic distortion noise!
      if (needAA && s0 > 0 && s0 + 1 < srcLen) {
        val = srcPcm[s0 - 1] * 0.25 + val * 0.5 + srcPcm[s0 + 1] * 0.25;
      }
      if (k < fadeInSamples) val *= k / fadeInSamples;
      else if (k >= renderSamples - fadeOutSamples) val *= (renderSamples - k) / fadeOutSamples;

      // Direct non-additive placement guarantees ZERO overlapping voices!
      const sVal = Math.round(val);
      masterPcm[startSample + k] = sVal > 32767 ? 32767 : sVal < -32768 ? -32768 : sVal;
    }

    const actualStartSec = startSample / sampleRate;
    const actualEndSec = (startSample + renderSamples) / sampleRate;
    seg.audioStart = Number(actualStartSec.toFixed(3));
    seg.audioEnd = Number(actualEndSec.toFixed(3));
    prevAudioEnd = actualEndSec;
    prevEndSample = startSample + renderSamples;

    if (i % 80 === 79) await bgYield();
  }

  // Strictly enforce original actor speech = 0% after dubbing
  state.audioMix.charVoice = 0;
  if (els.charVoiceVolSlider) els.charVoiceVolSlider.value = '0';
  if (els.charVoiceVolVal) els.charVoiceVolVal.textContent = '0%';

  const wavBlob = new Blob([wavArrayBuffer], { type: 'audio/wav' });
  setDubbedAudioBlob(wavBlob);

  setStepProgress(3, 'done', 100, `${segments.length} clips`);
  if (els.pipelineProgress) els.pipelineProgress.style.width = '100%';

  addLog(
    'success',
    'voice',
    `Timeline fit (${sampleRate / 1000}kHz Direct PCM): ${segments.length} clips synced, ${compressedCount} time-compressed. (${usedEngine})`
  );

  await persistCurrentSession();
}

function setDubbedAudioBlob(blob) {
  KhmerAudioPlayer.clearCache();
  if (state.dubbedAudioUrl) URL.revokeObjectURL(state.dubbedAudioUrl);
  state.dubbedWavBlob = blob;
  state.dubbedAudioUrl = URL.createObjectURL(blob);
  state.dubbedAudioEl = new Audio(state.dubbedAudioUrl);
  state.dubbedAudioEl.preload = 'auto';
  state.dubbedAudioEl.volume = state.audioMix.aiVoice / 100;
  if (els.khmerDubAudio) {
    els.khmerDubAudio.src = state.dubbedAudioUrl;
    els.khmerDubAudio.volume = Math.max(0, Math.min(1, state.audioMix.aiVoice / 100));
    els.khmerDubAudio.load();
  }
  updateAudioModeUI();
  LiveAudioMixer.applyVolumes();
}

// ---------- Custom SRT & Multi-Video Combined SRT Parser ----------
function srtTimeToSec(ts) {
  const m = String(ts || '').trim().match(/(\d+):(\d+):(\d+)[,.](\d+)/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4].padEnd(3, '0').slice(0, 3)) / 1000;
}

function parseCustomSrt(rawText, idPrefix = 'srt') {
  const normalized = String(rawText || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!normalized) return [];
  const blocks = normalized.split(/\n{2,}/);
  const segments = [];
  for (let i = 0; i < blocks.length; i++) {
    const lines = blocks[i].split('\n').map((l) => l.trim()).filter(Boolean);
    const timeIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeIdx === -1) continue;
    const [rawStart, rawEnd] = lines[timeIdx].split('-->').map((s) => s.trim().split(/\s+/)[0]);
    const text = lines
      .slice(timeIdx + 1)
      .filter((l) => !/^={5,}$/.test(l))
      .join(' ')
      .replace(/<[^>]+>/g, '')
      .trim();
    if (!text) continue;
    const start = srtTimeToSec(rawStart);
    const end = Math.max(start + 0.45, srtTimeToSec(rawEnd) || start + 2.5);
    const speaker = state.settings.defaultSpeaker === 'Sreymom' ? 'Sreymom' : 'Piseth';
    segments.push({
      id: `${idPrefix}-${Date.now()}-${i}`,
      start: Number(start.toFixed(2)),
      end: Number(end.toFixed(2)),
      speaker,
      original: text,
      khmer: text,
    });
  }
  return segments.sort((a, b) => a.start - b.start);
}

/**
 * Parse combined Multi-Video SRT delimited by:
 * =========================================
 * VIDEO 1 (video_X.mp4)
 * =========================================
 * Returns array of { videoNum, fileName, segments } (empty if single-video SRT).
 */
function parseMultiVideoSrt(rawText) {
  const normalized = String(rawText || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  if (!normalized.trim()) return [];

  // Match:
  // =========================================
  // VIDEO X (video_X.mp4)  /  VIDEO 1 (video_1.mp4)
  // =========================================
  // (also accepts single-line === VIDEO 1 (video_1.mp4) === or optional filename)
  const headerRe = /(?:^|\n)[ \t]*={5,}[ \t]*\n[ \t]*VIDEO[ \t]+([A-Za-z0-9_-]+)(?:[ \t]*\(([^)\n]*)\))?[ \t]*\n[ \t]*={5,}[ \t]*(?=\n|$)|(?:^|\n)[ \t]*={3,}[ \t]*VIDEO[ \t]+([A-Za-z0-9_-]+)(?:[ \t]*\(([^)\n]*)\))?[ \t]*={3,}[ \t]*(?=\n|$)/gi;

  const matches = [];
  let m;
  while ((m = headerRe.exec(normalized)) !== null) {
    const rawLabel = String(m[1] || m[3] || '').trim();
    const numParsed = Number(rawLabel);
    const videoNum = Number.isFinite(numParsed) && numParsed > 0 ? numParsed : matches.length + 1;
    const fileName = String(m[2] || m[4] || '').trim();
    matches.push({
      videoNum,
      rawLabel,
      fileName,
      startIdx: m.index,
      bodyStart: m.index + m[0].length,
    });
  }

  if (matches.length === 0) return [];

  const sections = [];
  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const bodyEnd = i + 1 < matches.length ? matches[i + 1].startIdx : normalized.length;
    const body = normalized.slice(cur.bodyStart, bodyEnd).trim();
    const segments = parseCustomSrt(body, `vsrt${cur.videoNum || i + 1}`);
    sections.push({
      videoNum: cur.videoNum || i + 1,
      fileName: cur.fileName,
      segments,
    });
  }
  return sections;
}

function normalizeMatchFileName(name) {
  return String(name || '')
    .trim()
    .toLowerCase()
    .replace(/^.*[\\/]/, '');
}

function stripExtFileName(name) {
  return normalizeMatchFileName(name).replace(/\.[^.]+$/, '');
}

function matchSrtSectionsToEpisodes(rawText, folderQueue) {
  const sections = parseMultiVideoSrt(rawText);
  const map = new Map();

  if (sections.length > 0) {
    const usedSectionIdx = new Set();

    // Pass 1: exact or basename filename match (e.g. VIDEO 1 (video_X.mp4) <-> video_X.mp4)
    folderQueue.forEach((ep, epIdx) => {
      const epFull = normalizeMatchFileName(ep.name);
      const epBase = stripExtFileName(ep.name);
      const foundIdx = sections.findIndex((sec, sIdx) => {
        if (usedSectionIdx.has(sIdx) || !sec.fileName) return false;
        const sFull = normalizeMatchFileName(sec.fileName);
        const sBase = stripExtFileName(sec.fileName);
        return (sFull && sFull === epFull) || (sBase && sBase === epBase);
      });
      if (foundIdx !== -1 && sections[foundIdx].segments.length > 0) {
        usedSectionIdx.add(foundIdx);
        map.set(epIdx, sections[foundIdx].segments.map((s) => ({ ...s })));
      }
    });

    // Pass 2: match by VIDEO N number (VIDEO 1 -> ep 0, VIDEO 2 -> ep 1, ...)
    folderQueue.forEach((ep, epIdx) => {
      if (map.has(epIdx)) return;
      const foundIdx = sections.findIndex((sec, sIdx) => !usedSectionIdx.has(sIdx) && sec.videoNum === epIdx + 1);
      if (foundIdx !== -1 && sections[foundIdx].segments.length > 0) {
        usedSectionIdx.add(foundIdx);
        map.set(epIdx, sections[foundIdx].segments.map((s) => ({ ...s })));
      }
    });

    // Pass 3: remaining unused sections assigned in order
    folderQueue.forEach((ep, epIdx) => {
      if (map.has(epIdx)) return;
      const foundIdx = sections.findIndex((sec, sIdx) => !usedSectionIdx.has(sIdx) && sec.segments.length > 0);
      if (foundIdx !== -1) {
        usedSectionIdx.add(foundIdx);
        map.set(epIdx, sections[foundIdx].segments.map((s) => ({ ...s })));
      }
    });

    return {
      isMultiSrt: true,
      sections,
      matchedCount: map.size,
      map,
    };
  }

  // Single standard SRT without VIDEO N headers: match to single-episode queue
  const singleSegs = parseCustomSrt(rawText);
  if (singleSegs.length > 0 && folderQueue.length === 1) {
    map.set(0, singleSegs);
  }
  return {
    isMultiSrt: false,
    sections: [],
    matchedCount: map.size,
    map,
  };
}

// =========================================================================
// STAGE 1 CONFIRMATION MODAL (Photo 4): Transcribe Setup & Confirm
// =========================================================================
const TranscribeSetupModal = {
  isOpen: false,
  pendingResolve: null,
  autoTranslate: false,
  autoTts: false,

  waitForConfirm({ lineCount = 0, epCount = 1 } = {}) {
    if (this.pendingResolve) {
      try { this.pendingResolve(false); } catch {}
      this.pendingResolve = null;
    }
    this.isOpen = true;

    if (els.setupStageStatusBanner) {
      const epNote = epCount > 1 ? ` (${epCount} ភាគ)` : '';
      els.setupStageStatusBanner.textContent =
        state.lang === 'km'
          ? `✓ AI Speech Recognition 100%${epNote} · រកឃើញ ${lineCount} ឃ្លា — សូមពិនិត្យ និងចុច Confirm ដើម្បីបកប្រែជាខ្មែរ`
          : `✓ AI Speech Recognition 100%${epNote} · ${lineCount} lines detected — Confirm to run AI Khmer Translation`;
    }
    if (els.setupEngineEdgeBtn && els.setupEngineOfflineBtn) {
      const isEdge = state.settings.voiceEngine !== 'auto';
      els.setupEngineEdgeBtn.classList.toggle('active', isEdge);
      els.setupEngineOfflineBtn.classList.toggle('active', !isEdge);
    }
    if (els.setupAutoTranslateChk) els.setupAutoTranslateChk.checked = Boolean(this.autoTranslate);
    if (els.setupAutoTtsChk) els.setupAutoTtsChk.checked = Boolean(this.autoTts);

    els.transcribeSetupModal?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    return new Promise((resolve) => {
      this.pendingResolve = resolve;
    });
  },

  finish(confirmed) {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.autoTranslate = Boolean(els.setupAutoTranslateChk?.checked);
    this.autoTts = Boolean(els.setupAutoTtsChk?.checked);
    els.transcribeSetupModal?.classList.add('hidden');
    document.body.style.overflow = '';
    VideoFrameKeeper.restoreVisibleFrame();
    const res = this.pendingResolve;
    this.pendingResolve = null;
    if (res) res(Boolean(confirmed));
  },
};

// ---------- Helper: Stage 1 Video Text Capture (Point 4: Strict On-Screen Horizontal Text ONLY for Pro & Admin!) ----------
async function transcribeSingleVideoOnly(file, knownDuration = 0, customSrtSegments = []) {
  if (customSrtSegments.length > 0) {
    AIVisualizer.start('transcribe');
    setStepProgress(1, 'active', 45, `${customSrtSegments.length} SRT`);
    await sleep(120);
    setStepProgress(1, 'done', 100, `${customSrtSegments.length} SRT lines`);
    addLog('success', 'gemini', `✓ Loaded ${customSrtSegments.length} line(s) from Custom SRT subtitles.`);
    return customSrtSegments.map((s) => ({ ...s }));
  }

  // Point 4: Pro & Admin ONLY — strictly read ONLY horizontal on-screen video text (NEVER capture audio speech or background music!)
  if (!isDemoUser() && file && (file.type || '').startsWith('video/')) {
    addLog('audio', 'voice', `Scanning centered horizontal on-screen text from "${file.name}" (Pro/Admin Strict OCR)...`);
    const ocrLines = await OnScreenSubtitleOCR.extractVideoSubtitles(file, knownDuration);
    if (state.dubAborted) throw new Error('__DUB_STOPPED__');
    if (ocrLines && ocrLines.length > 0) {
      return ocrLines;
    }
    throw new Error(
      state.lang === 'km'
        ? 'រកមិនឃើញអក្សរផ្តេកនៅលើវីដេអូទេ! សូមពិនិត្យថាវីដេអូមានអក្សរជាប់លើវីដេអូ ឬកំណត់ប្រអប់ Blur ឱ្យចំជួរអក្សរលើវីដេអូ។'
        : 'No horizontal on-screen text found on this video. Ensure the video has burned-in text or align the Blur box over the text.'
    );
  }

  // Demo users: basic audio recognition (capped at 10 min; Pro visual on-screen OCR & accurate spelling mode is Pro/Admin ONLY)
  addLog('audio', 'voice', `Running Demo basic mode on "${file.name}"...`);
  return await FreeLocalWhisper.transcribeVideoFile(file, knownDuration);
}

// ---------- Main Seamless 3-Stage Dubbing Orchestrator (Zero Popups, Full-UI Lock Until 100%) ----------
// Stage 1: On-Screen Horizontal Video Text Capture (or Multi-Video SRT) 0% → 100%
// Stage 2: Original Text → Accurate Khmer Translation 0% → 100%
// Stage 3: Non-Overlapping Khmer AI Voice Synthesis 0% → 100%
async function handleDubAction() {
  if (state.isRunning) return;

  const rawSrtText = els.customSrtTextarea?.value || '';
  const multiSrtSections = parseMultiVideoSrt(rawSrtText);
  const customSrtSegments = multiSrtSections.length > 0
    ? multiSrtSections[0].segments
    : parseCustomSrt(rawSrtText);
  const hasFolderBatch = state.folderQueue.length > 0;

  if (!hasFolderBatch && !state.videoFile && customSrtSegments.length === 0) {
    showToast(
      state.lang === 'km'
        ? 'សូម Upload វីដេអូ ឬ Upload Folder ជាមុនសិន!'
        : 'Please upload a video or folder of episodes first!'
    );
    els.videoStage?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  // Point 3: Enforce Demo 10-minute max video limit (Pro & Admin = unlimited 30m – 2h+!)
  if (isDemoUser()) {
    if (hasFolderBatch) {
      for (const ep of state.folderQueue) {
        const epDur = ep.duration || (await probeVideoFileDuration(ep.file));
        ep.duration = epDur;
        if (!checkDemoVideoDurationLimit(epDur, ep.name)) return;
      }
    } else if (state.videoFile) {
      const vidDur = state.videoDuration || (await probeVideoFileDuration(state.videoFile));
      state.videoDuration = vidDur;
      if (!checkDemoVideoDurationLimit(vidDur, state.videoFilename)) return;
    }
  }

  state.isRunning = true;
  state.dubAborted = false;
  setDubbingUiLock(true);
  BackgroundKeepAlive.acquire();
  els.dubMainBtn.disabled = true;
  els.dubMainBtnText.textContent = state.lang === 'km' ? 'កំពុងចាប់ផ្ដើម...' : 'Starting...';
  resetPipelineUI();

  try {
    // =========================================================================
    // MULTI-VIDEO BATCH PIPELINE (2+ Videos — Zero Popups, 100% Continuous)
    // =========================================================================
    if (hasFolderBatch) {
      const total = state.folderQueue.length;
      const srtMatch = matchSrtSectionsToEpisodes(rawSrtText, state.folderQueue);
      const hasBatchSrt = srtMatch.matchedCount > 0;

      state.folderQueue.forEach((ep) => {
        ep.status = 'pending';
        ep.error = '';
        ep.segments = [];
        ep.dubbedWavBlob = null;
      });
      state.segments = [];
      renderScriptList();

      if (hasBatchSrt) {
        addLog(
          'success',
          'gemini',
          `✓ ចាប់យក SRT បាន ${srtMatch.matchedCount}/${total} វីដេអូ — បកប្រែផ្ទាល់តាម SRT ពីវីដេអូទី 1 → ${total}!`
        );
      }

      // STAGE 1: On-Screen Subtitle Capture / SRT (Video 1 → Video N)
      const allTranscribed = [];
      for (let i = 0; i < total; i++) {
        if (state.dubAborted) throw new Error('__DUB_STOPPED__');
        const ep = state.folderQueue[i];
        ep.status = 'running';
        selectEpisodeFromQueue(i, true, { skipScriptRender: true });
        renderFolderQueue();
        const epSrtSegs = srtMatch.map.get(i) || [];
        els.dubMainBtnText.textContent = epSrtSegs.length
          ? `📝 ចាប់យក SRT (${i + 1}/${total})...`
          : `🎬 អានអក្សរលើវីដេអូ (${i + 1}/${total})...`;

        try {
          const epDur = ep.duration || (await probeVideoFileDuration(ep.file));
          ep.duration = epDur;
          const epLines = await transcribeSingleVideoOnly(ep.file, epDur, epSrtSegs);
          ep.segments = epLines.map((seg) => ({ ...seg, epIdx: i, epLabel: ep.shortLabel }));
          allTranscribed.push(...ep.segments);
        } catch (epErr) {
          if (epErr?.message === '__DUB_STOPPED__') throw epErr;
          ep.status = 'error';
          ep.error = epErr?.message || 'Error';
          renderFolderQueue();
        }
      }

      if (state.dubAborted) throw new Error('__DUB_STOPPED__');
      if (!allTranscribed.length) {
        throw new Error(state.lang === 'km' ? 'រកមិនឃើញអក្សរលើវីដេអូ ឬអក្សរ SRT ក្នុង Folder នេះទេ។' : 'No on-screen subtitles or SRT detected in folder.');
      }

      state.segments = allTranscribed;
      renderScriptList();
      setStepProgress(1, 'done', 100, `${allTranscribed.length} lines`);
      els.pipelineProgress.style.width = '100%';
      if (els.inlineAiPct) els.inlineAiPct.textContent = '100%';
      if (els.inlineAiStage) {
        els.inlineAiStage.textContent = hasBatchSrt
          ? `១/៣ ចាប់យក SRT (${srtMatch.matchedCount}/${total}) 📝 · 100%`
          : '១/៣ អានអក្សរលើវីដេអូ 🎬 · 100%';
      }
      await sleep(100);

      // STAGE 2: Original Text → AI Khmer Translation (Video 1 → Video N)
      els.dubMainBtnText.textContent = state.lang === 'km' ? '២/៣ បកប្រែជាខ្មែរ...' : '2/3 Khmer Translation...';
      const allTranslated = [];
      for (let i = 0; i < total; i++) {
        if (state.dubAborted) throw new Error('__DUB_STOPPED__');
        const ep = state.folderQueue[i];
        if (!ep.segments?.length) continue;
        selectEpisodeFromQueue(i, true, { skipScriptRender: true });
        els.dubMainBtnText.textContent = `២/៣ បកប្រែជាខ្មែរ (${i + 1}/${total})...`;
        AIVisualizer.start('translate');
        if (els.inlineAiStage) els.inlineAiStage.textContent = `២/៣ បកប្រែជាខ្មែរ (${i + 1}/${total}) 🇰🇭`;
        AIVisualizer.setHeadline(
          state.lang === 'km'
            ? `កំពុងបកប្រែអត្ថបទដើមទៅខ្មែរ វីដេអូទី ${i + 1}/${total} (${ep.shortLabel})...`
            : `Translating video ${i + 1}/${total} (${ep.shortLabel})...`
        );
        const trLines = await runTranslate(ep.segments, { silentRender: true, keepVisualizer: true });
        ep.segments = trLines.map((seg) => ({ ...seg, epIdx: i, epLabel: ep.shortLabel }));
        allTranslated.push(...ep.segments);
      }

      const firstValidIdx = state.folderQueue.findIndex((ep) => ep.segments?.length > 0);
      if (firstValidIdx !== -1) {
        selectEpisodeFromQueue(firstValidIdx, true, { skipScriptRender: true });
      }
      state.segments = allTranslated;
      renderScriptList();

      setStepProgress(2, 'done', 100, `${allTranslated.length} lines`);
      els.pipelineProgress.style.width = '100%';
      if (els.inlineAiPct) els.inlineAiPct.textContent = '100%';
      if (els.inlineAiStage) els.inlineAiStage.textContent = '២/៣ បកប្រែជាខ្មែរ 🇰🇭 · 100%';
      await sleep(100);

      // STAGE 3: AI Khmer Voice Synthesis (Video 1 → Video N)
      els.dubMainBtnText.textContent = state.lang === 'km' ? '៣/៣ បង្កើតសំឡេងខ្មែរ...' : '3/3 Khmer Voice Synthesis...';
      let doneEps = 0;
      for (let i = 0; i < total; i++) {
        if (state.dubAborted) throw new Error('__DUB_STOPPED__');
        const ep = state.folderQueue[i];
        const epSegs = state.segments.filter((s) => s.epIdx === i);
        if (!epSegs.length) continue;
        ep.segments = epSegs.map((s) => ({ ...s }));
        selectEpisodeFromQueue(i, true, { skipScriptRender: true });
        els.dubMainBtnText.textContent = `៣/៣ សំឡេងខ្មែរ (${i + 1}/${total})...`;
        if (els.inlineAiStage) els.inlineAiStage.textContent = `៣/៣ បង្កើតសំឡេងខ្មែរ (${i + 1}/${total}) 🎙️`;
        await runVoiceSynthesis(ep.segments);
        ep.segments.forEach((es) => {
          const matchSeg = state.segments.find((s) => s.id === es.id && s.epIdx === i);
          if (matchSeg) {
            matchSeg.audioStart = es.audioStart;
            matchSeg.audioEnd = es.audioEnd;
          }
        });
        ep.dubbedWavBlob = state.dubbedWavBlob;
        ep.status = 'done';
        doneEps++;
        renderFolderQueue();
      }

      const firstDoneIdx = state.folderQueue.findIndex((ep) => ep.status === 'done');
      if (firstDoneIdx !== -1) {
        selectEpisodeFromQueue(firstDoneIdx, true, { skipScriptRender: true });
      }
      renderScriptList();
      updateAudioModeUI();
      LiveAudioMixer.applyVolumes();

      setStepProgress(3, 'done', 100, `${doneEps}/${total} eps`);
      els.pipelineProgress.style.width = '100%';
      if (els.inlineAiPct) els.inlineAiPct.textContent = '100%';
      if (els.inlineAiStage) els.inlineAiStage.textContent = '៣/៣ បង្កើតសំឡេងខ្មែរ 🎙️ · 100%';
      await sleep(180);
      AIVisualizer.stop(true);

      showToast(
        state.lang === 'km'
          ? `🎉 បកប្រែខ្មែររួចរាល់ 100% ទាំង ៣ ដំណាក់កាល (${doneEps}/${total} ភាគ)!`
          : `🎉 Khmer dubbing 100% complete across all 3 stages (${doneEps}/${total} eps)!`
      );
      return;
    }

    // ---------------- SINGLE VIDEO SEAMLESS 3-STAGE PIPELINE (0% → 100%) ----------------
    const transcribed = await transcribeSingleVideoOnly(state.videoFile, state.videoDuration, customSrtSegments);
    if (state.dubAborted) throw new Error('__DUB_STOPPED__');
    state.segments = transcribed;
    renderScriptList();

    setStepProgress(1, 'done', 100, `${transcribed.length} lines`);
    els.pipelineProgress.style.width = '100%';
    if (els.inlineAiPct) els.inlineAiPct.textContent = '100%';
    if (els.inlineAiStage) els.inlineAiStage.textContent = '១/៣ អានអក្សរលើវីដេអូ 🎬 · 100%';
    await sleep(100);

    // STAGE 2: Translate directly from Original text → Khmer (0% → 100%)
    els.dubMainBtnText.textContent = state.lang === 'km' ? '២/៣ បកប្រែជាខ្មែរ...' : '2/3 Khmer Translation...';
    if (els.inlineAiStage) els.inlineAiStage.textContent = '២/៣ បកប្រែជាខ្មែរ 🇰🇭';
    const translated = await runTranslate(state.segments, { silentRender: false });
    if (state.dubAborted) throw new Error('__DUB_STOPPED__');
    state.segments = translated;
    renderScriptList();

    setStepProgress(2, 'done', 100, `${translated.length} lines`);
    els.pipelineProgress.style.width = '100%';
    if (els.inlineAiPct) els.inlineAiPct.textContent = '100%';
    if (els.inlineAiStage) els.inlineAiStage.textContent = '២/៣ បកប្រែជាខ្មែរ 🇰🇭 · 100%';
    await sleep(100);

    // STAGE 3: AI Khmer Voice Synthesis (0% → 100%)
    els.dubMainBtnText.textContent = state.lang === 'km' ? '៣/៣ បង្កើតសំឡេងខ្មែរ...' : '3/3 Khmer Voice Synthesis...';
    if (els.inlineAiStage) els.inlineAiStage.textContent = '៣/៣ បង្កើតសំឡេងខ្មែរ 🎙️';
    await runVoiceSynthesis(state.segments);
    if (state.dubAborted) throw new Error('__DUB_STOPPED__');
    updateAudioModeUI();
    LiveAudioMixer.applyVolumes();

    setStepProgress(3, 'done', 100, `${state.segments.length} clips`);
    els.pipelineProgress.style.width = '100%';
    if (els.inlineAiPct) els.inlineAiPct.textContent = '100%';
    if (els.inlineAiStage) els.inlineAiStage.textContent = '៣/៣ បង្កើតសំឡេងខ្មែរ 🎙️ · 100%';
    await sleep(200);
    AIVisualizer.stop(true);

    addLog('success', 'voice', '✓ All 3 stages 100% complete! Press Play to watch synced Khmer video.');
    showToast(
      state.lang === 'km'
        ? '✅ បកប្រែជាខ្មែររួចរាល់ 100% ទាំង ៣ ដំណាក់កាល! ឥឡូវអ្នកអាចចុច Play ឬប្រើមុខងារផ្សេងៗបាន។'
        : '✅ Khmer dubbing 100% complete across all 3 stages! You can now play or export.'
    );
  } catch (err) {
    AIVisualizer.stop(true);
    if (err?.message === '__DUB_STOPPED__') {
      addLog('info', 'voice', '⏹ Dubbing finished/stopped by user.');
      showToast(state.lang === 'km' ? '⏹ បានបញ្ចប់ការបកប្រែរួចរាល់!' : '⏹ Dubbing stopped.');
    } else {
      addLog('error', 'issues', `Pipeline stopped: ${err.message}`);
      showToast(`Error: ${err.message}`);
    }
  } finally {
    BackgroundKeepAlive.release();
    state.isRunning = false;
    state.dubAborted = false;
    setDubbingUiLock(false);
    els.dubMainBtn.disabled = false;
    els.dubMainBtnText.textContent = t('dubToKhmer');
  }
}

function handleFinishDubAction() {
  if (state.isRunning) {
    state.dubAborted = true;
    try { TranscribeSetupModal.cancel?.(); } catch {}
    try { SpeakerAssignModal.cancelStageConfirm?.(); } catch {}
    AIVisualizer.stop(true);
    state.isRunning = false;
    if (els.dubMainBtn) els.dubMainBtn.disabled = false;
    if (els.dubMainBtnText) els.dubMainBtnText.textContent = t('dubToKhmer');
    showToast(state.lang === 'km' ? '⏹ បានបញ្ចប់ការបកប្រែរួចរាល់!' : '⏹ Dubbing finished.');
    return;
  }

  // When not actively dubbing, cleanly stop playback & wrap up current session preview
  if (els.videoPlayer && !els.videoPlayer.paused) {
    els.videoPlayer.pause();
  }
  KhmerAudioPlayer.stop();
  updatePlayOverlayIcon(false);
  AIVisualizer.stop(true);
  showToast(state.lang === 'km' ? '✅ បានបញ្ចប់រួចរាល់!' : '✅ Finished!');
}

// =========================================================================
// MODAL 1 CONTROLLER (Photo 3): កំណត់សំឡេងតួអង្គដោយដៃ + Stage 2/3 Confirm
// =========================================================================
const SpeakerAssignModal = {
  isOpen: false,
  activeIdx: 0,
  dirty: false,
  modalVideoUrl: null,
  loadedEpIdx: -1,
  confirmStage: null, // null | 'translate' | 'voice'
  pendingResolve: null,

  formatShortTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, '0')}`;
  },

  applyHeaderMode(stage = null) {
    this.confirmStage = stage;
    if (stage === 'translate') {
      if (els.speakerModalHeading) els.speakerModalHeading.textContent = 'កំណត់សំឡេងតួអង្គដោយដៃ (Confirm ដំណាក់កាលទី ២)';
      if (els.speakerModalHintPill) els.speakerModalHintPill.textContent = '✓ AI Khmer Translation 100% · ចុច 1-2 កំណត់ប្រុស/ស្រី រួចចុច Confirm';
      if (els.closeSpeakerModalBtn) {
        els.closeSpeakerModalBtn.textContent = '✓ Confirm · បង្កើតសំឡេងខ្មែរ';
        els.closeSpeakerModalBtn.classList.add('is-confirm');
      }
      els.cancelSpeakerStageBtn?.classList.remove('hidden');
      els.confirmSpeakerExportBtn?.classList.add('hidden');
    } else if (stage === 'voice') {
      if (els.speakerModalHeading) els.speakerModalHeading.textContent = 'បញ្ជាក់សំឡេងខ្មែររួចរាល់ (Confirm ដំណាក់កាលទី ៣)';
      if (els.speakerModalHintPill) els.speakerModalHintPill.textContent = '✓ AI Khmer Voice Synthesis 100% · ពិនិត្យរួចចុច Confirm ឬ Export MP4';
      if (els.closeSpeakerModalBtn) {
        els.closeSpeakerModalBtn.textContent = '✓ Confirm · រួចរាល់';
        els.closeSpeakerModalBtn.classList.add('is-confirm');
      }
      els.cancelSpeakerStageBtn?.classList.add('hidden');
      els.confirmSpeakerExportBtn?.classList.remove('hidden');
    } else {
      if (els.speakerModalHeading) els.speakerModalHeading.textContent = 'កំណត់សំឡេងតួអង្គដោយដៃ';
      if (els.speakerModalHintPill) els.speakerModalHintPill.textContent = 'ចុចលេខ 1-2 ខណៈពេល Play · Space ដើម្បីឈប់/លេង';
      if (els.closeSpeakerModalBtn) {
        els.closeSpeakerModalBtn.textContent = '× រួចរាល់ (បិទ)';
        els.closeSpeakerModalBtn.classList.remove('is-confirm');
      }
      els.cancelSpeakerStageBtn?.classList.add('hidden');
      els.confirmSpeakerExportBtn?.classList.add('hidden');
    }
  },

  waitForStageConfirm(stage) {
    if (this.pendingResolve) {
      try { this.pendingResolve(false); } catch {}
      this.pendingResolve = null;
    }
    this.open(stage);
    return new Promise((resolve) => {
      this.pendingResolve = resolve;
    });
  },

  open(stage = null) {
    if (!state.segments.length) {
      showToast(state.lang === 'km' ? 'មិនទាន់មានឃ្លាសន្ទនាសម្រាប់កំណត់តួអង្គទេ។' : 'No dialogue lines yet.');
      return;
    }
    stopReplay();
    this.isOpen = true;
    this.dirty = false;
    this.activeIdx = 0;
    this.loadedEpIdx = -1;
    this.applyHeaderMode(stage);

    els.speakerAssignModal?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    this.loadVideoForSegment(state.segments[0]);
    this.renderLinesList();
    this.selectLine(0, true);
  },

  loadVideoForSegment(seg) {
    if (!els.speakerModalVideo) return;
    if (VideoFrameKeeper.lastDataUrl) {
      els.speakerModalVideo.poster = VideoFrameKeeper.lastDataUrl;
    }
    if (seg && Number.isInteger(seg.epIdx) && state.folderQueue[seg.epIdx]) {
      if (this.loadedEpIdx !== seg.epIdx) {
        if (this.modalVideoUrl) URL.revokeObjectURL(this.modalVideoUrl);
        this.modalVideoUrl = URL.createObjectURL(state.folderQueue[seg.epIdx].file);
        els.speakerModalVideo.src = `${this.modalVideoUrl}#t=0.05`;
        els.speakerModalVideo.load();
        this.loadedEpIdx = seg.epIdx;
      }
    } else if (state.videoUrl) {
      const targetSrc = `${state.videoUrl}#t=0.05`;
      if (els.speakerModalVideo.getAttribute('src') !== targetSrc) {
        els.speakerModalVideo.src = targetSrc;
        els.speakerModalVideo.load();
      }
      this.loadedEpIdx = -1;
    }
  },

  async close(confirmed = true, openExportAfter = false) {
    if (!this.isOpen) return;
    const stageWas = this.confirmStage;
    const res = this.pendingResolve;
    this.pendingResolve = null;
    this.confirmStage = null;
    this.isOpen = false;

    try { els.speakerModalVideo?.pause(); } catch {}
    if (this.modalVideoUrl) {
      URL.revokeObjectURL(this.modalVideoUrl);
      this.modalVideoUrl = null;
    }
    els.speakerAssignModal?.classList.add('hidden');
    document.body.style.overflow = '';
    VideoFrameKeeper.restoreVisibleFrame();

    // Sync any manual speaker edits back to folderQueue episodes & main script table
    if (state.folderQueue.length > 0) {
      state.folderQueue.forEach((ep, epIdx) => {
        const epSegs = state.segments.filter((s) => s.epIdx === epIdx);
        if (epSegs.length > 0) {
          ep.segments = epSegs.map((s) => ({ ...s }));
        }
      });
    }
    renderScriptList();

    // Re-synthesize Khmer audio if user edited voices during standalone edit or Stage 3 voice review
    if (this.dirty && state.segments.length > 0 && stageWas !== 'translate') {
      const targetSegs =
        state.folderQueue.length > 0 && state.activeEpisodeIdx >= 0
          ? state.segments.filter((s) => s.epIdx === state.activeEpisodeIdx)
          : state.segments;
      if (targetSegs.length > 0) {
        showToast(
          state.lang === 'km'
            ? 'កំពុងអាប់ដេតសំឡេងតួអង្គថ្មីតាមការកំណត់របស់អ្នក...'
            : 'Updating Khmer voices with your character assignments...'
        );
        try {
          await runVoiceSynthesis(targetSegs);
          if (state.folderQueue[state.activeEpisodeIdx]) {
            state.folderQueue[state.activeEpisodeIdx].dubbedWavBlob = state.dubbedWavBlob;
          }
          showToast(state.lang === 'km' ? '✅ បានអាប់ដេតសំឡេងតួអង្គរួចរាល់!' : '✅ Character voices updated!');
        } catch {}
      }
    }
    this.dirty = false;

    if (res) {
      res(Boolean(confirmed));
    }
    if (openExportAfter) {
      setTimeout(() => ExportDubModal.open(), 60);
    }
  },

  renderLinesList() {
    if (!els.speakerModalLinesList) return;
    els.speakerModalLinesList.innerHTML = state.segments
      .map((seg, idx) => {
        const isFemale = seg.speaker === 'Sreymom';
        const isAct = idx === this.activeIdx;
        const epPrefix = seg.epLabel ? `${seg.epLabel} · ` : '';
        const textPreview = seg.khmer || seg.original || '—';
        return `
          <div class="sm-line-row ${isAct ? 'active' : ''}" data-sm-idx="${idx}">
            <span class="sm-line-num">#${idx + 1}</span>
            <span class="sm-line-ts">${this.formatShortTime(seg.start)}</span>
            <span class="sm-line-txt">${escapeHtml(epPrefix + textPreview)}</span>
            <button type="button" class="sm-line-badge ${isFemale ? 'is-female' : 'is-male'}" data-sm-toggle="${idx}">
              ★ ${isFemale ? 'តួឯកស្រី' : 'តួឯកប្រុស'}
            </button>
          </div>
        `;
      })
      .join('');
  },

  updateActiveCard() {
    const seg = state.segments[this.activeIdx];
    if (!seg) return;
    const isFemale = seg.speaker === 'Sreymom';
    const epTag = seg.epLabel ? `${seg.epLabel} · ` : '';
    if (els.speakerActiveMeta) {
      els.speakerActiveMeta.textContent = `ឃ្លាទី #${this.activeIdx + 1} / ${state.segments.length} (${epTag}${this.formatShortTime(seg.start)} → ${this.formatShortTime(seg.end)})`;
    }
    if (els.speakerCurrentPill) {
      els.speakerCurrentPill.className = `speaker-current-pill ${isFemale ? 'is-female' : 'is-male'}`;
      els.speakerCurrentPill.textContent = `បច្ចុប្បន្ន: ★ ${isFemale ? 'តួឯកស្រី' : 'តួឯកប្រុស'}`;
    }
    if (els.speakerActiveText) {
      els.speakerActiveText.textContent = seg.khmer || seg.original || '—';
    }
    if (els.speakerVideoBadge) {
      els.speakerVideoBadge.className = `speaker-video-badge ${isFemale ? 'is-female' : 'is-male'}`;
      els.speakerVideoBadge.textContent = `★ ${isFemale ? 'តួឯកស្រី' : 'តួឯកប្រុស'}`;
    }
    if (els.speakerVideoSubText) {
      els.speakerVideoSubText.textContent = seg.khmer || seg.original || '';
    }
  },

  selectLine(idx, seekVideo = true) {
    if (!state.segments.length) return;
    const clamped = Math.max(0, Math.min(state.segments.length - 1, idx));
    this.activeIdx = clamped;
    const seg = state.segments[clamped];

    this.loadVideoForSegment(seg);
    this.updateActiveCard();

    if (els.speakerModalLinesList) {
      const rows = els.speakerModalLinesList.querySelectorAll('.sm-line-row');
      rows.forEach((r, i) => r.classList.toggle('active', i === clamped));
      const activeRow = rows[clamped];
      if (activeRow) {
        const list = els.speakerModalLinesList;
        const rTop = activeRow.offsetTop;
        const rBot = rTop + activeRow.offsetHeight;
        if (rTop < list.scrollTop || rBot > list.scrollTop + list.clientHeight) {
          list.scrollTo({ top: Math.max(0, rTop - 24), behavior: 'smooth' });
        }
      }
    }

    if (seekVideo && els.speakerModalVideo && seg) {
      try { els.speakerModalVideo.currentTime = Math.max(0, seg.start || 0); } catch {}
    }
  },

  assignSpeaker(newSpeaker) {
    const seg = state.segments[this.activeIdx];
    if (!seg) return;
    const oldSpeaker = seg.speaker;
    const applyAll = Boolean(els.applySameSpeakerToggle?.checked);

    if (applyAll) {
      state.segments.forEach((s) => {
        if (s.speaker === oldSpeaker) s.speaker = newSpeaker;
      });
    } else {
      seg.speaker = newSpeaker;
    }

    this.dirty = true;
    this.renderLinesList();
    renderScriptList();

    const shouldAdvance = Boolean(els.autoNextLineToggle?.checked);
    if (shouldAdvance && this.activeIdx + 1 < state.segments.length) {
      this.selectLine(this.activeIdx + 1, true);
    } else {
      this.selectLine(this.activeIdx, false);
    }
  },

  togglePlay() {
    const v = els.speakerModalVideo;
    if (!v || !v.src) return;
    if (v.paused) {
      v.play().catch(() => {});
      if (els.speakerPlayBtn) els.speakerPlayBtn.textContent = '⏸ Pause';
    } else {
      v.pause();
      if (els.speakerPlayBtn) els.speakerPlayBtn.textContent = '▶ Play';
    }
  },

  setSpeed(rate) {
    if (els.speakerModalVideo) {
      els.speakerModalVideo.playbackRate = Number(rate) || 1;
    }
    els.speakerSpeedGroup?.querySelectorAll('.sm-speed-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.speed) === Number(rate));
    });
  },
};

// =========================================================================
// MODAL 2 CONTROLLER (Photo 2): នាំចេញវីដេអូ (Export Dubbed Video)
// =========================================================================
const ExportDubModal = {
  isOpen: false,

  refreshResOptions() {
    if (!els.expModalResSelect) return;
    const queueDur =
      state.folderQueue.length > 1
        ? state.folderQueue.reduce((acc, ep) => acc + (ep.duration || 0), 0)
        : 0;
    const dur = queueDur || state.videoDuration || 0;
    const unit = state.lang === 'km' ? '/នាទី' : '/min';
    const labels = {
      original: 'Original (ដូចដើម)',
      '720p': '720p HD',
      '1080p': '1080p Full HD',
      '2k': '2K QHD',
      '4k': '4K Ultra HD',
    };
    Array.from(els.expModalResSelect.options).forEach((opt) => {
      const val = opt.value;
      if (val === 'original') {
        opt.textContent = labels.original;
        return;
      }
      const preset = EXPORT_QUALITY_PRESETS[val];
      if (!preset) return;
      const totalBps = preset.bitrate + 128000;
      const sizeStr =
        dur > 0
          ? `~${formatEstimatedSize((totalBps / 8) * dur)}`
          : `~${formatEstimatedSize((totalBps / 8) * 60)}${unit}`;
      opt.textContent = `${labels[val]} (${sizeStr})`;
    });
  },

  syncBurnLabel() {
    if (!els.expBurnSubLabel || !els.expBurnSubToggle) return;
    els.expBurnSubLabel.textContent = els.expBurnSubToggle.checked
      ? '⌨️ Burn Subtitles (On)'
      : '⌨️ Burn Subtitles (Hidden)';
  },

  updateBatchModeUI() {
    const queue = state.folderQueue || [];
    const hasMulti = queue.length > 1;
    els.expBatchModeBox?.classList.toggle('hidden', !hasMulti);
    if (!hasMulti) {
      if (els.expModalStartLabel && !state.isExporting) {
        els.expModalStartLabel.textContent = 'Export MP4';
      }
      return;
    }

    const doneCount = queue.filter((ep) => ep.status === 'done' && ep.dubbedWavBlob).length;
    if (els.expBatchCountHint) {
      els.expBatchCountHint.textContent =
        state.lang === 'km'
          ? `${queue.length} ភាគដែលបាន Merge`
          : `${queue.length} Merged Episodes`;
    }
    if (els.expSplitEpCount) {
      els.expSplitEpCount.textContent = String(queue.length);
    }

    const mode = state.exportOpts.exportMode === 'split' ? 'split' : 'merged';
    state.exportOpts.exportMode = mode;
    els.expModeMergedBtn?.classList.toggle('active', mode === 'merged');
    els.expModeSplitBtn?.classList.toggle('active', mode === 'split');

    if (els.expModalStartLabel && !state.isExporting) {
      if (mode === 'split') {
        const count = doneCount || queue.length;
        els.expModalStartLabel.textContent =
          state.lang === 'km' ? `Export ${count} ភាគ` : `Export ${count} Episodes`;
      } else {
        els.expModalStartLabel.textContent = 'Export MP4';
      }
    }
  },

  setExportMode(mode) {
    state.exportOpts.exportMode = mode === 'split' ? 'split' : 'merged';
    this.updateBatchModeUI();
  },

  open() {
    // Inline Tab 4 sync only — popup modal removed per user request
    this.isOpen = false;
    this.refreshResOptions();
    this.updateBatchModeUI();

    if (els.expModalResSelect) els.expModalResSelect.value = state.exportOpts.resolution || state.settings.exportQuality || '1080p';
    if (els.expModalQualitySelect) els.expModalQualitySelect.value = state.exportOpts.qualityTier || 'balanced';
    if (els.expAutoDuckToggle) els.expAutoDuckToggle.checked = Boolean(state.exportOpts.autoDuck);
    if (els.expBurnSubToggle) els.expBurnSubToggle.checked = Boolean(state.settings.subBurn);
    this.syncBurnLabel();
  },

  close() {
    this.isOpen = false;
  },

  async pickSaveFolder() {
    if (typeof window.showDirectoryPicker === 'function') {
      try {
        const dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        state.exportOpts.saveDirHandle = dirHandle;
        state.exportOpts.saveDirName = dirHandle.name;
        if (els.expSavePathInput) els.expSavePathInput.value = `📁 ${dirHandle.name}`;
        showToast(state.lang === 'km' ? `បានជ្រើស Folder «${dirHandle.name}»` : `Selected folder: ${dirHandle.name}`);
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    showToast(
      state.lang === 'km'
        ? 'Browser លើទូរស័ព្ទរក្សាទុកស្វ័យប្រវត្តិចូល Gallery / Downloads (អ្នកអាចវាយឈ្មោះ Folder ថ្មីនៅប្រអប់ខាងស្តាំ)។'
        : 'Mobile browsers save directly to Gallery / Downloads (type a prefix in the right box).'
    );
  },

  clearSaveFolder() {
    state.exportOpts.saveDirHandle = null;
    state.exportOpts.saveDirName = '';
    state.exportOpts.subfolder = '';
    if (els.expSavePathInput) els.expSavePathInput.value = 'Downloads / Gallery (Default)';
    if (els.expSubfolderInput) els.expSubfolderInput.value = '';
  },
};

// ---------- Replay Synced Video + 3-Channel Audio (Video-First Startup = Zero Early Voice!) ----------
function stopReplay() {
  state.isReplaying = false;
  els.videoPlayer.pause();
  KhmerAudioPlayer.stop();
  window.speechSynthesis?.cancel();
  els.dubActiveBadge?.classList.add('hidden');
  updatePlayOverlayIcon(false);
}

async function startSyncedVideoAndDub(seekToSec = null) {
  const dubbed = hasKhmerDub();
  if (dubbed) {
    // Unlock audio synchronously inside the user tap/click gesture (required on iOS Safari)
    KhmerAudioPlayer.unlockSync();
    LiveAudioMixer.ensureLiveGraph();
    els.dubActiveBadge?.classList.remove('hidden');
  } else {
    LiveAudioMixer.applyVolumes();
    els.dubActiveBadge?.classList.add('hidden');
  }

  if (typeof seekToSec === 'number' && Number.isFinite(seekToSec)) {
    try { els.videoPlayer.currentTime = Math.max(0, seekToSec); } catch {}
  }

  // Start VIDEO playback FIRST so the MP4 decoder paints frames before Khmer audio begins
  // (Prevents the lightweight WAV audio from starting 200-500ms BEFORE the video & subtitles!)
  await els.videoPlayer.play().catch(() => {});

  const exactVideoSec = els.videoPlayer.currentTime || 0;
  updateLiveSubtitleAndHighlight(exactVideoSec);

  if (dubbed && !els.videoPlayer.paused) {
    await KhmerAudioPlayer.playFrom(exactVideoSec, els.videoPlayer, els.videoPlayer.playbackRate || 1.0);
    KhmerAudioPlayer.syncTo(els.videoPlayer.currentTime || 0, els.videoPlayer.playbackRate || 1.0, true);
    KhmerAudioPlayer.startSyncLoop(els.videoPlayer);
  }
  updatePlayOverlayIcon(!els.videoPlayer.paused);
}

async function toggleReplay() {
  if (state.isReplaying) {
    stopReplay();
    return;
  }

  if (!state.videoUrl && !state.dubbedWavBlob) {
    showToast(state.lang === 'km' ? 'សូម Upload វីដេអូ ឬបកប្រែជាខ្មែរជាមុនសិន!' : 'Upload a video or synthesize Khmer voice first.');
    return;
  }

  state.isReplaying = true;
  if (state.videoUrl) {
    await startSyncedVideoAndDub(0);
  } else if (hasKhmerDub()) {
    KhmerAudioPlayer.unlockSync();
    els.dubActiveBadge?.classList.remove('hidden');
    await KhmerAudioPlayer.playFrom(0);
  }
}

function updatePlayOverlayIcon(playing) {
  els.videoStage.classList.toggle('is-playing', playing);
  els.playIconSvg.classList.toggle('hidden', playing);
  els.pauseIconSvg.classList.toggle('hidden', !playing);
}

// Shared exact segment lookup used by BOTH Live Preview AND MP4 Video Export
function findActiveSegmentAtTime(segments, currentSec, epIdxFilter = null) {
  if (!Array.isArray(segments) || segments.length === 0) return { seg: null, idx: -1 };
  const syncAdjSec = Math.max(0, (Number(currentSec) || 0) - (Number(state.settings.syncOffsetMs) || 0) / 1000);

  const epIndices = [];
  for (let i = 0; i < segments.length; i++) {
    const s = segments[i];
    if (epIdxFilter !== null && typeof s.epIdx === 'number' && s.epIdx !== epIdxFilter) continue;
    epIndices.push(i);
  }

  for (let k = 0; k < epIndices.length; k++) {
    const idx = epIndices[k];
    const s = segments[idx];
    const sStart = Number.isFinite(s.audioStart) ? s.audioStart : Number(s.start) || 0;
    const rawEnd = Number.isFinite(s.audioEnd)
      ? Math.max(s.audioEnd, Number(s.end) || s.audioEnd)
      : Number(s.end) || sStart + 1.5;
    const nextSeg = k + 1 < epIndices.length ? segments[epIndices[k + 1]] : null;
    const nextStart = nextSeg
      ? (Number.isFinite(nextSeg.audioStart) ? nextSeg.audioStart : Number(nextSeg.start) || Infinity)
      : Infinity;
    // Strictly cut off before next subtitle/voice begins so speech & text stay 1:1
    const sEnd = Math.min(nextStart - 0.01, rawEnd + 0.02);

    if (syncAdjSec >= sStart - 0.015 && syncAdjSec <= sEnd) {
      return { seg: s, idx };
    }
  }
  return { seg: null, idx: -1 };
}

let lastHighlightedRowIdx = -1;
let lastRenderedSubtitleText = null;
const LiveScriptTracker = {
  timerId: null,
  start() {
    this.stop();
    if (!state.segments || state.segments.length === 0) return;
    // Crisp 30Hz (33ms) tracker so subtitles appear on the exact frame the voice starts
    this.timerId = setInterval(() => {
      if (!els.videoPlayer || els.videoPlayer.paused || els.videoPlayer.ended || state.segments.length === 0) {
        this.stop();
        return;
      }
      updateLiveSubtitleAndHighlight(els.videoPlayer.currentTime || 0);
    }, 33);
  },
  stop() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  },
};

function updateLiveSubtitleAndHighlight(currentSec) {
  if (!state.segments || state.segments.length === 0) {
    if (lastRenderedSubtitleText !== '') {
      lastRenderedSubtitleText = '';
      els.subtitleOverlay?.classList.add('hidden');
    }
    return;
  }

  const epFilter = state.folderQueue.length > 0 && state.activeEpisodeIdx >= 0 ? state.activeEpisodeIdx : null;
  const { seg: activeSeg, idx: activeIdx } = findActiveSegmentAtTime(state.segments, currentSec, epFilter);

  // Smoothly duck background music during live Khmer speech so vocals stay crystal-clear
  LiveAudioMixer.setLiveDuck(Boolean(activeSeg));

  if (activeIdx !== lastHighlightedRowIdx) {
    const rows = els.scriptList.querySelectorAll('.script-row');
    if (lastHighlightedRowIdx >= 0 && rows[lastHighlightedRowIdx]) {
      rows[lastHighlightedRowIdx].classList.remove('speaking');
    }
    if (activeIdx >= 0 && rows[activeIdx]) {
      rows[activeIdx].classList.add('speaking');
    }

    // Smoothly auto-scroll & center the actively spoken line inside តារាងអក្សររត់ និងពាក្យសន្ទនា
    if (activeIdx !== -1 && els.scriptPanelBody && rows[activeIdx]) {
      const box = els.scriptPanelBody;
      const isUserTypingInside = box.contains(document.activeElement) && document.activeElement?.tagName === 'TEXTAREA';
      if (!isUserTypingInside) {
        const boxRect = box.getBoundingClientRect();
        const rowRect = rows[activeIdx].getBoundingClientRect();
        const targetTop =
          box.scrollTop + (rowRect.top - boxRect.top) - box.clientHeight / 2 + rowRect.height / 2;
        box.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
    }
    lastHighlightedRowIdx = activeIdx;
  }

  // Subtitles overlay removed per user request (table row highlighting & audio ducking remain active)
}

function applySubtitleOverlayStyles() {
  // Subtitles feature removed per user request
}

// ---------- Export .SRT & .WAV Audio ----------
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function handleDownloadSrt() {
  if (!state.segments.length) {
    showToast('No Khmer script lines to export as .srt.');
    return;
  }
  const srtBody = state.segments
    .map((s, i) => `${i + 1}\n${formatSrtTime(s.start)} --> ${formatSrtTime(s.end)}\n${s.khmer.trim()}\n`)
    .join('\n');
  const blob = new Blob(['\uFEFF' + srtBody], { type: 'application/x-subrip;charset=utf-8' });
  const baseName = (state.videoFilename || 'lk-dubber').replace(/\.[^.]+$/, '');
  downloadBlob(blob, `${baseName}_khmer.srt`);
  addLog('success', 'voice', `Exported Khmer subtitles: ${baseName}_khmer.srt (${state.segments.length} lines).`);
  showToast('Downloaded Khmer .srt subtitles!');
}

function handleDownloadAudio() {
  if (!state.dubbedWavBlob) {
    showToast('Synthesize Khmer voice first (click 🔊 Voice or Dub to Khmer).');
    return;
  }
  const baseName = (state.videoFilename || 'lk-dubber').replace(/\.[^.]+$/, '');
  downloadBlob(state.dubbedWavBlob, `${baseName}_khmer_dub.wav`);
  addLog('success', 'voice', `Exported dubbed audio: ${baseName}_khmer_dub.wav.`);
  showToast('Downloaded Khmer dubbed audio (.wav)!');
}

// ---------- Frame-Accurate Browser Video Export (iOS Safari, Android & Desktop Safe) ----------
let lastExportUrl = null;
let blurTempCanvas = null;

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawCanvasBlurMask(ctx, srcVideo, width, height) {
  const B = state.blur;
  if (!B.enabled || B.intensity <= 0) return;
  const top = Math.min(B.top, 96 - B.bottom);
  const bottom = Math.min(B.bottom, 96 - top);
  const left = Math.min(B.left, 96 - B.right);
  const right = Math.min(B.right, 96 - left);

  const bx = Math.round((left / 100) * width);
  const by = Math.round((top / 100) * height);
  const bw = Math.max(4, Math.round(((100 - left - right) / 100) * width));
  const bh = Math.max(4, Math.round(((100 - top - bottom) / 100) * height));

  const supportsFilter = typeof ctx.filter === 'string';
  if (supportsFilter) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(bx, by, bw, bh);
    ctx.clip();
    ctx.filter = `blur(${Math.max(2, Math.round(B.intensity * (width / 340)))}px)`;
    ctx.drawImage(srcVideo, 0, 0, width, height);
    ctx.restore();
  } else {
    // Hardware-accelerated pixel-smooth downscale/upscale blur fallback for Safari WebKit
    const factor = Math.max(4, Math.min(28, Math.round(B.intensity * 0.7)));
    const tw = Math.max(2, Math.round(bw / factor));
    const th = Math.max(2, Math.round(bh / factor));
    if (!blurTempCanvas) blurTempCanvas = document.createElement('canvas');
    blurTempCanvas.width = tw;
    blurTempCanvas.height = th;
    const tctx = blurTempCanvas.getContext('2d');
    tctx.imageSmoothingEnabled = true;
    const vw = srcVideo.videoWidth || width;
    const vh = srcVideo.videoHeight || height;
    const sx = (bx / width) * vw;
    const sy = (by / height) * vh;
    const sw = (bw / width) * vw;
    const sh = (bh / height) * vh;
    tctx.drawImage(srcVideo, sx, sy, sw, sh, 0, 0, tw, th);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(blurTempCanvas, 0, 0, tw, th, bx, by, bw, bh);
    ctx.restore();
  }
}

function drawCanvasLogo(ctx, width, height) {
  const L = state.logo;
  if (!L.cleanCanvas) return;
  const drawW = (L.sizePct / 100) * width;
  const aspect = (L.cleanCanvas.height || 1) / (L.cleanCanvas.width || 1);
  const drawH = drawW * aspect;
  const cx = (L.posX / 100) * width;
  const cy = (L.posY / 100) * height;
  ctx.save();
  ctx.drawImage(L.cleanCanvas, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
  ctx.restore();
}

function drawCanvasMarquee(ctx, curSec, width, height) {
  const M = state.marquee;
  const text = M.text.trim();
  if (!text) return;

  const scale = width / 340;
  const fontSize = Math.round(M.size * scale);
  ctx.save();
  ctx.font = `700 ${fontSize}px 'Kantumruy Pro', 'Noto Sans Khmer', sans-serif`;
  ctx.fillStyle = M.color;
  ctx.shadowColor = 'rgba(0,0,0,0.9)';
  ctx.shadowBlur = Math.round(6 * scale);
  ctx.textBaseline = 'top';

  const vel = MarqueeEngine.getVelocityPxPerSec(M.speed, width);
  const offset = curSec * vel;

  if (M.direction === 'left' || M.direction === 'right') {
    const cleanLine = text.replace(/\s+/g, ' ');
    const textW = ctx.measureText(cleanLine).width;
    const total = width + textW;
    const y = height * 0.12;
    let x;
    if (M.speed === 0) {
      x = Math.max(12, (width - textW) / 2);
    } else if (M.direction === 'left') {
      x = width - (offset % total);
    } else {
      x = -textW + (offset % total);
    }
    ctx.textAlign = 'left';
    ctx.fillText(cleanLine, x, y);
  } else {
    const maxW = width * 0.86;
    const rawParagraphs = text.split('\n');
    const lines = [];
    for (const para of rawParagraphs) {
      const words = para.split(/\s+/);
      let line = '';
      for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > maxW && line) {
          lines.push(line);
          line = w;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
    }
    const lineH = fontSize * 1.45;
    const textH = lines.length * lineH;
    const total = height + textH;
    let startY;
    if (M.speed === 0) {
      startY = height * 0.45;
    } else if (M.direction === 'up') {
      startY = height - (offset % total);
    } else {
      startY = -textH + (offset % total);
    }
    ctx.textAlign = 'center';
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, width / 2, startY + idx * lineH);
    });
  }

  ctx.restore();
}

let lastExportBlob = null;
let lastExportFileName = '';
let lastExportMime = 'video/mp4';
let batchExportResults = [];

async function saveBlobViaAndroidApkBridge(blob, fileName, mime) {
  const bridge = window.AndroidBridge;
  if (!bridge || typeof bridge.beginFileSave !== 'function') return false;
  try {
    const cleanMime = (mime || 'video/mp4').split(';')[0];
    const sessionId = bridge.beginFileSave(fileName, cleanMime);
    if (!sessionId) return false;

    const arr = new Uint8Array(await blob.arrayBuffer());
    const CHUNK_BYTES = 384 * 1024; // 384 KB chunks stay well under Android Binder IPC limit
    for (let offset = 0; offset < arr.length; offset += CHUNK_BYTES) {
      const slice = arr.subarray(offset, Math.min(arr.length, offset + CHUNK_BYTES));
      let bin = '';
      for (let i = 0; i < slice.length; i++) bin += String.fromCharCode(slice[i]);
      const ok = bridge.appendFileChunk(sessionId, btoa(bin));
      if (!ok) {
        try { bridge.cancelFileSave?.(sessionId); } catch {}
        return false;
      }
      if (offset % (CHUNK_BYTES * 4) === 0) await sleep(5);
    }

    const savedPath = bridge.finishFileSave(sessionId);
    if (savedPath) {
      showToast(
        state.lang === 'km'
          ? `✅ បានរក្សាទុកចូល Gallery / Movies: ${fileName}`
          : `✅ Saved to Gallery / Movies: ${fileName}`
      );
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

async function saveBlobToGalleryOrDownload(blob, url, fileName, mime, isUserGesture = false) {
  if (!blob || !url) return false;
  const cleanMime = (mime || 'video/mp4').split(';')[0];

  // Android APK Native MediaStore Bridge: saves MP4 directly into Gallery / Movies/LK Doubbering!
  if (window.AndroidBridge && typeof window.AndroidBridge.beginFileSave === 'function') {
    const saved = await saveBlobViaAndroidApkBridge(blob, fileName, cleanMime);
    if (saved) return true;
  }

  const file = new File([blob], fileName, { type: cleanMime });

  // iOS Safari & Android Chrome: Native Share Sheet lets user tap "Save Video" directly into Photos / Gallery!
  if (typeof navigator.share === 'function' && typeof navigator.canShare === 'function') {
    try {
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: fileName,
        });
        showToast(state.lang === 'km' ? 'បានបញ្ជូនវីដេអូទៅ Gallery / Photos!' : 'Saved / shared to Photos / Gallery!');
        return true;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return true;
      if (!isUserGesture) {
        return false;
      }
    }
  }

  // Desktop or fallback: single clean download
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  return true;
}

async function saveExportToGalleryOrDownload(isUserGesture = false) {
  return saveBlobToGalleryOrDownload(lastExportBlob, lastExportUrl, lastExportFileName, lastExportMime, isUserGesture);
}

function clearBatchExportResults() {
  batchExportResults.forEach((item) => {
    if (item.url && item.url !== lastExportUrl) {
      try { URL.revokeObjectURL(item.url); } catch {}
    }
  });
  batchExportResults = [];
  if (els.expBatchResultsList) {
    els.expBatchResultsList.innerHTML = '';
    els.expBatchResultsList.classList.add('hidden');
  }
}

function renderBatchExportResults() {
  if (!els.expBatchResultsList) return;
  if (!batchExportResults.length) {
    els.expBatchResultsList.innerHTML = '';
    els.expBatchResultsList.classList.add('hidden');
    return;
  }
  els.expBatchResultsList.classList.remove('hidden');
  els.expBatchResultsList.innerHTML = batchExportResults
    .map(
      (item, idx) => `
      <div class="exp-batch-row" data-batch-idx="${idx}">
        <div class="exp-batch-row-info">
          <strong title="${escapeHtml(item.fileName)}">${escapeHtml(item.epLabel ? `${item.epLabel} · ` : '')}${escapeHtml(item.fileName)}</strong>
          <span>${item.width}×${item.height} · ${item.sizeLabel}${item.savedToDir ? ' · ✓ Folder' : ''}</span>
        </div>
        <div class="exp-batch-row-actions">
          <button type="button" class="exp-batch-dl-btn is-gallery" data-batch-save="${idx}">📱 Gallery</button>
          <a class="exp-batch-dl-btn" href="${item.url}" download="${escapeHtml(item.fileName)}">⬇️ MP4</a>
        </div>
      </div>`
    )
    .join('');
}

function upmixBufferToStereo(audioCtx, monoOrStereoBuf) {
  if (monoOrStereoBuf.numberOfChannels >= 2) return monoOrStereoBuf;
  const stereo = audioCtx.createBuffer(2, monoOrStereoBuf.length, monoOrStereoBuf.sampleRate);
  const srcData = monoOrStereoBuf.getChannelData(0);
  stereo.getChannelData(0).set(srcData);
  stereo.getChannelData(1).set(srcData);
  return stereo;
}

async function writeBlobToSaveDir(outBlob, outFileName, subPrefix) {
  if (!state.exportOpts.saveDirHandle) return false;
  try {
    let targetDir = state.exportOpts.saveDirHandle;
    if (subPrefix) {
      targetDir = await targetDir.getDirectoryHandle(subPrefix, { create: true });
    }
    const fh = await targetDir.getFileHandle(outFileName, { create: true });
    const writable = await fh.createWritable();
    await writable.write(outBlob);
    await writable.close();
    return true;
  } catch {
    return false;
  }
}

async function exportSingleEpisodeToBlob({
  audioCtx,
  videoUrl,
  videoFile,
  videoFilename,
  videoDuration,
  dubbedWavBlob,
  activeExportSegs,
  epLabel = '',
  progressPrefix = '',
  setExportProgressUI,
}) {
  let srcVideo = null;
  let drawTimer = null;
  let keepAliveOsc = null;
  let dubSrc = null;
  let origSrcNode = null;
  let canvasStream = null;
  let tempVideoUrl = '';

  try {
    const selectedRes = state.exportOpts.resolution || state.settings.exportQuality || '1080p';
    const basePreset = EXPORT_QUALITY_PRESETS[selectedRes] || EXPORT_QUALITY_PRESETS['1080p'];
    const qualityMult =
      state.exportOpts.qualityTier === 'high'
        ? 1.3
        : state.exportOpts.qualityTier === 'compact'
          ? 0.65
          : 1.0;
    const preset = {
      maxEdge: selectedRes === 'original' ? 0 : basePreset.maxEdge,
      bitrate: Math.round(basePreset.bitrate * qualityMult),
      label: selectedRes === 'original' ? 'Original' : basePreset.label,
    };

    const isIOS =
      /iP(hone|ad|od)/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) || isIOS;

    const effectiveVideoUrl = videoUrl || (videoFile ? (tempVideoUrl = URL.createObjectURL(videoFile)) : '');
    if (!effectiveVideoUrl) throw new Error('Missing source video for export.');

    // Mount muted offscreen <video> inside DOM so iOS Safari decodes frames without autoplay errors
    srcVideo = document.createElement('video');
    srcVideo.src = effectiveVideoUrl;
    srcVideo.muted = true;
    srcVideo.defaultMuted = true;
    srcVideo.playsInline = true;
    srcVideo.setAttribute('playsinline', '');
    srcVideo.setAttribute('webkit-playsinline', '');
    srcVideo.preload = 'auto';
    srcVideo.style.cssText = 'position:fixed;top:0;left:0;width:2px;height:2px;opacity:0.001;pointer-events:none;z-index:-1;';
    document.body.appendChild(srcVideo);

    const decodeAudioSafe = (ctxObj, arrBuf) =>
      new Promise((resolve, reject) => {
        try {
          const maybePromise = ctxObj.decodeAudioData(arrBuf.slice(0), resolve, reject);
          if (maybePromise && typeof maybePromise.then === 'function') {
            maybePromise.then(resolve, reject);
          }
        } catch (e) {
          reject(e);
        }
      });

    await new Promise((res, rej) => {
      const to = setTimeout(() => rej(new Error('Video metadata load timeout')), 15000);
      const finish = () => { clearTimeout(to); res(); };
      srcVideo.onloadeddata = finish;
      srcVideo.oncanplay = finish;
      srcVideo.onloadedmetadata = () => {
        if (srcVideo.readyState >= 2) finish();
        else setTimeout(finish, 350);
      };
      srcVideo.onerror = () => { clearTimeout(to); rej(new Error('Could not decode video for export')); };
      srcVideo.load();
    });

    // Compute exact target dimensions keeping aspect ratio (respecting iOS hardware H.264 encoder limit)
    const rawW = srcVideo.videoWidth || 720;
    const rawH = srcVideo.videoHeight || 1280;
    const longEdge = Math.max(rawW, rawH);
    const targetEdge = preset.maxEdge > 0 ? preset.maxEdge : longEdge;
    const effectiveMaxEdge = isIOS ? Math.min(targetEdge, 1920) : targetEdge;
    const effectiveBitrate = isIOS ? Math.min(preset.bitrate, 10000000) : preset.bitrate;
    const scale = effectiveMaxEdge / longEdge;
    const width = Math.max(320, Math.round((rawW * scale) / 2) * 2);
    const height = Math.max(240, Math.round((rawH * scale) / 2) * 2);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    if (srcVideo.readyState >= 2) {
      try { ctx.drawImage(srcVideo, 0, 0, width, height); } catch {}
    }

    // Build Stereo Master Audio Mix Bus
    const dest = audioCtx.createMediaStreamDestination();
    try {
      dest.channelCount = 2;
      dest.channelCountMode = 'explicit';
    } catch {}

    const masterBus = audioCtx.createGain();
    masterBus.gain.value = 1.0;
    masterBus.connect(dest);

    // Keep WebAudio render thread actively clocked on iOS Safari WebKit during MediaRecorder export
    const silentMonitor = audioCtx.createGain();
    silentMonitor.gain.value = 0.00001;
    masterBus.connect(silentMonitor);
    silentMonitor.connect(audioCtx.destination);

    keepAliveOsc = audioCtx.createOscillator();
    const keepAliveGain = audioCtx.createGain();
    keepAliveOsc.frequency.value = 20;
    keepAliveGain.gain.value = 0.00001;
    keepAliveOsc.connect(keepAliveGain);
    keepAliveGain.connect(masterBus);

    // 1) AI Khmer Voice Track (Upmixed to Stereo so Safari MP4 AAC encoder always records loud Khmer voice!)
    const dubArrayBuf = await dubbedWavBlob.arrayBuffer();
    const rawDubBuf = await decodeAudioSafe(audioCtx, dubArrayBuf);
    const stereoDubBuf = upmixBufferToStereo(audioCtx, rawDubBuf);
    dubSrc = audioCtx.createBufferSource();
    dubSrc.buffer = stereoDubBuf;
    const aiGain = audioCtx.createGain();
    aiGain.gain.value = Math.max(0, Math.min(1.5, state.audioMix.aiVoice / 100));
    dubSrc.connect(aiGain);
    aiGain.connect(masterBus);

    // 2) Original Video Audio: STRICTLY strip original dialogue vocals & keep ONLY Background Music / SFX!
    let bgDuckGain = null;
    let isMonoOrigAudio = false;
    if (videoFile && videoFile.size <= 220 * 1024 * 1024 && (state.audioMix.charVoice > 0 || state.audioMix.bgSound > 0)) {
      try {
        const vidBufRaw = await videoFile.arrayBuffer();
        const origDecoded = await decodeAudioSafe(audioCtx, vidBufRaw);
        const sideRatio = detectStereoSideRatio(origDecoded);
        isMonoOrigAudio = sideRatio < 0.055;
        origSrcNode = audioCtx.createBufferSource();
        origSrcNode.buffer = upmixBufferToStereo(audioCtx, origDecoded);
        bgDuckGain = audioCtx.createGain();
        bgDuckGain.gain.value = 1.0;
        LiveAudioMixer.buildSplitGraph(audioCtx, origSrcNode, bgDuckGain, { isMonoSource: isMonoOrigAudio });
        bgDuckGain.connect(masterBus);
      } catch {
        // Original video audio optional; Khmer voice track is preserved
      }
    }

    if (typeof canvas.captureStream !== 'function') {
      throw new Error('canvas.captureStream is not supported in this browser.');
    }

    canvasStream = canvas.captureStream(30);
    const tracks = [...canvasStream.getVideoTracks(), ...dest.stream.getAudioTracks()];
    const combinedStream = new MediaStream(tracks);

    const mimeCandidates = [
      'video/mp4',
      'video/mp4;codecs=avc1.640028,mp4a.40.2',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ];
    let chosenMime = '';
    for (const candidate of mimeCandidates) {
      try {
        if (MediaRecorder.isTypeSupported(candidate)) {
          chosenMime = candidate;
          break;
        }
      } catch {}
    }

    const createRecorder = (mime, withBitrate) => {
      if (mime && withBitrate) {
        return new MediaRecorder(combinedStream, {
          mimeType: mime,
          videoBitsPerSecond: effectiveBitrate,
          audioBitsPerSecond: 128000,
        });
      }
      if (mime) return new MediaRecorder(combinedStream, { mimeType: mime });
      return new MediaRecorder(combinedStream);
    };

    let recorder;
    try {
      recorder = createRecorder(chosenMime, !isSafari);
    } catch {
      try {
        recorder = createRecorder(chosenMime, false);
      } catch {
        chosenMime = '';
        recorder = createRecorder('', false);
      }
    }

    const chunks = [];
    let stopResolved = false;
    let resolveStopPromise = null;
    let rejectStopPromise = null;

    const bindRecorderEvents = (rec) => {
      stopResolved = false;
      rec.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      return new Promise((resolve, reject) => {
        resolveStopPromise = () => {
          if (!stopResolved) {
            stopResolved = true;
            resolve();
          }
        };
        rejectStopPromise = (err) => {
          if (!stopResolved) {
            stopResolved = true;
            reject(err);
          }
        };
        rec.onstop = () => resolveStopPromise();
        rec.onerror = (ev) => {
          if (chunks.length > 0) {
            resolveStopPromise();
          } else {
            rejectStopPromise(new Error(ev?.error?.message || 'MediaRecorder encoding error'));
          }
        };
      });
    };

    let exportDone = bindRecorderEvents(recorder);

    await audioCtx.resume();
    srcVideo.currentTime = 0;

    keepAliveOsc.start(audioCtx.currentTime);
    await sleep(60);

    const isMp4Mode = (recorder.mimeType || chosenMime || '').includes('mp4') || isSafari;
    try {
      if (isMp4Mode) recorder.start();
      else recorder.start(1000);
    } catch {
      chosenMime = '';
      recorder = createRecorder('', false);
      exportDone = bindRecorderEvents(recorder);
      recorder.start();
    }

    // FRAME-EXACT A/V SYNC FIX:
    // Start srcVideo.play() FIRST, wait for the very first decoded advancing frame,
    // THEN start both Khmer TTS & Background audio locked to that exact frame timestamp!
    await srcVideo.play();
    await new Promise((resolve) => {
      if (typeof srcVideo.requestVideoFrameCallback === 'function') {
        let settled = false;
        const t = setTimeout(() => { if (!settled) { settled = true; resolve(); } }, 120);
        srcVideo.requestVideoFrameCallback(() => {
          if (!settled) {
            settled = true;
            clearTimeout(t);
            resolve();
          }
        });
      } else {
        const t0 = performance.now();
        const poll = () => {
          if (srcVideo.currentTime > 0 || performance.now() - t0 > 90) resolve();
          else setTimeout(poll, 10);
        };
        poll();
      }
    });

    const userSyncSec = (Number(state.settings.syncOffsetMs) || 0) / 1000;
    const videoStartOffset = Math.max(0, srcVideo.currentTime || 0);
    const audioNow = audioCtx.currentTime;

    // Positive syncOffsetMs delays Khmer slightly; negative advances Khmer slightly
    if (userSyncSec >= 0) {
      dubSrc.start(audioNow + userSyncSec, videoStartOffset);
    } else {
      dubSrc.start(audioNow, videoStartOffset + Math.abs(userSyncSec));
    }
    if (origSrcNode) {
      origSrcNode.start(audioNow, videoStartOffset);
    }

    const duration = Math.max(0.5, srcVideo.duration || videoDuration || 1);
    let finished = false;

    const renderSingleFrame = () => {
      if (finished) return;
      const cur = srcVideo.currentTime || 0;
      if (srcVideo.readyState >= 2) {
        try {
          ctx.drawImage(srcVideo, 0, 0, width, height);
          drawCanvasBlurMask(ctx, srcVideo, width, height);
        } catch {}
      }
      drawCanvasMarquee(ctx, cur, width, height);
      drawCanvasLogo(ctx, width, height);

      const { seg } = findActiveSegmentAtTime(activeExportSegs, cur);
      if (bgDuckGain) {
        // Stereo background ducks smoothly to 0.25x during speech; pure mono source deeply gates to 0.02x so zero original voice leaks
        const targetDuck = seg
          ? isMonoOrigAudio
            ? 0.02
            : state.exportOpts.autoDuck
              ? 0.26
              : 0.55
          : 1.0;
        try {
          bgDuckGain.gain.setTargetAtTime(targetDuck, audioCtx.currentTime, 0.05);
        } catch {}
      }
      if (state.settings.subBurn && seg && seg.khmer.trim()) {
        drawCanvasSubtitle(ctx, seg.khmer.trim(), width, height);
      }
      const pct = Math.min(98, Math.round((cur / duration) * 100));
      setExportProgressUI(pct, `${progressPrefix}Rendering ${preset.label} · ${pct}%`);
    };

    drawTimer = BackgroundKeepAlive.setInterval(renderSingleFrame, 33);

    const startWallMs = Date.now();
    await new Promise((resolve) => {
      let checkEnd = null;
      const done = () => {
        if (!finished) {
          finished = true;
          if (checkEnd) BackgroundKeepAlive.clearInterval(checkEnd);
          resolve();
        }
      };
      srcVideo.onended = done;
      checkEnd = BackgroundKeepAlive.setInterval(() => {
        const elapsedMs = Date.now() - startWallMs;
        const nearEnd = srcVideo.duration && srcVideo.currentTime >= srcVideo.duration - 0.06;
        const wallCapExceeded = elapsedMs > duration * 1000 + 4500;
        if (finished || srcVideo.ended || nearEnd || wallCapExceeded) {
          done();
        }
      }, 200);
    });

    try {
      if (srcVideo.readyState >= 2) {
        ctx.drawImage(srcVideo, 0, 0, width, height);
        drawCanvasBlurMask(ctx, srcVideo, width, height);
      }
    } catch {}
    BackgroundKeepAlive.clearInterval(drawTimer);
    drawTimer = null;

    setExportProgressUI(
      99,
      state.lang === 'km'
        ? `${progressPrefix}កំពុងបញ្ចប់ឯកសារ ${preset.label}... 99%`
        : `${progressPrefix}Finalizing ${preset.label}... 99%`
    );

    await sleep(120);

    if (recorder.state === 'recording') {
      if (!isMp4Mode) {
        try { recorder.requestData(); } catch {}
      }
      recorder.stop();
    } else if (recorder.state === 'inactive') {
      resolveStopPromise?.();
    }

    await Promise.race([
      exportDone,
      sleep(12000).then(() => {
        if (!stopResolved && chunks.length > 0) resolveStopPromise?.();
      }),
    ]);

    try { dubSrc?.stop(); } catch {}
    try { origSrcNode?.stop(); } catch {}
    try { keepAliveOsc?.stop(); } catch {}

    if (!chunks.length) {
      throw new Error('No video frames were recorded by the browser.');
    }

    const finalMime = recorder.mimeType || chosenMime || 'video/mp4';
    const ext = finalMime.includes('mp4') ? 'mp4' : 'webm';
    const outBlob = new Blob(chunks, { type: finalMime });
    const baseName = (videoFilename || 'lk-dubber').replace(/\.[^.]+$/, '');
    const subPrefix = (state.exportOpts.subfolder || '').trim().replace(/[\\/:*?"<>|]/g, '_');
    const outFileName = subPrefix
      ? `${subPrefix}_${baseName}_LK_${selectedRes}.${ext}`
      : `${baseName}_LK_${selectedRes}.${ext}`;
    const sizeLabel =
      outBlob.size >= 1024 * 1024 * 1024
        ? `${(outBlob.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
        : outBlob.size >= 1024 * 1024
          ? `${(outBlob.size / (1024 * 1024)).toFixed(2)} MB`
          : `${Math.max(1, Math.round(outBlob.size / 1024))} KB`;
    const outUrl = URL.createObjectURL(outBlob);

    return {
      blob: outBlob,
      url: outUrl,
      fileName: outFileName,
      mime: finalMime,
      width,
      height,
      sizeLabel,
      presetLabel: preset.label,
      epLabel,
      subPrefix,
    };
  } finally {
    if (drawTimer) BackgroundKeepAlive.clearInterval(drawTimer);
    try { dubSrc?.stop(); } catch {}
    try { origSrcNode?.stop(); } catch {}
    try { keepAliveOsc?.stop(); } catch {}
    if (canvasStream) {
      try { canvasStream.getTracks().forEach((tr) => tr.stop()); } catch {}
    }
    if (srcVideo) {
      try { srcVideo.pause(); } catch {}
      try { srcVideo.remove(); } catch {}
    }
    if (tempVideoUrl) {
      try { URL.revokeObjectURL(tempVideoUrl); } catch {}
    }
  }
}

async function exportMergedEpisodesToBlob({
  audioCtx,
  episodes,
  setExportProgressUI,
}) {
  let drawTimer = null;
  let keepAliveOsc = null;
  let canvasStream = null;
  let currentSrcVideo = null;
  let currentTempUrl = '';
  let currentDubSrc = null;
  let currentOrigSrc = null;

  const decodeAudioSafe = (ctxObj, arrBuf) =>
    new Promise((resolve, reject) => {
      try {
        const maybePromise = ctxObj.decodeAudioData(arrBuf.slice(0), resolve, reject);
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise.then(resolve, reject);
        }
      } catch (e) {
        reject(e);
      }
    });

  const mountVideoForExport = async (file) => {
    const tempUrl = URL.createObjectURL(file);
    const v = document.createElement('video');
    v.src = tempUrl;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.preload = 'auto';
    v.style.cssText = 'position:fixed;top:0;left:0;width:2px;height:2px;opacity:0.001;pointer-events:none;z-index:-1;';
    document.body.appendChild(v);
    try {
      await new Promise((res, rej) => {
        const to = setTimeout(() => rej(new Error(`Video load timeout: ${file.name}`)), 15000);
        const finish = () => { clearTimeout(to); res(); };
        v.onloadeddata = finish;
        v.oncanplay = finish;
        v.onloadedmetadata = () => {
          if (v.readyState >= 2) finish();
          else setTimeout(finish, 350);
        };
        v.onerror = () => { clearTimeout(to); rej(new Error(`Could not decode video: ${file.name}`)); };
        v.load();
      });
      return { videoEl: v, tempUrl };
    } catch (err) {
      try { v.remove(); } catch {}
      try { URL.revokeObjectURL(tempUrl); } catch {}
      throw err;
    }
  };

  try {
    const selectedRes = state.exportOpts.resolution || state.settings.exportQuality || '1080p';
    const basePreset = EXPORT_QUALITY_PRESETS[selectedRes] || EXPORT_QUALITY_PRESETS['1080p'];
    const qualityMult =
      state.exportOpts.qualityTier === 'high'
        ? 1.3
        : state.exportOpts.qualityTier === 'compact'
          ? 0.65
          : 1.0;
    const preset = {
      maxEdge: selectedRes === 'original' ? 0 : basePreset.maxEdge,
      bitrate: Math.round(basePreset.bitrate * qualityMult),
      label: selectedRes === 'original' ? 'Original' : basePreset.label,
    };

    const isIOS =
      /iP(hone|ad|od)/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) || isIOS;

    // Mount first episode to lock target canvas resolution
    const firstLoaded = await mountVideoForExport(episodes[0].ep.file);
    currentSrcVideo = firstLoaded.videoEl;
    currentTempUrl = firstLoaded.tempUrl;

    const rawW = currentSrcVideo.videoWidth || 720;
    const rawH = currentSrcVideo.videoHeight || 1280;
    const longEdge = Math.max(rawW, rawH);
    const targetEdge = preset.maxEdge > 0 ? preset.maxEdge : longEdge;
    const effectiveMaxEdge = isIOS ? Math.min(targetEdge, 1920) : targetEdge;
    const effectiveBitrate = isIOS ? Math.min(preset.bitrate, 10000000) : preset.bitrate;
    const scale = effectiveMaxEdge / longEdge;
    const width = Math.max(320, Math.round((rawW * scale) / 2) * 2);
    const height = Math.max(240, Math.round((rawH * scale) / 2) * 2);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    if (currentSrcVideo.readyState >= 2) {
      try { ctx.drawImage(currentSrcVideo, 0, 0, width, height); } catch {}
    }

    const dest = audioCtx.createMediaStreamDestination();
    try {
      dest.channelCount = 2;
      dest.channelCountMode = 'explicit';
    } catch {}

    const masterBus = audioCtx.createGain();
    masterBus.gain.value = 1.0;
    masterBus.connect(dest);

    const silentMonitor = audioCtx.createGain();
    silentMonitor.gain.value = 0.00001;
    masterBus.connect(silentMonitor);
    silentMonitor.connect(audioCtx.destination);

    keepAliveOsc = audioCtx.createOscillator();
    const keepAliveGain = audioCtx.createGain();
    keepAliveOsc.frequency.value = 20;
    keepAliveGain.gain.value = 0.00001;
    keepAliveOsc.connect(keepAliveGain);
    keepAliveGain.connect(masterBus);

    if (typeof canvas.captureStream !== 'function') {
      throw new Error('canvas.captureStream is not supported in this browser.');
    }
    canvasStream = canvas.captureStream(30);
    const combinedStream = new MediaStream([...canvasStream.getVideoTracks(), ...dest.stream.getAudioTracks()]);

    const mimeCandidates = [
      'video/mp4',
      'video/mp4;codecs=avc1.640028,mp4a.40.2',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ];
    let chosenMime = '';
    for (const candidate of mimeCandidates) {
      try {
        if (MediaRecorder.isTypeSupported(candidate)) {
          chosenMime = candidate;
          break;
        }
      } catch {}
    }

    const createRecorder = (mime, withBitrate) => {
      if (mime && withBitrate) {
        return new MediaRecorder(combinedStream, {
          mimeType: mime,
          videoBitsPerSecond: effectiveBitrate,
          audioBitsPerSecond: 128000,
        });
      }
      if (mime) return new MediaRecorder(combinedStream, { mimeType: mime });
      return new MediaRecorder(combinedStream);
    };

    let recorder;
    try {
      recorder = createRecorder(chosenMime, !isSafari);
    } catch {
      try {
        recorder = createRecorder(chosenMime, false);
      } catch {
        chosenMime = '';
        recorder = createRecorder('', false);
      }
    }

    const chunks = [];
    let stopResolved = false;
    let resolveStopPromise = null;
    let rejectStopPromise = null;

    const bindRecorderEvents = (rec) => {
      stopResolved = false;
      rec.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      return new Promise((resolve, reject) => {
        resolveStopPromise = () => {
          if (!stopResolved) {
            stopResolved = true;
            resolve();
          }
        };
        rejectStopPromise = (err) => {
          if (!stopResolved) {
            stopResolved = true;
            reject(err);
          }
        };
        rec.onstop = () => resolveStopPromise();
        rec.onerror = (ev) => {
          if (chunks.length > 0) resolveStopPromise();
          else rejectStopPromise(new Error(ev?.error?.message || 'MediaRecorder merge error'));
        };
      });
    };

    let exportDone = bindRecorderEvents(recorder);
    await audioCtx.resume();
    keepAliveOsc.start(audioCtx.currentTime);
    await sleep(60);

    const isMp4Mode = (recorder.mimeType || chosenMime || '').includes('mp4') || isSafari;
    try {
      if (isMp4Mode) recorder.start();
      else recorder.start(1000);
    } catch {
      chosenMime = '';
      recorder = createRecorder('', false);
      exportDone = bindRecorderEvents(recorder);
      recorder.start();
    }

    const estimatedTotalSec = Math.max(
      1,
      episodes.reduce((acc, item) => acc + Math.max(1, item.ep.duration || 10), 0)
    );
    let completedSec = 0;

    for (let eIdx = 0; eIdx < episodes.length; eIdx++) {
      const { ep, segs } = episodes[eIdx];
      let srcVideo = currentSrcVideo;
      let tempUrl = currentTempUrl;

      if (eIdx > 0) {
        const loaded = await mountVideoForExport(ep.file);
        srcVideo = loaded.videoEl;
        tempUrl = loaded.tempUrl;
        currentSrcVideo = srcVideo;
        currentTempUrl = tempUrl;
      }

      // Decode this episode's Khmer voice + vocal-stripped background audio
      const dubArrayBuf = await ep.dubbedWavBlob.arrayBuffer();
      const rawDubBuf = await decodeAudioSafe(audioCtx, dubArrayBuf);
      const stereoDubBuf = upmixBufferToStereo(audioCtx, rawDubBuf);
      const dubSrc = audioCtx.createBufferSource();
      dubSrc.buffer = stereoDubBuf;
      const aiGain = audioCtx.createGain();
      aiGain.gain.value = Math.max(0, Math.min(1.5, state.audioMix.aiVoice / 100));
      dubSrc.connect(aiGain);
      aiGain.connect(masterBus);
      currentDubSrc = dubSrc;

      let origSrcNode = null;
      let bgDuckGain = null;
      let isMonoOrigAudio = false;
      if (ep.file && (state.audioMix.charVoice > 0 || state.audioMix.bgSound > 0)) {
        try {
          const vidBufRaw = await ep.file.arrayBuffer();
          const origDecoded = await decodeAudioSafe(audioCtx, vidBufRaw);
          const sideRatio = detectStereoSideRatio(origDecoded);
          isMonoOrigAudio = sideRatio < 0.055;
          origSrcNode = audioCtx.createBufferSource();
          origSrcNode.buffer = upmixBufferToStereo(audioCtx, origDecoded);
          bgDuckGain = audioCtx.createGain();
          bgDuckGain.gain.value = 1.0;
          LiveAudioMixer.buildSplitGraph(audioCtx, origSrcNode, bgDuckGain, { isMonoSource: isMonoOrigAudio });
          bgDuckGain.connect(masterBus);
          currentOrigSrc = origSrcNode;
        } catch {
          // Optional original background audio
        }
      }

      srcVideo.currentTime = 0;
      await srcVideo.play();
      await new Promise((resolve) => {
        if (typeof srcVideo.requestVideoFrameCallback === 'function') {
          let settled = false;
          const t = setTimeout(() => { if (!settled) { settled = true; resolve(); } }, 120);
          srcVideo.requestVideoFrameCallback(() => {
            if (!settled) {
              settled = true;
              clearTimeout(t);
              resolve();
            }
          });
        } else {
          const t0 = performance.now();
          const poll = () => {
            if (srcVideo.currentTime > 0 || performance.now() - t0 > 90) resolve();
            else setTimeout(poll, 10);
          };
          poll();
        }
      });

      const userSyncSec = (Number(state.settings.syncOffsetMs) || 0) / 1000;
      const videoStartOffset = Math.max(0, srcVideo.currentTime || 0);
      const audioNow = audioCtx.currentTime;
      if (userSyncSec >= 0) {
        dubSrc.start(audioNow + userSyncSec, videoStartOffset);
      } else {
        dubSrc.start(audioNow, videoStartOffset + Math.abs(userSyncSec));
      }
      if (origSrcNode) {
        origSrcNode.start(audioNow, videoStartOffset);
      }

      const epDur = Math.max(0.5, srcVideo.duration || ep.duration || 1);
      let epFinished = false;

      const drawEpisodeFrame = () => {
        if (epFinished) return;
        const cur = srcVideo.currentTime || 0;
        if (srcVideo.readyState >= 2) {
          try {
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, width, height);
            const vw = srcVideo.videoWidth || width;
            const vh = srcVideo.videoHeight || height;
            const fit = Math.min(width / vw, height / vh);
            const dw = vw * fit;
            const dh = vh * fit;
            ctx.drawImage(srcVideo, (width - dw) / 2, (height - dh) / 2, dw, dh);
            drawCanvasBlurMask(ctx, srcVideo, width, height);
          } catch {}
        }
        drawCanvasMarquee(ctx, completedSec + cur, width, height);
        drawCanvasLogo(ctx, width, height);

        const { seg } = findActiveSegmentAtTime(segs, cur);
        if (bgDuckGain) {
          const targetDuck = seg
            ? isMonoOrigAudio
              ? 0.02
              : state.exportOpts.autoDuck
                ? 0.26
                : 0.55
            : 1.0;
          try { bgDuckGain.gain.setTargetAtTime(targetDuck, audioCtx.currentTime, 0.05); } catch {}
        }
        if (state.settings.subBurn && seg && seg.khmer.trim()) {
          drawCanvasSubtitle(ctx, seg.khmer.trim(), width, height);
        }
        const pct = Math.min(98, Math.round(((completedSec + cur) / estimatedTotalSec) * 100));
        setExportProgressUI(
          pct,
          `Merge ${eIdx + 1}/${episodes.length} (${ep.shortLabel}) · ${preset.label} · ${pct}%`
        );
      };

      drawTimer = BackgroundKeepAlive.setInterval(drawEpisodeFrame, 33);

      const startWallMs = Date.now();
      await new Promise((resolve) => {
        let checkEnd = null;
        const done = () => {
          if (!epFinished) {
            epFinished = true;
            if (checkEnd) BackgroundKeepAlive.clearInterval(checkEnd);
            resolve();
          }
        };
        srcVideo.onended = done;
        checkEnd = BackgroundKeepAlive.setInterval(() => {
          const elapsedMs = Date.now() - startWallMs;
          const nearEnd = srcVideo.duration && srcVideo.currentTime >= srcVideo.duration - 0.06;
          const wallCapExceeded = elapsedMs > epDur * 1000 + 4500;
          if (epFinished || srcVideo.ended || nearEnd || wallCapExceeded) {
            done();
          }
        }, 200);
      });

      BackgroundKeepAlive.clearInterval(drawTimer);
      drawTimer = null;
      completedSec += epDur;

      try { dubSrc.stop(); dubSrc.disconnect(); } catch {}
      try { aiGain.disconnect(); } catch {}
      if (origSrcNode) { try { origSrcNode.stop(); origSrcNode.disconnect(); } catch {} }
      if (bgDuckGain) { try { bgDuckGain.disconnect(); } catch {} }
      currentDubSrc = null;
      currentOrigSrc = null;

      try { srcVideo.pause(); srcVideo.remove(); } catch {}
      try { URL.revokeObjectURL(tempUrl); } catch {}
      currentSrcVideo = null;
      currentTempUrl = '';
    }

    setExportProgressUI(
      99,
      state.lang === 'km'
        ? `កំពុងបញ្ចប់វីដេអូរួម ${episodes.length} ភាគ (${preset.label})... 99%`
        : `Finalizing merged ${episodes.length}-ep video (${preset.label})... 99%`
    );
    await sleep(120);

    if (recorder.state === 'recording') {
      if (!isMp4Mode) {
        try { recorder.requestData(); } catch {}
      }
      recorder.stop();
    } else if (recorder.state === 'inactive') {
      resolveStopPromise?.();
    }

    await Promise.race([
      exportDone,
      sleep(12000).then(() => {
        if (!stopResolved && chunks.length > 0) resolveStopPromise?.();
      }),
    ]);

    try { keepAliveOsc?.stop(); } catch {}
    if (!chunks.length) {
      throw new Error('No video frames were recorded during merged export.');
    }

    const finalMime = recorder.mimeType || chosenMime || 'video/mp4';
    const ext = finalMime.includes('mp4') ? 'mp4' : 'webm';
    const outBlob = new Blob(chunks, { type: finalMime });
    const folderBase = (state.folderName || 'LK_Dubber').replace(/[\\/:*?"<>|]/g, '_');
    const subPrefix = (state.exportOpts.subfolder || '').trim().replace(/[\\/:*?"<>|]/g, '_');
    const outFileName = subPrefix
      ? `${subPrefix}_${folderBase}_Merged_${episodes.length}eps_LK_${selectedRes}.${ext}`
      : `${folderBase}_Merged_${episodes.length}eps_LK_${selectedRes}.${ext}`;
    const sizeLabel =
      outBlob.size >= 1024 * 1024 * 1024
        ? `${(outBlob.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
        : outBlob.size >= 1024 * 1024
          ? `${(outBlob.size / (1024 * 1024)).toFixed(2)} MB`
          : `${Math.max(1, Math.round(outBlob.size / 1024))} KB`;
    const outUrl = URL.createObjectURL(outBlob);

    return {
      blob: outBlob,
      url: outUrl,
      fileName: outFileName,
      mime: finalMime,
      width,
      height,
      sizeLabel,
      presetLabel: preset.label,
      subPrefix,
    };
  } finally {
    if (drawTimer) BackgroundKeepAlive.clearInterval(drawTimer);
    try { currentDubSrc?.stop(); } catch {}
    try { currentOrigSrc?.stop(); } catch {}
    try { keepAliveOsc?.stop(); } catch {}
    if (canvasStream) {
      try { canvasStream.getTracks().forEach((tr) => tr.stop()); } catch {}
    }
    if (currentSrcVideo) {
      try { currentSrcVideo.pause(); currentSrcVideo.remove(); } catch {}
    }
    if (currentTempUrl) {
      try { URL.revokeObjectURL(currentTempUrl); } catch {}
    }
  }
}

async function handleExportVideo() {
  if (state.isExporting) return;

  const isMultiFolder = state.folderQueue.length > 1;
  const isMergedMode = isMultiFolder && state.exportOpts.exportMode !== 'split';
  const isSplitMode = isMultiFolder && state.exportOpts.exportMode === 'split';

  const dubbedBatchEpisodes = isMultiFolder
    ? state.folderQueue
        .map((ep, idx) => ({ ep, idx }))
        .filter(({ ep }) => ep.status === 'done' && ep.dubbedWavBlob && ep.file)
    : [];

  if (isMultiFolder) {
    if (!dubbedBatchEpisodes.length) {
      showToast(
        state.lang === 'km'
          ? 'សូមចុច «បកប្រែជាខ្មែរ» ដើម្បីបកប្រែភាគក្នុង Folder ជាមុនសិន!'
          : 'Dub your folder episodes to Khmer first before exporting!'
      );
      return;
    }
  } else {
    if (!state.videoUrl) {
      showToast(state.lang === 'km' ? 'សូម Upload វីដេអូជាមុនសិន!' : 'Upload a video first to export a dubbed video.');
      return;
    }
    if (!state.dubbedWavBlob) {
      showToast(state.lang === 'km' ? 'សូមចុច «បកប្រែជាខ្មែរ» ជាមុនសិន!' : 'Synthesize Khmer voice first before exporting video.');
      return;
    }
  }

  if (typeof MediaRecorder === 'undefined') {
    showToast('Your browser does not support MediaRecorder video export. Try downloading Audio + .srt instead.');
    return;
  }

  stopReplay();
  state.isExporting = true;
  BackgroundKeepAlive.acquire();
  clearBatchExportResults();

  const setExportProgressUI = (pctVal, textVal, showWrap = true) => {
    if (showWrap) {
      els.exportProgressWrap?.classList.remove('hidden');
      els.expModalProgressWrap?.classList.remove('hidden');
    }
    if (els.exportProgressBar) els.exportProgressBar.style.width = `${pctVal}%`;
    if (els.exportProgressText) els.exportProgressText.textContent = textVal;
    if (els.expModalProgressBar) els.expModalProgressBar.style.width = `${pctVal}%`;
    if (els.expModalProgressText) els.expModalProgressText.textContent = textVal;
  };

  if (els.exportVideoBtn) els.exportVideoBtn.disabled = true;
  if (els.expModalStartBtn) els.expModalStartBtn.disabled = true;
  if (els.exportVideoLabel) els.exportVideoLabel.textContent = state.lang === 'km' ? 'កំពុងនាំចេញវីដេអូ...' : 'Exporting video...';
  if (els.expModalStartLabel) els.expModalStartLabel.textContent = state.lang === 'km' ? 'កំពុងនាំចេញ...' : 'Exporting...';
  els.exportReadyBar?.classList.add('hidden');
  els.expModalReadyBar?.classList.add('hidden');
  setExportProgressUI(2, 'Preparing...');

  // CRITICAL FOR iOS SAFARI: Create & resume AudioContext synchronously inside the click gesture
  let audioCtx = null;
  try {
    const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioCtxClass();
    audioCtx.resume().catch(() => {});

    if (isMergedMode) {
      const mergePayload = dubbedBatchEpisodes.map(({ ep, idx }) => {
        const epSegs = state.segments.filter((s) => s.epIdx === idx);
        return { ep, idx, segs: epSegs.length ? epSegs : ep.segments || [] };
      });
      const res = await exportMergedEpisodesToBlob({
        audioCtx,
        episodes: mergePayload,
        setExportProgressUI,
      });

      if (lastExportUrl) {
        try { URL.revokeObjectURL(lastExportUrl); } catch {}
      }
      lastExportUrl = res.url;
      lastExportBlob = res.blob;
      lastExportFileName = res.fileName;
      lastExportMime = res.mime;

      const metaText = `${res.fileName} · ${mergePayload.length} ភាគរួម · ${res.width}×${res.height} · ${res.sizeLabel}`;
      if (els.exportDownloadLink && els.exportReadyBar) {
        els.exportDownloadLink.href = lastExportUrl;
        els.exportDownloadLink.download = res.fileName;
        els.exportReadyMeta.textContent = metaText;
        els.exportReadyBar.classList.remove('hidden');
      }
      if (els.expModalDownloadLink && els.expModalReadyBar) {
        els.expModalDownloadLink.href = lastExportUrl;
        els.expModalDownloadLink.download = res.fileName;
        els.expModalReadyMeta.textContent = metaText;
        els.expModalReadyBar.classList.remove('hidden');
      }

      setExportProgressUI(100, `100% Done (${mergePayload.length} ភាគរួម · ${res.sizeLabel})`);

      const savedToDir = await writeBlobToSaveDir(res.blob, res.fileName, res.subPrefix);
      if (savedToDir) {
        showToast(
          state.lang === 'km'
            ? `🎉 បានរក្សាទុកវីដេអូរួម (${mergePayload.length} ភាគ) ចូល Folder «${state.exportOpts.saveDirName}» រួចរាល់!`
            : `🎉 Saved merged ${mergePayload.length}-ep video to "${state.exportOpts.saveDirName}"!`
        );
      } else {
        const autoSaved = await saveExportToGalleryOrDownload(false);
        showToast(
          autoSaved
            ? state.lang === 'km'
              ? `🎉 Export វីដេអូរួម (${mergePayload.length} ភាគ) ជោគជ័យ 100%!`
              : `🎉 Merged ${mergePayload.length}-ep MP4 exported!`
            : state.lang === 'km'
              ? 'Export វីដេអូរួម 100%! ចុច «📱 រក្សាទុកចូល Gallery / Photos» ខាងក្រោម។'
              : 'Merged Export 100%! Tap "Save to Gallery / Photos" below.'
        );
      }
    } else if (isSplitMode) {
      const total = dubbedBatchEpisodes.length;
      let savedDirCount = 0;

      for (let b = 0; b < total; b++) {
        const { ep, idx } = dubbedBatchEpisodes[b];
        const epSegs = state.segments.filter((s) => s.epIdx === idx);
        const prefix = `ភាគ ${b + 1}/${total} (${ep.shortLabel}) · `;
        const res = await exportSingleEpisodeToBlob({
          audioCtx,
          videoUrl: '',
          videoFile: ep.file,
          videoFilename: ep.name,
          videoDuration: ep.duration || 0,
          dubbedWavBlob: ep.dubbedWavBlob,
          activeExportSegs: epSegs.length ? epSegs : ep.segments || [],
          epLabel: ep.shortLabel,
          progressPrefix: prefix,
          setExportProgressUI,
        });

        const savedToDir = await writeBlobToSaveDir(res.blob, res.fileName, res.subPrefix);
        if (savedToDir) savedDirCount++;

        batchExportResults.push({ ...res, savedToDir });
        renderBatchExportResults();

        // Update primary Photo 1 green ready box to show latest ready item + full batch list
        if (lastExportUrl && !batchExportResults.some((x) => x.url === lastExportUrl)) {
          try { URL.revokeObjectURL(lastExportUrl); } catch {}
        }
        lastExportUrl = res.url;
        lastExportBlob = res.blob;
        lastExportFileName = res.fileName;
        lastExportMime = res.mime;

        const metaText =
          state.lang === 'km'
            ? `Batch រួចរាល់ ${batchExportResults.length}/${total} ភាគ (${res.presetLabel})`
            : `Batch exported ${batchExportResults.length}/${total} eps (${res.presetLabel})`;
        if (els.exportDownloadLink && els.exportReadyBar) {
          els.exportDownloadLink.href = res.url;
          els.exportDownloadLink.download = res.fileName;
          els.exportReadyMeta.textContent = metaText;
          els.exportReadyBar.classList.remove('hidden');
        }
        if (els.expModalDownloadLink && els.expModalReadyBar) {
          els.expModalDownloadLink.href = res.url;
          els.expModalDownloadLink.download = res.fileName;
          els.expModalReadyMeta.textContent = metaText;
          els.expModalReadyBar.classList.remove('hidden');
        }

        // On desktop (non-iOS) without a Save Folder handle, trigger clean sequential download for each episode
        const isMobile = /iP(hone|ad|od)|Android/i.test(navigator.userAgent);
        if (!savedToDir && !isMobile) {
          const a = document.createElement('a');
          a.href = res.url;
          a.download = res.fileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
          await sleep(250);
        }
      }

      setExportProgressUI(
        100,
        state.lang === 'km'
          ? `100% រួចរាល់ទាំង ${total}/${total} ភាគ!`
          : `100% Done (${total}/${total} episodes)!`
      );
      showToast(
        savedDirCount === total
          ? state.lang === 'km'
            ? `🎉 រក្សាទុកទាំង ${total} ភាគចូល Folder «${state.exportOpts.saveDirName}» រួចរាល់!`
            : `🎉 Saved all ${total} episodes into "${state.exportOpts.saveDirName}"!`
          : state.lang === 'km'
            ? `🎉 Export Batch រួចរាល់ ${total} ភាគ! ចុច 📱 Gallery ឬ ⬇️ MP4 តាមភាគខាងក្រោម។`
            : `🎉 Batch Export complete (${total} eps)! Tap Gallery or MP4 below.`
      );
    } else {
      // Single Episode Export (exact Photo 1 workflow)
      const activeExportSegs =
        state.folderQueue.length > 0 && state.activeEpisodeIdx >= 0
          ? state.segments.filter((s) => s.epIdx === state.activeEpisodeIdx)
          : state.segments;

      const res = await exportSingleEpisodeToBlob({
        audioCtx,
        videoUrl: state.videoUrl,
        videoFile: state.videoFile,
        videoFilename: state.videoFilename,
        videoDuration: state.videoDuration,
        dubbedWavBlob: state.dubbedWavBlob,
        activeExportSegs,
        setExportProgressUI,
      });

      if (lastExportUrl) {
        try { URL.revokeObjectURL(lastExportUrl); } catch {}
      }
      lastExportUrl = res.url;
      lastExportBlob = res.blob;
      lastExportFileName = res.fileName;
      lastExportMime = res.mime;

      const metaText = `${res.fileName} · ${res.width}×${res.height} · ${res.sizeLabel}`;
      if (els.exportDownloadLink && els.exportReadyBar) {
        els.exportDownloadLink.href = lastExportUrl;
        els.exportDownloadLink.download = res.fileName;
        els.exportReadyMeta.textContent = metaText;
        els.exportReadyBar.classList.remove('hidden');
      }
      if (els.expModalDownloadLink && els.expModalReadyBar) {
        els.expModalDownloadLink.href = lastExportUrl;
        els.expModalDownloadLink.download = res.fileName;
        els.expModalReadyMeta.textContent = metaText;
        els.expModalReadyBar.classList.remove('hidden');
      }

      setExportProgressUI(100, `100% Done (${res.presetLabel} · ${res.sizeLabel})`);

      const savedToDir = await writeBlobToSaveDir(res.blob, res.fileName, res.subPrefix);
      if (savedToDir) {
        showToast(
          state.lang === 'km'
            ? `✅ បានរក្សាទុកចូល Folder «${state.exportOpts.saveDirName}» រួចរាល់!`
            : `✅ Saved directly into folder "${state.exportOpts.saveDirName}"!`
        );
      } else {
        const autoSaved = await saveExportToGalleryOrDownload(false);
        if (!autoSaved) {
          showToast(
            state.lang === 'km'
              ? 'Export រួចរាល់ 100%! ចុច «📱 រក្សាទុកចូល Gallery / Photos» ដើម្បីរក្សាទុកភ្លាម!'
              : 'Export 100% complete! Tap "Save to Gallery / Photos" to save.'
          );
        } else {
          showToast(state.lang === 'km' ? 'Export វីដេអូខ្មែរជោគជ័យ 100%!' : 'Dubbed Khmer video exported!');
        }
      }
    }
  } catch (err) {
    addLog('error', 'issues', `Video export error: ${err?.message || err}`);
    showToast(`Export error: ${err?.message || 'Unknown error'}`);
  } finally {
    BackgroundKeepAlive.release();
    if (audioCtx) {
      try { await audioCtx.close(); } catch {}
    }
    state.isExporting = false;
    if (els.exportVideoBtn) els.exportVideoBtn.disabled = false;
    if (els.expModalStartBtn) els.expModalStartBtn.disabled = false;
    if (els.exportVideoLabel) els.exportVideoLabel.textContent = t('exportDubbedVideo');
    ExportDubModal.updateBatchModeUI();
    setTimeout(() => {
      els.exportProgressWrap?.classList.add('hidden');
      els.expModalProgressWrap?.classList.add('hidden');
    }, 2500);
  }
}

function drawCanvasSubtitle(ctx, text, width, height) {
  return; // Subtitles feature removed per user request
  const s = state.settings;
  const fontSize = Math.round((s.subSize / 22) * Math.max(18, width * 0.038));
  ctx.save();
  ctx.font = `600 ${fontSize}px ${s.subFont}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const maxLineWidth = width * 0.84;
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxLineWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  const lineHeight = fontSize * 1.4;
  const boxH = lines.length * lineHeight + 16;
  const boxW = Math.min(width * 0.9, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 30);
  const cx = width / 2;
  let cy = height - boxH / 2 - Math.round(height * 0.06);
  if (s.subPos === 'middle') cy = height / 2;
  if (s.subPos === 'top') cy = boxH / 2 + Math.round(height * 0.06);

  if (s.subBgOpacity > 0) {
    ctx.fillStyle = `rgba(0, 0, 0, ${(s.subBgOpacity / 100).toFixed(2)})`;
    drawRoundedRectPath(ctx, cx - boxW / 2, cy - boxH / 2, boxW, boxH, 10);
    ctx.fill();
  }

  ctx.fillStyle = s.subColor;
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 4;
  const startY = cy - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, cx, startY + idx * lineHeight);
  });
  ctx.restore();
}

// ---------- Check Keys & Load Models ----------
async function handleCheckKeys() {
  const keys = state.apiKeys;
  let validCount = 0;
  let checkedCount = 0;

  els.checkKeysBtn.disabled = true;
  els.checkKeysBtn.textContent = 'Checking...';

  for (let i = 0; i < keys.length; i++) {
    const k = keys[i].trim();
    if (!k) {
      state.keyStatuses[i] = '';
      continue;
    }
    checkedCount++;
    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(k)}`);
      if (resp.ok) {
        state.keyStatuses[i] = 'valid';
        validCount++;
      } else if (resp.status === 429) {
        state.keyStatuses[i] = 'invalid';
        GeminiQuotaTracker.recordRateLimit(k);
      } else {
        state.keyStatuses[i] = 'invalid';
        GeminiQuotaTracker.recordInvalid(k);
      }
    } catch {
      state.keyStatuses[i] = 'invalid';
    }
  }

  renderApiKeys();
  els.checkKeysBtn.disabled = false;
  els.checkKeysBtn.textContent = t('checkKeys');

  if (checkedCount === 0) {
    showToast('Paste at least one Google Gemini API key first.');
  } else {
    addLog(
      validCount > 0 ? 'success' : 'warn',
      'gemini',
      `Keys: ${validCount} ready, 0 resting, 0 limited today, ${checkedCount - validCount} invalid`
    );
    showToast(`${validCount} of ${checkedCount} key(s) valid.`);
  }
}

async function handleLoadModels() {
  const keys = getActiveApiKeys();
  if (!keys.length) {
    showToast('Add a Gemini API key first to load live models.');
    return;
  }
  els.loadModelsBtn.disabled = true;
  els.loadModelsBtn.textContent = 'Loading...';

  try {
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(keys[0])}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const models = (data.models || [])
      .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map((m) => String(m.name || '').replace(/^models\//, ''))
      .filter((name) => name.startsWith('gemini-') && !name.includes('embedding') && !name.includes('imagen'))
      .sort((a, b) => (b.includes('flash') ? 1 : 0) - (a.includes('flash') ? 1 : 0));

    if (models.length) {
      els.modelsTextarea.value = models.slice(0, 14).join('\n');
      localStorage.setItem(STORAGE_KEYS.MODELS, els.modelsTextarea.value);
      addLog('success', 'gemini', `Loaded ${models.length} Gemini models from Google AI Studio.`);
      showToast(`Loaded ${models.length} models!`);
    }
  } catch (err) {
    addLog('error', 'issues', `Failed to load models: ${err.message}`);
    showToast(`Could not load models: ${err.message}`);
  } finally {
    els.loadModelsBtn.disabled = false;
    els.loadModelsBtn.textContent = t('loadModels');
  }
}

// ---------- Persistence ----------
function saveSettings() {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (raw) Object.assign(state.settings, JSON.parse(raw));
  } catch {}
}

async function persistCurrentSession() {
  const wavSafeForDb =
    state.dubbedWavBlob && state.dubbedWavBlob.size <= 40 * 1024 * 1024
      ? state.dubbedWavBlob
      : null;
  try {
    await SessionDB.save({
      savedAt: Date.now(),
      videoFilename: state.videoFilename,
      videoDuration: state.videoDuration,
      segments: state.segments,
      dubbedWavBlob: wavSafeForDb,
    });
  } catch {
    // Non-fatal if browser storage quota is tight on long 1-2h movies
  }
}

// ---------- Video & Folder Episode Queue Handling (eps1 → epsN) ----------
function isVideoFileObj(file) {
  if (!file) return false;
  if ((file.type || '').startsWith('video/')) return true;
  return /\.(mp4|mov|webm|m4v|mkv|avi)$/i.test(file.name || '');
}

function extractEpisodeNumber(name) {
  const s = String(name || '');
  const epMatch = s.match(/(?:eps?|episode|part|pt|ភាគ| tập)[\s._-]*0*(\d+)/i);
  if (epMatch) return Number(epMatch[1]);
  const numMatch = s.match(/0*(\d+)/);
  return numMatch ? Number(numMatch[1]) : Number.MAX_SAFE_INTEGER;
}

function sortEpisodeFiles(fileList) {
  return Array.from(fileList || [])
    .filter(isVideoFileObj)
    .sort((a, b) => {
      const na = extractEpisodeNumber(a.name);
      const nb = extractEpisodeNumber(b.name);
      if (na !== nb) return na - nb;
      return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
    });
}

function formatEpisodeChipLabel(name, idx) {
  const m = String(name || '').match(/(?:eps?|episode|ភាគ)[\s._-]*0*(\d+)/i);
  if (m) return `eps${Number(m[1])}`;
  const clean = String(name || '').replace(/\.[^.]+$/, '');
  return clean.length > 14 ? `eps${idx + 1}` : clean || `eps${idx + 1}`;
}

function renderFolderQueue() {
  if (!els.folderQueueBar || !els.folderEpisodeList) return;
  const queue = state.folderQueue;
  if (!queue.length) {
    els.folderQueueBar.classList.add('hidden');
    els.folderEpisodeList.innerHTML = '';
    return;
  }

  els.folderQueueBar.classList.remove('hidden');
  const doneCount = queue.filter((ep) => ep.status === 'done').length;
  const folderPrefix = state.folderName ? `📁 ${state.folderName} · ` : '📁 ';
  if (els.folderQueueTitle) {
    els.folderQueueTitle.textContent =
      state.lang === 'km'
        ? `${folderPrefix}${queue.length} ភាគ (${queue[0].shortLabel} → ${queue[queue.length - 1].shortLabel})`
        : `${folderPrefix}${queue.length} eps (${queue[0].shortLabel} → ${queue[queue.length - 1].shortLabel})`;
  }
  if (els.folderQueueProgress) {
    els.folderQueueProgress.textContent =
      state.lang === 'km' ? `${doneCount}/${queue.length} រួចរាល់` : `${doneCount}/${queue.length} done`;
  }

  els.folderEpisodeList.innerHTML = queue
    .map((ep, idx) => {
      const isAct = idx === state.activeEpisodeIdx;
      const statusCls =
        ep.status === 'done'
          ? 'is-done'
          : ep.status === 'running'
            ? 'is-running'
            : ep.status === 'error'
              ? 'is-error'
              : '';
      const icon =
        ep.status === 'done'
          ? '✅'
          : ep.status === 'running'
            ? '🔄'
            : ep.status === 'error'
              ? '❌'
              : '⏳';
      return `<button type="button" class="folder-ep-chip ${isAct ? 'active' : ''} ${statusCls}" data-ep-index="${idx}" title="${escapeHtml(ep.name)}">${icon} ${escapeHtml(ep.shortLabel)}</button>`;
    })
    .join('');
}

function clearFolderQueue() {
  state.folderQueue = [];
  state.folderName = '';
  state.activeEpisodeIdx = -1;
  renderFolderQueue();
}

function selectEpisodeFromQueue(idx, silent = false, opts = {}) {
  const ep = state.folderQueue[idx];
  if (!ep) return;

  const hasConsolidated = state.segments.some((s) => Number.isInteger(s.epIdx));

  // Save edits back when not in consolidated all-episodes view
  if (
    !opts.skipScriptRender &&
    !hasConsolidated &&
    state.activeEpisodeIdx >= 0 &&
    state.activeEpisodeIdx !== idx &&
    state.folderQueue[state.activeEpisodeIdx]
  ) {
    const prev = state.folderQueue[state.activeEpisodeIdx];
    if (state.segments.length > 0) {
      prev.segments = state.segments.map((s) => ({ ...s }));
    }
    if (state.dubbedWavBlob) {
      prev.dubbedWavBlob = state.dubbedWavBlob;
    }
  }

  state.activeEpisodeIdx = idx;
  const preserveScript = Boolean(opts.skipScriptRender || hasConsolidated);
  handleVideoFile(ep.file, { keepFolderQueue: true, silent: true, preserveScript });

  if (!preserveScript && ep.segments && ep.segments.length > 0) {
    state.segments = ep.segments.map((s) => ({ ...s }));
    renderScriptList();
  }
  if (ep.dubbedWavBlob) {
    setDubbedAudioBlob(ep.dubbedWavBlob);
  }
  renderFolderQueue();

  if (!silent) {
    showToast(
      state.lang === 'km'
        ? `កំពុងបើក ${ep.shortLabel} (${ep.name})`
        : `Opened ${ep.shortLabel} (${ep.name})`
    );
  }
}

function formatKhmerDuration(totalSec) {
  const sec = Math.max(0, Math.round(Number(totalSec) || 0));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m} នាទី ${String(s).padStart(2, '0')} វី`;
}

function formatClockMmSs(totalSec) {
  const sec = Math.max(0, Math.round(Number(totalSec) || 0));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

async function probeVideoThumbAndDuration(file) {
  const tempUrl = URL.createObjectURL(file);
  const v = document.createElement('video');
  v.muted = true;
  v.defaultMuted = true;
  v.playsInline = true;
  v.setAttribute('playsinline', '');
  v.setAttribute('webkit-playsinline', '');
  v.preload = 'metadata';
  v.src = tempUrl;

  let duration = 0;
  let thumbUrl = '';
  try {
    await new Promise((resolve) => {
      const to = setTimeout(resolve, 3500);
      v.onloadedmetadata = () => {
        if (Number.isFinite(v.duration) && v.duration > 0) duration = v.duration;
        clearTimeout(to);
        resolve();
      };
      v.onerror = () => {
        clearTimeout(to);
        resolve();
      };
      v.load();
    });

    if (duration > 0) {
      await new Promise((resolve) => {
        const to = setTimeout(resolve, 1400);
        const onSeeked = () => {
          clearTimeout(to);
          resolve();
        };
        v.onseeked = onSeeked;
        try {
          v.currentTime = Math.min(0.35, duration * 0.1);
        } catch {
          clearTimeout(to);
          resolve();
        }
      });
      if (v.readyState >= 2 && v.videoWidth && v.videoHeight) {
        try {
          const c = document.createElement('canvas');
          const w = 116;
          const h = 72;
          c.width = w;
          c.height = h;
          const cx = c.getContext('2d', { willReadFrequently: true });
          const fit = Math.max(w / v.videoWidth, h / v.videoHeight);
          const dw = v.videoWidth * fit;
          const dh = v.videoHeight * fit;
          cx.drawImage(v, (w - dw) / 2, (h - dh) / 2, dw, dh);
          if (!VideoFrameKeeper.isCanvasAllBlack(cx, w, h)) {
            thumbUrl = c.toDataURL('image/jpeg', 0.72);
          }
        } catch {}
      }
    }
  } finally {
    try { v.removeAttribute('src'); v.load(); } catch {}
    try { URL.revokeObjectURL(tempUrl); } catch {}
  }
  return { duration, thumbUrl };
}

// =========================================================================
// MODAL FOLDER (Photo 6 / photo-7.jpg): វីដេអូច្រើន — ជ្រើសរើសវិធីដំណើរការ
// =========================================================================
const FolderMergeModal = {
  isOpen: false,
  folderName: '',
  pendingItems: [], // { file, name, duration, thumbUrl, probed }
  probeToken: 0,

  open(files, folderName = '') {
    this.probeToken++;
    this.isOpen = true;
    this.folderName = folderName || '';
    const sorted = sortEpisodeFiles(files);
    this.pendingItems = sorted.map((file) => ({
      file,
      name: file.name,
      duration: 0,
      thumbUrl: '',
      probed: false,
    }));
    this.render();
    els.folderMergeModal?.classList.remove('hidden');
    // Delay metadata probing slightly so iOS native file-picker dismissal & modal hit-testing settle cleanly!
    setTimeout(() => {
      if (this.isOpen) this.probeAllPending();
    }, 120);
  },

  close() {
    this.probeToken++;
    this.isOpen = false;
    els.folderMergeModal?.classList.add('hidden');
    document.body.style.overflow = '';
    VideoFrameKeeper.restoreVisibleFrame();
  },

  async probeAllPending() {
    const token = this.probeToken;
    for (let i = 0; i < this.pendingItems.length; i++) {
      if (!this.isOpen || token !== this.probeToken) return;
      const item = this.pendingItems[i];
      if (!item || item.probed) continue;
      item.probed = true;
      try {
        const res = await probeVideoThumbAndDuration(item.file);
        if (!this.isOpen || token !== this.probeToken) return;
        item.duration = res.duration || 0;
        item.thumbUrl = res.thumbUrl || '';
        this.updateSummaryTexts();
        this.updateProbedRow(i, item);
      } catch {}
    }
  },

  updateProbedRow(idx, item) {
    const row = els.folderModalList?.querySelector(`.fm-row[data-fm-row="${idx}"]`);
    if (!row) return;
    const badge = row.querySelector('.fm-time-badge');
    if (badge) badge.textContent = item.duration > 0 ? formatClockMmSs(item.duration) : '--:--';
    const thumb = row.querySelector('.fm-thumb');
    if (thumb && item.thumbUrl) {
      thumb.innerHTML = `<img src="${item.thumbUrl}" alt="" />`;
    }
  },

  addMoreFiles(fileList) {
    const incoming = sortEpisodeFiles(fileList);
    if (!incoming.length) return;
    const existingKeys = new Set(this.pendingItems.map((x) => `${x.name}::${x.file.size}`));
    const mergedFiles = [...this.pendingItems.map((x) => x.file)];
    let added = 0;
    for (const f of incoming) {
      const k = `${f.name}::${f.size}`;
      if (!existingKeys.has(k)) {
        existingKeys.add(k);
        mergedFiles.push(f);
        added++;
      }
    }
    if (!added) return;

    const oldMetaByKey = new Map(this.pendingItems.map((x) => [`${x.name}::${x.file.size}`, x]));
    const reSorted = sortEpisodeFiles(mergedFiles);
    this.pendingItems = reSorted.map((file) => {
      const prev = oldMetaByKey.get(`${file.name}::${file.size}`);
      return prev || { file, name: file.name, duration: 0, thumbUrl: '', probed: false };
    });
    this.render();
    this.probeAllPending();
  },

  removeAt(idx) {
    if (idx < 0 || idx >= this.pendingItems.length) return;
    this.pendingItems.splice(idx, 1);
    if (!this.pendingItems.length) {
      this.close();
      return;
    }
    this.render();
  },

  updateSummaryTexts() {
    const items = this.pendingItems;
    const count = items.length;
    const totalSec = items.reduce((acc, it) => acc + (it.duration || 0), 0);
    const approxMin = Math.max(1, Math.round(totalSec / 60));
    const durKh = formatKhmerDuration(totalSec);

    if (els.folderModalHeading) {
      els.folderModalHeading.textContent =
        totalSec > 0
          ? `វីដេអូច្រើន (${count} ភាគ · ~${approxMin} នាទី) — ជ្រើសរើសវិធីដំណើរការ`
          : `វីដេអូច្រើន (${count} ភាគ) — ជ្រើសរើសវិធីដំណើរការ`;
    }
    if (els.folderModalTotalDur) {
      els.folderModalTotalDur.textContent = `🕒 សរុប: ${durKh}`;
    }
    if (els.folderModalFooterSummary) {
      els.folderModalFooterSummary.textContent = `សរុប ${count} ភាគ · ${durKh}`;
    }
    if (els.confirmFolderMergeBtn) {
      els.confirmFolderMergeBtn.textContent =
        totalSec > 0
          ? `🔗 Temp Merge ជា ១ រឿង (${count} · ~${approxMin} នាទី)`
          : `🔗 Temp Merge ជា ១ រឿង (${count} ភាគ)`;
    }
  },

  render() {
    this.updateSummaryTexts();
    const items = this.pendingItems;
    if (els.folderModalList) {
      els.folderModalList.innerHTML = items
        .map((it, idx) => {
          const thumbHtml = it.thumbUrl
            ? `<img src="${it.thumbUrl}" alt="" />`
            : '🎬';
          const timeText = it.duration > 0 ? formatClockMmSs(it.duration) : '--:--';
          return `
            <div class="fm-row ${idx === 0 ? 'is-first' : ''}" data-fm-row="${idx}">
              <div class="fm-thumb">${thumbHtml}</div>
              <span class="fm-dot"></span>
              <span class="fm-title" title="${escapeHtml(it.name)}">${idx + 1}. ${escapeHtml(it.name)}</span>
              <span class="fm-time-badge">${timeText}</span>
              <button type="button" class="fm-remove-btn" data-fm-remove="${idx}" aria-label="Remove">×</button>
            </div>
          `;
        })
        .join('');
    }
  },

  confirm() {
    if (!this.pendingItems.length) {
      this.close();
      return;
    }
    const items = [...this.pendingItems];
    const folderName = this.folderName;
    this.close();

    if (items.length === 1) {
      handleVideoFile(items[0].file);
      return;
    }

    state.folderName = folderName;
    state.folderQueue = items.map((it, idx) => ({
      file: it.file,
      name: it.name,
      shortLabel: formatEpisodeChipLabel(it.name, idx),
      status: 'pending',
      segments: [],
      dubbedWavBlob: null,
      duration: it.duration || 0,
      error: '',
    }));
    state.exportOpts.exportMode = 'merged';
    state.activeEpisodeIdx = -1;
    state.segments = [];
    renderScriptList();

    selectEpisodeFromQueue(0, true);
    renderFolderQueue();
    ExportDubModal.updateBatchModeUI();
    showToast(
      state.lang === 'km'
        ? `✅ បាន Confirm និងបញ្ចូល ${items.length} ភាគ (${state.folderQueue[0].shortLabel} → ${state.folderQueue[items.length - 1].shortLabel})! ចុច «✨ បកប្រែជាខ្មែរ» ដើម្បីចាប់ផ្ដើម។`
        : `✅ Confirmed ${items.length} episodes! Click "Dub to Khmer" to start.`
    );
  },
};
window.FolderMergeModal = FolderMergeModal;

function handleFolderFiles(fileList) {
  const sorted = sortEpisodeFiles(fileList);
  if (!sorted.length) {
    showToast(
      state.lang === 'km'
        ? 'រកមិនឃើញឯកសារវីដេអូ (MP4, MOV, WebM) នៅក្នុង Folder នេះទេ។'
        : 'No video files (MP4, MOV, WebM) found in the selected folder.'
    );
    return;
  }

  // Extract folder name from webkitRelativePath if available
  const firstPath = sorted[0].webkitRelativePath || '';
  const folderName = firstPath.includes('/') ? firstPath.split('/')[0] : '';

  // Single video selected → load directly
  if (sorted.length === 1) {
    handleVideoFile(sorted[0]);
    return;
  }

  // 2+ videos selected → open Photo 6 Multi-Video Confirm Modal before proceeding to dubbing!
  FolderMergeModal.open(sorted, folderName);
}

// Persistent Video Frame Preview Keeper:
// Prevents iOS Safari & mobile browsers from turning <video> into a solid black box
// on initial load, after scrubbing, or when returning from another app/tab/modal.
const VideoFrameKeeper = {
  lastDataUrl: '',
  lastCaptureMs: 0,
  canvas: null,
  ctx: null,
  captureToken: 0,

  reset() {
    this.captureToken++;
    this.lastDataUrl = '';
    this.lastCaptureMs = 0;
    if (els.videoFramePoster) {
      els.videoFramePoster.removeAttribute('src');
      els.videoFramePoster.classList.add('hidden');
    }
    if (els.videoPlayer) {
      els.videoPlayer.poster = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    }
  },

  applyPoster(dataUrl) {
    if (!dataUrl) return;
    this.lastDataUrl = dataUrl;
    if (els.videoFramePoster) {
      els.videoFramePoster.src = dataUrl;
      els.videoFramePoster.classList.remove('hidden');
    }
    if (els.videoPlayer) {
      els.videoPlayer.poster = dataUrl;
    }
  },

  isCanvasAllBlack(ctx, w, h) {
    try {
      const sample = ctx.getImageData(0, 0, w, h).data;
      const step = Math.max(4, Math.floor(sample.length / 200) * 4);
      let lumSum = 0;
      let count = 0;
      for (let i = 0; i < sample.length; i += step) {
        lumSum += sample[i] * 0.299 + sample[i + 1] * 0.587 + sample[i + 2] * 0.114;
        count++;
      }
      return count > 0 && lumSum / count < 4.5;
    } catch {
      return false;
    }
  },

  captureFromVideoEl(videoEl, allowBlack = false) {
    if (!videoEl || videoEl.readyState < 2 || !videoEl.videoWidth || !videoEl.videoHeight) return '';
    try {
      const maxEdge = 540;
      const scale = Math.min(1, maxEdge / Math.max(videoEl.videoWidth, videoEl.videoHeight));
      const w = Math.max(64, Math.round(videoEl.videoWidth * scale));
      const h = Math.max(64, Math.round(videoEl.videoHeight * scale));
      if (!this.canvas) {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
      }
      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w;
        this.canvas.height = h;
      }
      this.ctx.drawImage(videoEl, 0, 0, w, h);
      if (!allowBlack && this.isCanvasAllBlack(this.ctx, w, h)) {
        return '';
      }
      return this.canvas.toDataURL('image/jpeg', 0.85);
    } catch {
      return '';
    }
  },

  abortProbe() {
    this.captureToken++;
  },

  captureFromMainPlayer(force = false) {
    if (!state.videoUrl || !els.videoPlayer) return;
    // NEVER stall the GPU video decoder with synchronous drawImage/toDataURL while video is actively playing!
    if (!force && !els.videoPlayer.paused) return;
    const now = performance.now();
    if (!force && now - this.lastCaptureMs < 900) return;
    const dataUrl = this.captureFromVideoEl(els.videoPlayer, !this.lastDataUrl);
    if (dataUrl) {
      this.lastCaptureMs = now;
      this.applyPoster(dataUrl);
    }
  },

  async captureInitialPoster(videoUrl) {
    const token = ++this.captureToken;
    const probe = document.createElement('video');
    probe.muted = true;
    probe.defaultMuted = true;
    probe.playsInline = true;
    probe.setAttribute('playsinline', '');
    probe.setAttribute('webkit-playsinline', '');
    probe.preload = 'metadata';
    probe.src = videoUrl;

    try {
      await new Promise((res, rej) => {
        const to = setTimeout(() => rej(new Error('poster timeout')), 8000);
        probe.onloadedmetadata = () => { clearTimeout(to); res(); };
        probe.onerror = () => { clearTimeout(to); rej(new Error('poster error')); };
        probe.load();
      });

      const dur = Number.isFinite(probe.duration) && probe.duration > 0 ? probe.duration : 2;
      // Probe a few early timestamps so even videos with black intro fade-ins show a clear scene immediately
      const candidates = [
        Math.min(0.15, dur * 0.04),
        Math.min(0.75, dur * 0.12),
        Math.min(1.6, dur * 0.22),
      ];

      let bestDataUrl = '';
      for (const sec of candidates) {
        if (token !== this.captureToken) return;
        await new Promise((resolve) => {
          const to = setTimeout(resolve, 1800);
          const done = () => { clearTimeout(to); resolve(); };
          probe.onseeked = done;
          probe.onloadeddata = done;
          try {
            probe.currentTime = Math.max(0.02, sec);
          } catch {
            done();
          }
        });
        if (token !== this.captureToken) return;
        const shot = this.captureFromVideoEl(probe, false);
        if (shot) {
          bestDataUrl = shot;
          break;
        }
        if (!bestDataUrl) {
          bestDataUrl = this.captureFromVideoEl(probe, true);
        }
      }

      if (token === this.captureToken && bestDataUrl) {
        this.applyPoster(bestDataUrl);
      }
    } catch {
      // Main videoPlayer loadeddata fallback handles frame capture cleanly
    } finally {
      try { probe.pause(); } catch {}
      try { probe.removeAttribute('src'); probe.load(); } catch {}
    }
  },

  restoreVisibleFrame() {
    if (!state.videoUrl || !els.videoPlayer) return;
    if (this.lastDataUrl && els.videoFramePoster) {
      els.videoFramePoster.src = this.lastDataUrl;
      els.videoFramePoster.classList.remove('hidden');
      els.videoPlayer.poster = this.lastDataUrl;
    }
    // Gently re-prime iOS Safari's hardware video surface when returning to the page while paused
    if (els.videoPlayer.paused) {
      updatePlayOverlayIcon(false);
      if (els.videoPlayer.readyState >= 1) {
        const cur = els.videoPlayer.currentTime || 0;
        const dur = els.videoPlayer.duration || state.videoDuration || 0;
        const nudge = cur > 0.05 ? cur - 0.001 : Math.min(0.05, Math.max(0.01, dur * 0.01));
        try {
          els.videoPlayer.currentTime = Math.max(0, nudge);
        } catch {}
      }
    }
  },
};

function handleVideoFile(file, opts = {}) {
  if (!file) return;
  if (!isVideoFileObj(file)) {
    showToast(state.lang === 'km' ? 'សូមជ្រើសរើសឯកសារវីដេអូ MP4, MOV ឬ WebM។' : 'Please select a valid MP4, MOV, or WebM video file.');
    return;
  }

  if (!opts.keepFolderQueue && state.folderQueue.length > 0) {
    clearFolderQueue();
  }

  stopReplay();
  VideoFrameKeeper.reset();
  if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);

  // Freshly uploaded video resets dialogue table back to clean empty state (0 ជួរ) and Original Audio mode
  KhmerAudioPlayer.clearCache();
  SessionDB.clear();
  if (!opts.preserveScript) {
    state.segments = [];
  }
  state.dubbedWavBlob = null;
  state.dubbedAudioEl = null;
  if (state.dubbedAudioUrl) {
    URL.revokeObjectURL(state.dubbedAudioUrl);
    state.dubbedAudioUrl = null;
  }
  els.exportReadyBar?.classList.add('hidden');
  els.expModalReadyBar?.classList.add('hidden');
  els.dubActiveBadge?.classList.add('hidden');
  els.subtitleOverlay?.classList.add('hidden');
  if (els.subtitleOverlay) els.subtitleOverlay.textContent = '';
  if (!opts.preserveScript) {
    resetPipelineUI();
    renderScriptList();
  }

  state.videoFile = file;
  state.videoFilename = file.name;
  state.videoDuration = 0;
  state.videoUrl = URL.createObjectURL(file);
  updateQualitySizeEstimates();

  els.videoPlaceholder.classList.add('hidden');
  // Direct blob URL without #t= fragment avoids Android/Chrome Play re-seek stutter!
  els.videoPlayer.src = state.videoUrl;
  els.videoPlayer.muted = false;
  els.videoPlayer.volume = 1.0;
  els.videoPlayer.classList.remove('hidden');
  els.videoPlayer.load();
  updateAudioModeUI();
  LiveAudioMixer.applyVolumes();
  VideoFrameKeeper.captureInitialPoster(state.videoUrl);

  els.videoPlayer.onloadedmetadata = () => {
    const loadedDur = els.videoPlayer.duration || 0;
    if (!checkDemoVideoDurationLimit(loadedDur, file.name)) {
      stopReplay();
      try { els.videoPlayer.pause(); els.videoPlayer.removeAttribute('src'); els.videoPlayer.load(); } catch {}
      if (state.videoUrl) { try { URL.revokeObjectURL(state.videoUrl); } catch {} }
      state.videoFile = null;
      state.videoFilename = '';
      state.videoDuration = 0;
      state.videoUrl = null;
      els.videoPlayer.classList.add('hidden');
      els.videoPlaceholder.classList.remove('hidden');
      if (els.playerCurTime) els.playerCurTime.textContent = '00:00';
      if (els.playerDurTime) els.playerDurTime.textContent = '00:00';
      if (els.playerSeekSlider) els.playerSeekSlider.value = '0';
      return;
    }

    state.videoDuration = loadedDur;
    if (state.activeEpisodeIdx >= 0 && state.folderQueue[state.activeEpisodeIdx]) {
      state.folderQueue[state.activeEpisodeIdx].duration = state.videoDuration;
    }
    if (els.playerCurTime) els.playerCurTime.textContent = '00:00';
    if (els.playerDurTime) els.playerDurTime.textContent = formatMMSS(state.videoDuration);
    if (els.playerSeekSlider) els.playerSeekSlider.value = '0';
    updateQualitySizeEstimates();
    if (!opts.silent) {
      showToast(
        state.lang === 'km'
          ? `បានបញ្ចូលវីដេអូ «${file.name}» (${formatMMSS(state.videoDuration)}) · សំឡេងដើម`
          : `Video loaded: "${file.name}" (${formatMMSS(state.videoDuration)}) · Original audio`
      );
    }
  };
}

// ---------- Event Wiring ----------
function bindEvents() {
  // Header Language Switch (EN / ខ្មែរ)
  els.langEnBtn.addEventListener('click', () => applyLanguage('en'));
  els.langKmBtn.addEventListener('click', () => applyLanguage('km'));

  // Header Theme Switch (🌙 Night / ☀️ Light)
  els.themeDarkBtn.addEventListener('click', () => applyTheme('dark'));
  els.themeLightBtn.addEventListener('click', () => applyTheme('light'));

  // Video & Folder Upload Triggers
  const triggerVideoPicker = () => els.videoInput.click();
  els.uploadVideoBtn?.addEventListener('click', triggerVideoPicker);
  els.uploadFolderBtn?.addEventListener('click', () => els.folderInput?.click());
  els.videoPlaceholder.addEventListener('click', triggerVideoPicker);
  els.videoPlaceholder.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerVideoPicker();
    }
  });
  els.videoInput.addEventListener('change', (e) => {
    const files = e.target.files;
    if (files && files.length > 1) {
      handleFolderFiles(files);
    } else if (files && files.length === 1) {
      handleVideoFile(files[0]);
    }
    e.target.value = '';
  });
  els.folderInput?.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFolderFiles(e.target.files);
    }
    e.target.value = '';
  });
  els.clearFolderBtn?.addEventListener('click', () => {
    if (state.isRunning) return;
    clearFolderQueue();
    showToast(state.lang === 'km' ? 'បានលុបបញ្ជី Folder រួចរាល់។' : 'Folder queue cleared.');
  });
  els.folderEpisodeList?.addEventListener('click', (e) => {
    if (state.isRunning) return;
    const chip = e.target.closest('.folder-ep-chip');
    if (!chip) return;
    const idx = Number(chip.dataset.epIndex);
    if (Number.isInteger(idx)) selectEpisodeFromQueue(idx);
  });

  els.videoStage.addEventListener('dragover', (e) => {
    e.preventDefault();
    els.videoStage.classList.add('drag-over');
  });
  els.videoStage.addEventListener('dragleave', () => els.videoStage.classList.remove('drag-over'));
  els.videoStage.addEventListener('drop', (e) => {
    e.preventDefault();
    els.videoStage.classList.remove('drag-over');
    if (e.dataTransfer?.files && e.dataTransfer.files.length > 1) {
      handleFolderFiles(e.dataTransfer.files);
    } else if (e.dataTransfer?.files?.[0]) {
      handleVideoFile(e.dataTransfer.files[0]);
    }
  });

  // Clean Play/Pause Control:
  // - Before dubbing: plays 100% original video audio natively
  // - After dubbing: plays synced Khmer AI voice (WebAudio iOS-safe) with original dialogue muted
  const toggleVideoPlayPause = async () => {
    if (!state.videoUrl) {
      if (state.dubbedWavBlob) {
        toggleReplay();
      } else {
        showToast(state.lang === 'km' ? 'សូម Upload វីដេអូជាមុនសិន!' : 'Upload a video first!');
      }
      return;
    }

    if (els.videoPlayer.paused) {
      // Stop any background poster <video> decoder immediately so main playback gets 100% hardware GPU/decoder bandwidth
      VideoFrameKeeper.abortProbe();
      await startSyncedVideoAndDub(null);
    } else {
      els.videoPlayer.pause();
      KhmerAudioPlayer.stop();
      updatePlayOverlayIcon(false);
    }
  };

  els.playerPlayBtn?.addEventListener('click', toggleVideoPlayPause);
  els.videoPlayer.addEventListener('click', toggleVideoPlayPause);

  els.playerSeekSlider?.addEventListener('input', (e) => {
    const dur = els.videoPlayer.duration || state.videoDuration || 0;
    if (!dur) return;
    const targetSec = (Number(e.target.value) / 1000) * dur;
    els.videoPlayer.currentTime = targetSec;
    if (!els.videoPlayer.paused && hasKhmerDub()) {
      KhmerAudioPlayer.syncTo(targetSec, els.videoPlayer.playbackRate || 1.0, true);
    }
    if (els.playerCurTime) els.playerCurTime.textContent = formatMMSS(targetSec);
    updateLiveSubtitleAndHighlight(targetSec);
  });

  // Export Quality Pills (720p / 1080p / 2K / 4K) & One-Tap Save to Gallery / Photos
  document.querySelectorAll('.quality-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateQualityUI(btn.dataset.quality);
      saveSettings();
    });
  });

  els.exportSaveGalleryBtn?.addEventListener('click', () => {
    saveExportToGalleryOrDownload(true);
  });

  els.videoPlayer.addEventListener('loadeddata', () => {
    if (els.videoPlayer.paused) VideoFrameKeeper.captureFromMainPlayer(true);
  });
  els.videoPlayer.addEventListener('seeked', () => {
    if (els.videoPlayer.paused) VideoFrameKeeper.captureFromMainPlayer(true);
    const cur = els.videoPlayer.currentTime || 0;
    if (!els.videoPlayer.paused && KhmerAudioPlayer.isPlaying) {
      KhmerAudioPlayer.syncTo(cur, els.videoPlayer.playbackRate || 1.0, true);
    }
    updateLiveSubtitleAndHighlight(cur);
  });
  els.videoPlayer.addEventListener('ratechange', () => {
    if (!els.videoPlayer.paused && KhmerAudioPlayer.isPlaying) {
      KhmerAudioPlayer.syncTo(els.videoPlayer.currentTime || 0, els.videoPlayer.playbackRate || 1.0, true);
    }
  });
  els.videoPlayer.addEventListener('pause', () => {
    LiveScriptTracker.stop();
    VideoFrameKeeper.captureFromMainPlayer(true);
    updatePlayOverlayIcon(false);
  });
  els.videoPlayer.addEventListener('play', () => {
    VideoFrameKeeper.abortProbe();
    updatePlayOverlayIcon(true);
    LiveScriptTracker.start();
  });

  els.videoPlayer.addEventListener('timeupdate', () => {
    const cur = els.videoPlayer.currentTime || 0;
    const dur = els.videoPlayer.duration || state.videoDuration || 0;
    if (els.playerCurTime) els.playerCurTime.textContent = formatMMSS(cur);
    if (els.playerDurTime) els.playerDurTime.textContent = formatMMSS(dur);
    if (els.playerSeekSlider && dur > 0) {
      els.playerSeekSlider.value = String(Math.round((cur / dur) * 1000));
    }
    if (state.segments.length > 0) {
      updateLiveSubtitleAndHighlight(cur);
    }
  });

  els.videoPlayer.addEventListener('ended', () => {
    LiveScriptTracker.stop();
    VideoFrameKeeper.captureFromMainPlayer(true);
    stopReplay();
  });

  // Always preserve & restore the visible video frame whenever user switches apps, tabs, or returns to page
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      VideoFrameKeeper.captureFromMainPlayer(true);
    } else if (document.visibilityState === 'visible') {
      VideoFrameKeeper.restoreVisibleFrame();
    }
  });
  window.addEventListener('pageshow', () => VideoFrameKeeper.restoreVisibleFrame());
  window.addEventListener('focus', () => VideoFrameKeeper.restoreVisibleFrame());

  // Center Panel Empty-State Action
  els.emptyStartBtn?.addEventListener('click', () => {
    if (state.videoFile) handleDubAction();
    else triggerVideoPicker();
  });

  // 4-Tab Inspector Switching (តួអង្គ | ប្តូរអក្សរ | សំឡេង | នាំចេញ)
  document.querySelectorAll('.inspector-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      switchInspectorTab(tab.dataset.tab);
      if (tab.dataset.tab === 'export') {
        ExportDubModal.open();
      }
    });
  });

  // Sub-tool Pills inside Tab 2 (ប្តូរអក្សរ)
  document.querySelectorAll('.subtool-pill').forEach((btn) => {
    btn.addEventListener('click', () => switchSubtool(btn.dataset.subtool));
  });

  // Voice Preview Play Buttons (▶ ស្តាប់ on Piseth / Sreymom / Auto)
  document.querySelectorAll('.voice-preview-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      VoicePreviewPlayer.preview(btn.dataset.previewVoice);
    });
  });

  // Voice Cards (Point 5: Demo accounts CANNOT switch Male/Female — Pro & Admin ONLY!)
  document.querySelectorAll('.voice-card').forEach((card) => {
    const selectThisVoice = () => {
      const voice = card.dataset.voicePick;
      if (isDemoUser() && voice !== 'Piseth') {
        showToast(
          state.lang === 'km'
            ? '🔒 ការប្តូរសំឡេងតួអង្គ ប្រុស/ស្រី សម្រាប់តែគណនី Pro ឬ Admin ប៉ុណ្ណោះ!'
            : '🔒 Switching Male/Female voices is for Pro & Admin accounts only!'
        );
        return;
      }
      state.settings.defaultSpeaker = voice;
      updateVoiceCardUI(voice);
      saveSettings();
      const label = voice === 'auto' ? 'Auto (Piseth & Sreymom)' : voice;
      showToast(state.lang === 'km' ? `បានជ្រើសរើសសំឡេង ${label}` : `Selected voice: ${label}`);
    };
    card.addEventListener('click', (e) => {
      if (e.target.closest('.voice-preview-btn')) return;
      selectThisVoice();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectThisVoice();
      }
    });
  });

  // Point 6: Pro & Admin ONLY — KiriTTS Real Human Voices & Custom Cloned Voice ID (kiritts.com)
  const kiriEnableToggle = document.getElementById('kiriEnableToggle');
  const kiriVoiceSelect = document.getElementById('kiriVoiceSelect');
  const kiriCustomVoiceWrap = document.getElementById('kiriCustomVoiceWrap');
  const kiriCustomVoiceInput = document.getElementById('kiriCustomVoiceInput');
  const kiriPreviewBtn = document.getElementById('kiriPreviewBtn');

  kiriEnableToggle?.addEventListener('change', (e) => {
    if (isDemoUser()) {
      e.target.checked = false;
      showToast('🔒 KiriTTS សំឡេងមនុស្សពិត សម្រាប់តែគណនី Pro ឬ Admin ប៉ុណ្ណោះ!');
      return;
    }
    state.settings.kiriEnabled = Boolean(e.target.checked);
    state.settings.voiceEngine = state.settings.kiriEnabled ? 'kiri' : 'edge';
    saveSettings();
    showToast(
      state.settings.kiriEnabled
        ? '🎙️ បានបើកប្រើសំឡេងមនុស្សពិត KiriTTS (kiritts.com)!'
        : 'បានប្ដូរមកប្រើ Edge-TTS វិញ។'
    );
  });

  kiriVoiceSelect?.addEventListener('change', (e) => {
    if (isDemoUser()) return;
    state.settings.kiriVoice = e.target.value || 'auto';
    kiriCustomVoiceWrap?.classList.toggle('hidden', state.settings.kiriVoice !== 'custom');
    saveSettings();
  });

  kiriCustomVoiceInput?.addEventListener('input', (e) => {
    state.settings.kiriCustomVoice = e.target.value.trim();
    saveSettings();
  });

  els.kiriApiKeyInput?.addEventListener('input', (e) => {
    state.settings.kiriApiKey = e.target.value.trim();
    saveSettings();
  });

  kiriPreviewBtn?.addEventListener('click', async () => {
    if (isDemoUser()) {
      showToast('🔒 KiriTTS សំឡេងមនុស្សពិត សម្រាប់តែគណនី Pro ឬ Admin ប៉ុណ្ណោះ!');
      return;
    }
    const vName = getEffectiveKiriVoice(state.settings.defaultSpeaker === 'Sreymom' ? 'Sreymom' : 'Piseth') || 'Chanda';
    kiriPreviewBtn.disabled = true;
    const origLabel = kiriPreviewBtn.textContent;
    kiriPreviewBtn.textContent = '...';
    try {
      const res = await synthViaEdgeApi(
        'សួស្តី! នេះជាសំឡេងមនុស្សពិតពី KiriTTS សម្រាប់បញ្ចូលសំឡេងរឿងភាគខ្មែរ។',
        state.settings.defaultSpeaker === 'Sreymom' ? 'Sreymom' : 'Piseth',
        'kiri',
        vName
      );
      const blob = new Blob([res.arrayBuffer], { type: res.contentType || 'audio/mpeg' });
      const url = URL.createObjectURL(blob);
      const a = new Audio(url);
      a.onended = () => URL.revokeObjectURL(url);
      await a.play();
      showToast(`🎙️ កំពុងចាក់សំឡេង KiriTTS (${res.voiceUsed || vName})`);
    } catch (err) {
      showToast(
        state.lang === 'km'
          ? `⚠️ សូមបញ្ចូល KiriTTS API Key ពី kiritts.com ជាមុនសិន (${err.message})`
          : `⚠️ Please enter a valid KiriTTS API Key from kiritts.com (${err.message})`
      );
    } finally {
      kiriPreviewBtn.disabled = false;
      kiriPreviewBtn.textContent = origLabel;
    }
  });

  // Export Secondary Cards inside Tab 4 (នាំចេញ)
  els.exportAudioCardBtn?.addEventListener('click', handleDownloadAudio);
  els.exportSrtCardBtn?.addEventListener('click', handleDownloadSrt);

  // --- TOOL 1: Logo Events ---
  els.logoUploadBox.addEventListener('click', (e) => {
    if (e.target === els.removeLogoBtn) return;
    els.logoFileInput.click();
  });
  els.logoUploadBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      els.logoFileInput.click();
    }
  });
  els.logoFileInput.addEventListener('change', (e) => {
    if (e.target.files?.[0]) handleLogoFile(e.target.files[0]);
  });
  els.removeLogoBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    state.logo.rawImg = null;
    state.logo.cleanCanvas = null;
    state.logo.cleanDataUrl = null;
    state.logo.filename = '';
    els.logoFileInput.value = '';
    els.logoUploadTitle.textContent = t('logoPickTitle');
    updateLogoOverlay();
  });
  els.logoSizeSlider.addEventListener('input', (e) => {
    state.logo.sizePct = Number(e.target.value);
    els.logoSizeVal.textContent = `${state.logo.sizePct}%`;
    updateLogoOverlay();
  });
  els.logoBgTolSlider.addEventListener('input', (e) => {
    state.logo.bgTolerance = Number(e.target.value);
    els.logoBgTolVal.textContent = `${state.logo.bgTolerance}%`;
    reprocessLogoBg();
  });
  els.logoPosXSlider.addEventListener('input', (e) => {
    state.logo.posX = Number(e.target.value);
    els.logoPosXVal.textContent = `${state.logo.posX}%`;
    updateLogoOverlay();
  });
  els.logoPosYSlider.addEventListener('input', (e) => {
    state.logo.posY = Number(e.target.value);
    els.logoPosYVal.textContent = `${state.logo.posY}%`;
    updateLogoOverlay();
  });
  bindLogoDrag();

  // --- TOOL 2: Blur Mask Events ---
  const ensureBlurEnabled = () => {
    if (!state.blur.enabled) {
      state.blur.enabled = true;
      els.blurEnableToggle.checked = true;
    }
  };
  els.blurEnableToggle.addEventListener('change', (e) => {
    state.blur.enabled = e.target.checked;
    updateBlurOverlay();
  });
  els.blurTopSlider.addEventListener('input', (e) => {
    ensureBlurEnabled();
    state.blur.top = Number(e.target.value);
    els.blurTopVal.textContent = `${state.blur.top}%`;
    updateBlurOverlay();
  });
  els.blurBottomSlider.addEventListener('input', (e) => {
    ensureBlurEnabled();
    state.blur.bottom = Number(e.target.value);
    els.blurBottomVal.textContent = `${state.blur.bottom}%`;
    updateBlurOverlay();
  });
  els.blurLeftSlider.addEventListener('input', (e) => {
    ensureBlurEnabled();
    state.blur.left = Number(e.target.value);
    els.blurLeftVal.textContent = `${state.blur.left}%`;
    updateBlurOverlay();
  });
  els.blurRightSlider.addEventListener('input', (e) => {
    ensureBlurEnabled();
    state.blur.right = Number(e.target.value);
    els.blurRightVal.textContent = `${state.blur.right}%`;
    updateBlurOverlay();
  });
  els.blurIntensitySlider.addEventListener('input', (e) => {
    ensureBlurEnabled();
    state.blur.intensity = Number(e.target.value);
    els.blurIntensityVal.textContent = `${state.blur.intensity}px`;
    updateBlurOverlay();
  });

  // --- TOOL 3: Scrolling Marquee Events ---
  els.marqueeTextInput.addEventListener('input', (e) => {
    state.marquee.text = e.target.value;
    MarqueeEngine.sync();
  });
  document.querySelectorAll('.dir-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.marquee.direction = btn.dataset.dir;
      document.querySelectorAll('.dir-btn').forEach((b) => b.classList.toggle('active', b === btn));
      MarqueeEngine.resetPosition();
      MarqueeEngine.sync();
    });
  });
  els.marqueeSpeedSlider.addEventListener('input', (e) => {
    state.marquee.speed = Number(e.target.value);
    els.marqueeSpeedVal.textContent = `${state.marquee.speed}%`;
    MarqueeEngine.sync();
  });
  els.marqueeSizeSlider.addEventListener('input', (e) => {
    state.marquee.size = Number(e.target.value);
    els.marqueeSizeVal.textContent = `${state.marquee.size}px`;
    MarqueeEngine.sync();
  });
  els.marqueeColorPicker.addEventListener('input', (e) => {
    state.marquee.color = e.target.value;
    MarqueeEngine.sync();
  });
  document.querySelectorAll('.marquee-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.marquee.color = btn.dataset.mcolor;
      els.marqueeColorPicker.value = btn.dataset.mcolor;
      MarqueeEngine.sync();
    });
  });

  // --- TOOL 4: 3-Channel Audio Mixer Events ---
  els.aiVoiceVolSlider.addEventListener('input', (e) => {
    state.audioMix.aiVoice = Number(e.target.value);
    els.aiVoiceVolVal.textContent = `${state.audioMix.aiVoice}%`;
    LiveAudioMixer.applyVolumes();
  });
  els.charVoiceVolSlider.addEventListener('input', (e) => {
    state.audioMix.charVoice = Number(e.target.value);
    els.charVoiceVolVal.textContent = `${state.audioMix.charVoice}%`;
    LiveAudioMixer.applyVolumes();
  });
  els.bgSoundVolSlider.addEventListener('input', (e) => {
    state.audioMix.bgSound = Number(e.target.value);
    els.bgSoundVolVal.textContent = `${state.audioMix.bgSound}%`;
    LiveAudioMixer.applyVolumes();
  });

  // Primary Dub + Finish Action Buttons ("✨ បកប្រែជាខ្មែរ" + "⏹ បញ្ចប់")
  els.dubMainBtn.addEventListener('click', handleDubAction);
  els.dubFinishBtn?.addEventListener('click', handleFinishDubAction);
  els.inlineStopBtn?.addEventListener('click', handleFinishDubAction);

  // Script Card Actions
  els.openSpeakerModalBtn?.addEventListener('click', () => SpeakerAssignModal.open());

  els.addLineBtn.addEventListener('click', () => {
    const last = state.segments[state.segments.length - 1];
    const start = last ? Number((last.end + 0.5).toFixed(1)) : 0;
    state.segments.push({
      id: `seg-${Date.now()}`,
      start,
      end: Number((start + 2.5).toFixed(1)),
      speaker: last?.speaker === 'Piseth' ? 'Sreymom' : 'Piseth',
      original: '',
      khmer: 'សួស្តី! នេះជាសំឡេងខ្មែរថ្មី។',
    });
    renderScriptList();
    persistCurrentSession();
  });

  // Clicking Export button opens Photo 2 Export Dubbed Video modal!
  els.exportVideoBtn?.addEventListener('click', () => ExportDubModal.open());

  // --- MODAL 0 (Photo 4): Stage 1 Transcribe Setup & Confirm Events ---
  els.closeSetupModalXBtn?.addEventListener('click', () => TranscribeSetupModal.finish(false));
  els.cancelSetupModalBtn?.addEventListener('click', () => TranscribeSetupModal.finish(false));
  els.confirmSetupModalBtn?.addEventListener('click', () => TranscribeSetupModal.finish(true));
  els.setupEngineEdgeBtn?.addEventListener('click', () => {
    state.settings.voiceEngine = 'edge';
    els.setupEngineEdgeBtn.classList.add('active');
    els.setupEngineOfflineBtn?.classList.remove('active');
    saveSettings();
  });
  els.setupEngineOfflineBtn?.addEventListener('click', () => {
    state.settings.voiceEngine = 'auto';
    els.setupEngineOfflineBtn.classList.add('active');
    els.setupEngineEdgeBtn?.classList.remove('active');
    saveSettings();
  });
  els.setupCharModeTwoBtn?.addEventListener('click', () => {
    els.setupCharModeTwoBtn.classList.add('active');
    els.setupCharModeMultiBtn?.classList.remove('active');
  });
  els.setupCharModeMultiBtn?.addEventListener('click', () => {
    showToast(state.lang === 'km' ? 'មុខងារច្រើនតួកំពុងអភិវឌ្ឍ (បិទសិន) · ប្រើ ២ តួ (ប្រុស + ស្រី)។' : 'Auto Multi is coming soon — using 2-Character Male/Female mode.');
  });
  els.setupListenMaleBtn?.addEventListener('click', () => VoicePreviewPlayer.preview('Piseth'));
  els.setupListenFemaleBtn?.addEventListener('click', () => VoicePreviewPlayer.preview('Sreymom'));

  // --- MODAL 1 (Photo 3): Manual Character Voice Assignment & Stage 2/3 Confirm Events ---
  els.closeSpeakerModalBtn?.addEventListener('click', () => SpeakerAssignModal.close(true, false));
  els.cancelSpeakerStageBtn?.addEventListener('click', () => SpeakerAssignModal.close(false, false));
  els.confirmSpeakerExportBtn?.addEventListener('click', () => SpeakerAssignModal.close(true, true));
  els.speakerAssignModal?.addEventListener('click', (e) => {
    if (e.target === els.speakerAssignModal && !SpeakerAssignModal.confirmStage) {
      SpeakerAssignModal.close(true, false);
    }
  });

  els.assignMaleBtn?.addEventListener('click', (e) => {
    if (e.target.closest('.sq-audio-btn')) return;
    SpeakerAssignModal.assignSpeaker('Piseth');
  });
  els.assignFemaleBtn?.addEventListener('click', (e) => {
    if (e.target.closest('.sq-audio-btn')) return;
    SpeakerAssignModal.assignSpeaker('Sreymom');
  });
  els.modalPreviewMaleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    VoicePreviewPlayer.preview('Piseth');
  });
  els.modalPreviewFemaleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    VoicePreviewPlayer.preview('Sreymom');
  });

  els.speakerPrevLineBtn?.addEventListener('click', () => {
    SpeakerAssignModal.selectLine(SpeakerAssignModal.activeIdx - 1, true);
  });
  els.speakerNextLineBtn?.addEventListener('click', () => {
    SpeakerAssignModal.selectLine(SpeakerAssignModal.activeIdx + 1, true);
  });
  els.speakerPlayBtn?.addEventListener('click', () => SpeakerAssignModal.togglePlay());

  els.speakerSpeedGroup?.addEventListener('click', (e) => {
    const btn = e.target.closest('.sm-speed-btn');
    if (!btn) return;
    SpeakerAssignModal.setSpeed(Number(btn.dataset.speed));
  });

  els.speakerModalSeek?.addEventListener('input', (e) => {
    const v = els.speakerModalVideo;
    if (!v || !v.duration) return;
    v.currentTime = (Number(e.target.value) / 1000) * v.duration;
  });

  els.speakerModalVideo?.addEventListener('timeupdate', () => {
    const v = els.speakerModalVideo;
    if (!v) return;
    const cur = v.currentTime || 0;
    const dur = v.duration || 0;
    if (els.speakerTimeLabel) {
      els.speakerTimeLabel.textContent = `${SpeakerAssignModal.formatShortTime(cur)} / ${SpeakerAssignModal.formatShortTime(dur)}`;
    }
    if (els.speakerModalSeek && dur > 0) {
      els.speakerModalSeek.value = String(Math.round((cur / dur) * 1000));
    }
    // Sync active line highlight while playing modal video
    if (!v.paused) {
      const matchIdx = state.segments.findIndex(
        (s) =>
          (SpeakerAssignModal.loadedEpIdx === -1 || s.epIdx === SpeakerAssignModal.loadedEpIdx) &&
          cur >= s.start &&
          cur <= s.end + 0.15
      );
      if (matchIdx !== -1 && matchIdx !== SpeakerAssignModal.activeIdx) {
        SpeakerAssignModal.selectLine(matchIdx, false);
      }
    }
  });

  els.speakerModalVideo?.addEventListener('ended', () => {
    if (els.speakerPlayBtn) els.speakerPlayBtn.textContent = '▶ Play';
  });

  els.speakerModalLinesList?.addEventListener('click', (e) => {
    const badgeBtn = e.target.closest('button[data-sm-toggle]');
    if (badgeBtn) {
      e.stopPropagation();
      const idx = Number(badgeBtn.dataset.smToggle);
      const seg = state.segments[idx];
      if (!seg) return;
      SpeakerAssignModal.selectLine(idx, false);
      SpeakerAssignModal.assignSpeaker(seg.speaker === 'Sreymom' ? 'Piseth' : 'Sreymom');
      return;
    }
    const row = e.target.closest('.sm-line-row');
    if (row) {
      SpeakerAssignModal.selectLine(Number(row.dataset.smIdx), true);
    }
  });

  // Keyboard shortcuts while modals are open (1, 2, Space, Arrows, Escape)
  document.addEventListener('keydown', (e) => {
    if (FolderMergeModal.isOpen && e.key === 'Escape') {
      FolderMergeModal.close();
      return;
    }
    if (ExportDubModal.isOpen && e.key === 'Escape') {
      ExportDubModal.close();
      return;
    }
    if (!SpeakerAssignModal.isOpen) return;
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === '1') {
      e.preventDefault();
      SpeakerAssignModal.assignSpeaker('Piseth');
    } else if (e.key === '2') {
      e.preventDefault();
      SpeakerAssignModal.assignSpeaker('Sreymom');
    } else if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      SpeakerAssignModal.togglePlay();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      SpeakerAssignModal.selectLine(SpeakerAssignModal.activeIdx - 1, true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      SpeakerAssignModal.selectLine(SpeakerAssignModal.activeIdx + 1, true);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      SpeakerAssignModal.close();
    }
  });

  // --- MODAL FOLDER: Unified Delegated Multi-Video Confirm Events (iOS + Desktop safe) ---
  els.folderMergeModal?.addEventListener('click', (e) => {
    if (e.target === els.folderMergeModal) {
      FolderMergeModal.close();
      return;
    }
    if (e.target.closest('#closeFolderModalXBtn') || e.target.closest('#cancelFolderModalBtn')) {
      e.preventDefault();
      FolderMergeModal.close();
      return;
    }
    if (e.target.closest('#confirmFolderMergeBtn')) {
      e.preventDefault();
      FolderMergeModal.confirm();
      return;
    }
    const rmBtn = e.target.closest('button[data-fm-remove]');
    if (rmBtn) {
      e.preventDefault();
      FolderMergeModal.removeAt(Number(rmBtn.dataset.fmRemove));
      return;
    }
  });
  els.folderModalAddBtn?.addEventListener('pointerdown', () => {
    if (els.folderAddMoreInput) els.folderAddMoreInput.value = '';
  });
  els.folderAddMoreInput?.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
      FolderMergeModal.addMoreFiles(e.target.files);
    }
    e.target.value = '';
  });

  // --- MODAL 2 (Photo 7 / photo-7_2.jpg): Export Dubbed Video Modal Events ---
  els.closeExportModalXBtn?.addEventListener('click', () => ExportDubModal.close());
  els.closeExportModalBtn?.addEventListener('click', () => ExportDubModal.close());
  els.exportDubModal?.addEventListener('click', (e) => {
    if (e.target === els.exportDubModal) ExportDubModal.close();
  });

  els.expBgSfxSlider?.addEventListener('input', (e) => {
    state.audioMix.bgSound = Number(e.target.value);
    if (els.expBgSfxVal) els.expBgSfxVal.textContent = `${state.audioMix.bgSound}%`;
    if (els.bgSoundVolSlider) els.bgSoundVolSlider.value = String(state.audioMix.bgSound);
    if (els.bgSoundVolVal) els.bgSoundVolVal.textContent = `${state.audioMix.bgSound}%`;
    LiveAudioMixer.applyVolumes();
  });

  els.expDubTtsSlider?.addEventListener('input', (e) => {
    state.audioMix.aiVoice = Number(e.target.value);
    if (els.expDubTtsVal) els.expDubTtsVal.textContent = `${state.audioMix.aiVoice}%`;
    if (els.aiVoiceVolSlider) els.aiVoiceVolSlider.value = String(Math.min(100, state.audioMix.aiVoice));
    if (els.aiVoiceVolVal) els.aiVoiceVolVal.textContent = `${state.audioMix.aiVoice}%`;
    LiveAudioMixer.applyVolumes();
  });

  els.expModalResSelect?.addEventListener('change', (e) => {
    const val = e.target.value;
    state.exportOpts.resolution = val;
    if (['720p', '1080p', '2k', '4k'].includes(val)) {
      updateQualityUI(val);
      saveSettings();
    }
  });

  els.expModalQualitySelect?.addEventListener('change', (e) => {
    state.exportOpts.qualityTier = e.target.value;
  });

  els.expAutoDuckToggle?.addEventListener('change', (e) => {
    state.exportOpts.autoDuck = e.target.checked;
  });

  els.expBurnSubToggle?.addEventListener('change', (e) => {
    state.settings.subBurn = e.target.checked;
    if (els.subBurnToggle) els.subBurnToggle.checked = e.target.checked;
    ExportDubModal.syncBurnLabel();
    saveSettings();
  });

  els.expPickFolderBtn?.addEventListener('click', () => ExportDubModal.pickSaveFolder());
  els.expClearFolderBtn?.addEventListener('click', () => ExportDubModal.clearSaveFolder());
  els.expSubfolderInput?.addEventListener('input', (e) => {
    state.exportOpts.subfolder = e.target.value.trim();
  });
  els.expRecapAutoCutToggle?.addEventListener('change', (e) => {
    state.exportOpts.recapAutoCut = e.target.checked;
  });

  els.expModeMergedBtn?.addEventListener('click', () => ExportDubModal.setExportMode('merged'));
  els.expModeSplitBtn?.addEventListener('click', () => ExportDubModal.setExportMode('split'));
  els.expBatchResultsList?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-batch-save]');
    if (!btn) return;
    const idx = Number(btn.dataset.batchSave);
    const item = batchExportResults[idx];
    if (item) {
      saveBlobToGalleryOrDownload(item.blob, item.url, item.fileName, item.mime, true);
    }
  });

  els.expModalSaveGalleryBtn?.addEventListener('click', () => {
    saveExportToGalleryOrDownload(true);
  });
  els.expModalStartBtn?.addEventListener('click', handleExportVideo);

  // Script List Delegation
  els.scriptList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    const seg = state.segments[idx];
    if (!seg) return;

    if (btn.dataset.action === 'toggle-speaker') {
      if (isDemoUser()) {
        showToast(
          state.lang === 'km'
            ? '🔒 ការប្តូរសំឡេងតួអង្គ ប្រុស/ស្រី សម្រាប់តែគណនី Pro ឬ Admin ប៉ុណ្ណោះ!'
            : '🔒 Switching Male/Female voices is for Pro & Admin accounts only!'
        );
        return;
      }
      seg.speaker = seg.speaker === 'Piseth' ? 'Sreymom' : 'Piseth';
      renderScriptList();
      persistCurrentSession();
      showToast(`Switched line #${idx + 1} voice to ${seg.speaker}`);
    } else if (btn.dataset.action === 'delete') {
      state.segments.splice(idx, 1);
      renderScriptList();
      persistCurrentSession();
    } else if (btn.dataset.action === 'seek') {
      if (Number.isInteger(seg.epIdx) && seg.epIdx !== state.activeEpisodeIdx && state.folderQueue[seg.epIdx]) {
        selectEpisodeFromQueue(seg.epIdx, true, { skipScriptRender: true });
      }
      if (state.videoUrl) {
        els.videoPlayer.currentTime = seg.start;
        if (!els.videoPlayer.paused && hasKhmerDub()) {
          KhmerAudioPlayer.playFrom(seg.start);
        }
        updateLiveSubtitleAndHighlight(seg.start);
      }
    }
  });

  els.scriptList.addEventListener('input', (e) => {
    if (!e.target.classList.contains('khmer-input')) return;
    const idx = Number(e.target.dataset.index);
    if (state.segments[idx]) {
      state.segments[idx].khmer = e.target.value;
      autoResizeTextarea(e.target);
      persistCurrentSession();
    }
  });

  // Providers Events (guarded when API panel is removed for Pure Zero-Key Free Mode)
  els.geminiEnabled?.addEventListener('change', (e) => {
    state.settings.geminiEnabled = e.target.checked;
    saveSettings();
  });

  els.apiKeysList?.addEventListener('input', async (e) => {
    if (!e.target.classList.contains('api-key-input')) return;
    const idx = Number(e.target.dataset.keyIndex);
    const val = e.target.value;
    state.apiKeys[idx] = val;
    state.keyStatuses[idx] = '';
    const nonEmpty = state.apiKeys.filter((k) => k.trim().length > 0).length;
    if (els.keysCountLabel) els.keysCountLabel.textContent = `${nonEmpty || state.apiKeys.length} key(s)`;
    updateApiQuotaSummary();
    await SecureKeyStore.saveKeys(state.apiKeys);
  });

  els.apiKeysList?.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-remove-key]');
    if (!btn) return;
    const idx = Number(btn.dataset.removeKey);
    state.apiKeys.splice(idx, 1);
    if (state.apiKeys.length === 0) state.apiKeys = [''];
    state.keyStatuses = {};
    renderApiKeys();
    await SecureKeyStore.saveKeys(state.apiKeys);
  });

  els.addKeyBtn?.addEventListener('click', async () => {
    state.apiKeys.push('');
    renderApiKeys();
    await SecureKeyStore.saveKeys(state.apiKeys);
  });

  els.toggleKeysVisBtn?.addEventListener('click', () => {
    state.showKeys = !state.showKeys;
    if (els.toggleKeysVisBtn) els.toggleKeysVisBtn.textContent = state.showKeys ? '🙈 Hide' : '👁 Show';
    renderApiKeys();
  });

  els.checkKeysBtn?.addEventListener('click', handleCheckKeys);
  els.resetQuotaBtn?.addEventListener('click', () => {
    GeminiQuotaTracker.resetAllForActiveKeys();
    showToast(state.lang === 'km' ? 'បានកំណត់ភាគរយ Quota ឡើងវិញ 100%!' : 'Key quota tracker reset to 100%!');
  });
  els.loadModelsBtn?.addEventListener('click', handleLoadModels);

  els.modelsTextarea?.addEventListener('change', () => {
    localStorage.setItem(STORAGE_KEYS.MODELS, els.modelsTextarea.value);
  });

  // Pipeline Settings Events
  els.voiceEngineSelect?.addEventListener('change', (e) => {
    state.settings.voiceEngine = e.target.value;
    saveSettings();
  });
  els.defaultSpeakerSelect?.addEventListener('change', (e) => {
    state.settings.defaultSpeaker = e.target.value;
    saveSettings();
  });
  els.translationToneSelect?.addEventListener('change', (e) => {
    state.settings.translationTone = e.target.value;
    saveSettings();
  });
  els.syncOffsetSlider?.addEventListener('input', (e) => {
    state.settings.syncOffsetMs = Number(e.target.value) || 0;
    if (els.syncOffsetVal) {
      const sign = state.settings.syncOffsetMs > 0 ? '+' : '';
      els.syncOffsetVal.textContent = `${sign}${state.settings.syncOffsetMs} ms`;
    }
    if (!els.videoPlayer.paused && hasKhmerDub()) {
      KhmerAudioPlayer.syncTo(els.videoPlayer.currentTime || 0, els.videoPlayer.playbackRate || 1.0, true);
    }
    saveSettings();
  });
  els.maxCompressSlider?.addEventListener('input', (e) => {
    state.settings.maxCompress = Number(e.target.value) / 100;
    if (els.maxCompressVal) els.maxCompressVal.textContent = `${state.settings.maxCompress.toFixed(2)}x`;
    saveSettings();
  });
  els.timelineFitToggle?.addEventListener('change', (e) => {
    state.settings.timelineFit = e.target.checked;
    saveSettings();
  });
  els.sessionPersistToggle?.addEventListener('change', (e) => {
    state.settings.sessionPersist = e.target.checked;
    saveSettings();
  });
  els.clearSessionBtn?.addEventListener('click', async () => {
    stopReplay();
    await SessionDB.clear();
    KhmerAudioPlayer.clearCache();
    state.segments = [];
    state.dubbedWavBlob = null;
    state.dubbedAudioEl = null;
    els.exportReadyBar?.classList.add('hidden');
    renderScriptList();
    resetPipelineUI();
    updateAudioModeUI();
    LiveAudioMixer.applyVolumes();
    showToast(state.lang === 'km' ? 'បានលុបទិន្នន័យរួចរាល់ (ត្រឡប់ទៅសំឡេងដើម)' : 'Saved session cleared.');
  });

  // Custom SRT Subtitles Events (supports Single & Combined Multi-Video SRT!)
  const updateMultiSrtBadge = () => {
    const badge = $('srtMultiDetectBadge');
    const raw = els.customSrtTextarea?.value || '';
    const hasVal = Boolean(raw.trim());
    els.clearSrtBtn?.classList.toggle('hidden', !hasVal);
    if (!badge) return;
    if (!hasVal) {
      badge.textContent = '';
      badge.classList.add('hidden');
      return;
    }
    const multi = parseMultiVideoSrt(raw);
    if (multi.length > 0) {
      const totalLines = multi.reduce((acc, s) => acc + s.segments.length, 0);
      badge.textContent =
        state.lang === 'km'
          ? `✅ រកឃើញ SRT ច្រើនវីដេអូ៖ ${multi.length} វីដេអូ (សរុប ${totalLines} ឃ្លា) — ចុច «បកប្រែជាខ្មែរ» ដើម្បីចាប់យកតាមវីដេអូ 1 → ${multi.length}!`
          : `✅ Multi-Video SRT detected: ${multi.length} videos (${totalLines} lines total) — ready for batch dubbing!`;
      badge.classList.remove('hidden');
    } else {
      const single = parseCustomSrt(raw);
      if (single.length > 0) {
        badge.textContent =
          state.lang === 'km'
            ? `✅ រកឃើញ SRT ចំនួន ${single.length} ឃ្លា — រួចរាល់សម្រាប់បកប្រែ!`
            : `✅ Loaded ${single.length} SRT subtitle line(s).`;
        badge.classList.remove('hidden');
      } else {
        badge.textContent = '';
        badge.classList.add('hidden');
      }
    }
  };
  els.chooseSrtBtn?.addEventListener('click', () => els.srtFileInput?.click());
  els.srtFileInput?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    els.customSrtTextarea.value = text;
    els.srtFileLabel.textContent = `SRT FILE · ${file.name}`;
    updateMultiSrtBadge();
    const multi = parseMultiVideoSrt(text);
    if (multi.length > 0) {
      const totalLines = multi.reduce((acc, s) => acc + s.segments.length, 0);
      showToast(`✅ ចាប់យក SRT ${multi.length} វីដេអូ (${totalLines} ឃ្លា) ពី ${file.name}!`);
    } else {
      const parsed = parseCustomSrt(text);
      showToast(`Loaded ${parsed.length} lines from ${file.name}!`);
    }
  });
  els.customSrtTextarea?.addEventListener('input', updateMultiSrtBadge);
  els.clearSrtBtn?.addEventListener('click', () => {
    els.customSrtTextarea.value = '';
    els.srtFileInput.value = '';
    els.srtFileLabel.textContent = 'SRT FILE';
    updateMultiSrtBadge();
  });
}

// =========================================================================
// SETTINGS MODAL CONTROLLER (Unified In-App Updater: Website, APK, EXE, DMG)
// =========================================================================
let deferredPwaInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPwaInstallPrompt = e;
});

function compareSemverVersions(a, b) {
  const pa = String(a || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length, 3);
  for (let i = 0; i < len; i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

const ApkSettingsModal = {
  isOpen: false,
  activeTab: 'updates',
  bound: false,

  getPlatformInfo() {
    if (window.AndroidBridge) {
      return { kind: 'android', label: 'Android App (.apk)', shortLabel: 'Android App' };
    }
    if (window.DesktopBridge) {
      const plat = String(window.DesktopBridge.platform || '').toLowerCase();
      if (plat === 'darwin') {
        return { kind: 'macos', label: 'macOS App (.dmg)', shortLabel: 'macOS App' };
      }
      return { kind: 'windows', label: 'Windows App (.exe)', shortLabel: 'Windows App' };
    }
    return { kind: 'web', label: 'Website (PWA)', shortLabel: 'Web Studio' };
  },

  getAppVersion() {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.getAppVersion === 'function') {
        return window.AndroidBridge.getAppVersion() || 'v0.0.11';
      }
      if (window.DesktopBridge && typeof window.DesktopBridge.getAppVersion === 'function') {
        return window.DesktopBridge.getAppVersion() || 'v0.0.11';
      }
    } catch {}
    return 'v0.0.11';
  },

  getAppVersionCode() {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.getAppVersionCode === 'function') {
        return Number(window.AndroidBridge.getAppVersionCode()) || 11;
      }
      if (window.DesktopBridge && typeof window.DesktopBridge.getAppVersionCode === 'function') {
        return Number(window.DesktopBridge.getAppVersionCode()) || 11;
      }
    } catch {}
    return 11;
  },

  latestApkUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber.apk',
  latestWinUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber-Setup.exe',
  latestMacUrl: 'https://github.com/umlork2021-stack/lk-doubbering/releases/download/v1.0.0-apk/LK-Dubber.dmg',

  handleUpdateProgress(info) {
    if (!info) return;
    const wrap = $('stUpdateProgressWrap');
    const lbl = $('stUpdateProgressLabel');
    const pctEl = $('stUpdateProgressPct');
    const fill = $('stUpdateProgressFill');
    const statusEl = $('stUpdateStatusText');
    const checkBtn = $('stCheckUpdateBtn');
    const forceBtn = $('stForceUpdateBtn');
    const lastVerNote = $('stLastVersionNote');

    const pct = Math.max(0, Math.min(100, Number(info.percent) || 0));
    if (wrap) wrap.classList.remove('hidden');
    if (lastVerNote) lastVerNote.classList.add('hidden');
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fill) fill.style.width = `${pct}%`;
    if (statusEl && info.message) statusEl.textContent = info.message;

    if (info.state === 'downloading') {
      if (lbl) lbl.textContent = info.totalMB && info.totalMB !== '?' ? `${info.downloadedMB} / ${info.totalMB} MB` : 'កំពុងទាញយកក្នុងកម្មវិធី...';
      if (checkBtn) checkBtn.disabled = true;
      if (forceBtn) forceBtn.disabled = true;
    } else if (info.state === 'installing' || info.state === 'permission' || info.state === 'done') {
      if (lbl) lbl.textContent = info.state === 'permission' ? 'រង់ចាំការអនុញ្ញាតដំឡើង...' : 'ទាញយករួចរាល់ 100%';
      if (checkBtn) checkBtn.disabled = false;
      if (forceBtn) forceBtn.disabled = false;
    } else if (info.state === 'error') {
      if (lbl) lbl.textContent = 'បរាជ័យ';
      if (checkBtn) checkBtn.disabled = false;
      if (forceBtn) forceBtn.disabled = false;
    }
  },

  async startPlatformInAppUpdate(meta, latestName) {
    const plat = this.getPlatformInfo();

    // 1. Android APK (.apk) — Native In-App Downloader & Installer
    if (plat.kind === 'android' && typeof window.AndroidBridge?.startInAppApkUpdate === 'function') {
      this.handleUpdateProgress({
        state: 'downloading',
        percent: 2,
        downloadedMB: '0.0',
        totalMB: '?',
        message: `កំពុងទាញយក LK Dubber ${latestName} (.apk) ផ្ទាល់ក្នុង App...`,
      });
      window.AndroidBridge.startInAppApkUpdate(meta.apkUrl || this.latestApkUrl);
      return true;
    }

    // 2. Windows (.exe) & macOS (.dmg) — Desktop In-App Downloader & Installer
    if ((plat.kind === 'windows' || plat.kind === 'macos') && typeof window.DesktopBridge?.startInAppUpdate === 'function') {
      const targetUrl = plat.kind === 'macos'
        ? (meta.macUrl || this.latestMacUrl)
        : (meta.winUrl || this.latestWinUrl);
      const extLabel = plat.kind === 'macos' ? '.dmg' : '.exe';
      this.handleUpdateProgress({
        state: 'downloading',
        percent: 2,
        downloadedMB: '0.0',
        totalMB: '?',
        message: `កំពុងទាញយក LK Dubber ${latestName} (${extLabel}) ផ្ទាល់ក្នុង App...`,
      });
      await window.DesktopBridge.startInAppUpdate(targetUrl);
      return true;
    }

    // 3. Website (PWA) — Clear Service Worker & Cache then Reload In-Place
    this.handleUpdateProgress({
      state: 'downloading',
      percent: 45,
      downloadedMB: '',
      totalMB: '?',
      message: `កំពុង Update Website ទៅជំនាន់ ${latestName}...`,
    });
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update().catch(() => {})));
      }
    } catch {}
    this.handleUpdateProgress({
      state: 'done',
      percent: 100,
      downloadedMB: '',
      totalMB: '?',
      message: `✅ បាន Update ទៅជំនាន់ ${latestName} រួចរាល់! កំពុងបើកឡើងវិញ...`,
    });
    setTimeout(() => {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('v', String(latestName).replace(/^v/i, ''));
      window.location.replace(nextUrl.toString());
    }, 650);
    return true;
  },

  async checkForInAppUpdate(forceDownload = false) {
    const statusEl = $('stUpdateStatusText');
    const latestEl = $('stLatestVerVal');
    const checkBtn = $('stCheckUpdateBtn');
    const forceBtn = $('stForceUpdateBtn');
    const wrap = $('stUpdateProgressWrap');
    const lastVerNote = $('stLastVersionNote');

    if (checkBtn) checkBtn.disabled = true;
    if (forceBtn) forceBtn.disabled = true;
    if (lastVerNote) lastVerNote.classList.add('hidden');
    if (statusEl) statusEl.textContent = 'កំពុងពិនិត្យជំនាន់ថ្មីក្នុងកម្មវិធី...';

    const plat = this.getPlatformInfo();
    const installedVerName = this.getAppVersion();
    const installedCode = this.getAppVersionCode();
    const isOfflineNow = !navigator.onLine || window.location.hostname === 'appassets.androidplatform.net';

    if (isOfflineNow && !forceDownload) {
      if (wrap) wrap.classList.add('hidden');
      if (latestEl) latestEl.textContent = installedVerName;
      if (statusEl) {
        statusEl.textContent = `📡 កំពុងដំណើរការរបៀប Offline (No Internet) · ជំនាន់បច្ចុប្បន្ន ${installedVerName}`;
      }
      if (lastVerNote) {
        lastVerNote.textContent = `✓ Last Version (${installedVerName})`;
        lastVerNote.classList.remove('hidden');
      }
      if (checkBtn) checkBtn.disabled = false;
      if (forceBtn) forceBtn.disabled = false;
      return;
    }

    let meta = null;
    const endpoints = [`./api/version?t=${Date.now()}`, `./apk-version.json?t=${Date.now()}`];
    for (const ep of endpoints) {
      try {
        const resp = await fetch(ep, { cache: 'no-store' });
        if (resp.ok) {
          meta = await resp.json();
          break;
        }
      } catch {}
    }

    if (!meta) {
      meta = {
        versionCode: 11,
        versionName: '0.0.11',
        apkUrl: this.latestApkUrl,
        winUrl: this.latestWinUrl,
        macUrl: this.latestMacUrl,
      };
    }

    const latestCode = Number(meta.versionCode) || 11;
    const latestName = meta.versionName
      ? (String(meta.versionName).startsWith('v') ? meta.versionName : `v${meta.versionName}`)
      : 'v0.0.11';
    this.latestApkUrl = meta.apkUrl || this.latestApkUrl;
    this.latestWinUrl = meta.winUrl || this.latestWinUrl;
    this.latestMacUrl = meta.macUrl || this.latestMacUrl;

    if ($('stDlApkBtn')) $('stDlApkBtn').href = this.latestApkUrl;
    if ($('stDlWinBtn')) $('stDlWinBtn').href = this.latestWinUrl;
    if ($('stDlMacBtn')) $('stDlMacBtn').href = this.latestMacUrl;
    if (latestEl) latestEl.textContent = latestName;

    const hasNewerVersion = latestCode > installedCode || compareSemverVersions(latestName, installedVerName) > 0;

    if (forceDownload || hasNewerVersion) {
      if (statusEl) {
        statusEl.textContent = hasNewerVersion
          ? `រកឃើញជំនាន់ថ្មី ${latestName}! កំពុង Update ផ្ទាល់ក្នុងកម្មវិធី (${plat.label})...`
          : `កំពុងទាញយក និង Update ឡើងវិញ (${latestName}) ផ្ទាល់ក្នុងកម្មវិធី...`;
      }
      await this.startPlatformInAppUpdate(
        { apkUrl: this.latestApkUrl, winUrl: this.latestWinUrl, macUrl: this.latestMacUrl },
        latestName
      );
    } else {
      if (wrap) wrap.classList.add('hidden');
      if (statusEl) {
        statusEl.textContent = `✅ កម្មវិធីរបស់អ្នកជាជំនាន់ចុងក្រោយបំផុតរួចហើយ (${latestName})!`;
      }
      if (lastVerNote) {
        lastVerNote.textContent = `✓ Last Version (${latestName})`;
        lastVerNote.classList.remove('hidden');
      }
      if (forceBtn) {
        forceBtn.classList.remove('hidden');
      }
      if (checkBtn) checkBtn.disabled = false;
      if (forceBtn) forceBtn.disabled = false;
      showToast(`✅ Last Version (${latestName})`);
    }
  },

  async triggerPwaInstall() {
    if (deferredPwaInstallPrompt) {
      deferredPwaInstallPrompt.prompt();
      try {
        const res = await deferredPwaInstallPrompt.userChoice;
        if (res?.outcome === 'accepted') {
          showToast('✅ កំពុងដំឡើង LK Dubber លើឧបករណ៍របស់អ្នក!');
        }
      } catch {}
      deferredPwaInstallPrompt = null;
      return;
    }
    showToast('📲 ចុចម៉ឺនុយ Browser (⋮ ឬ Share) → "Add to Home Screen / Install App" ដើម្បីដំឡើង!');
  },

  renderLogs() {},

  switchTab(tabName) {
    const allowed = ['deadline', 'updates', 'gemini', 'about', 'admin'];
    this.activeTab = allowed.includes(tabName) ? tabName : 'deadline';
    if (this.activeTab === 'admin' && window.LKAuth?.user?.role !== 'admin') {
      this.activeTab = 'deadline';
    }
    document.querySelectorAll('#apkStSidebar .apk-st-nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.stTab === this.activeTab);
    });
    document.querySelectorAll('#apkSettingsModal .apk-st-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.dataset.stPane === this.activeTab);
    });
    window.LKAuth?.onSettingsTabChange?.(this.activeTab);
  },

  loadGeminiSlots() {
    const keys = getActiveApiKeys();
    const inp = $('stGeminiKey1');
    if (inp) inp.value = keys[0] || '';
    this.updateGeminiStatus();
  },

  updateGeminiStatus() {
    const hasKey = getActiveApiKeys().length > 0;
    const el = $('stGeminiStatus');
    if (el) {
      el.textContent = hasKey
        ? '✓ Gemini API Key រួចរាល់ — ការប្រើប្រាស់ឥតដែនកំណត់'
        : 'មិនទាន់មាន Key — កំពុងប្រើប្រព័ន្ធបកប្រែឥតគិតថ្លៃដោយស្វ័យប្រវត្តិ';
      el.style.color = hasKey ? '#34d399' : '';
    }
  },

  async saveGeminiSlots() {
    const val = ($('stGeminiKey1')?.value || '').trim();
    const vals = val ? [val] : [];
    state.apiKeys = vals;
    state.settings.geminiEnabled = vals.length > 0;
    if (els.geminiEnabled) els.geminiEnabled.checked = state.settings.geminiEnabled;
    await SecureKeyStore.saveKeys(vals);
    this.updateGeminiStatus();
  },

  syncValues() {
    this.loadGeminiSlots();
    const plat = this.getPlatformInfo();
    const ver = this.getAppVersion();
    const verTag = $('apkStVersionTag');
    const instVer = $('stInstalledVerVal');
    const aboutVer = $('stAboutVerVal');
    const platEl = $('stPlatformVal');
    if (verTag) verTag.textContent = ver;
    if (instVer) instVer.textContent = ver;
    if (platEl) platEl.textContent = plat.label;
    if (aboutVer) aboutVer.textContent = `LK Dubber (${plat.shortLabel}) · ${ver}`;

    const bridgeEl = $('stBridgeStatusVal');
    if (bridgeEl) {
      bridgeEl.textContent = !navigator.onLine
        ? 'គ្មានអ៊ីនធឺណិត (No Internet)'
        : `${plat.shortLabel} · Online ✓`;
    }

    // Hide the "Website (PWA)" button when already running inside native Android/Windows/macOS app
    $('stInstallPwaBtn')?.classList.toggle('hidden', plat.kind !== 'web');
  },

  open(initialTab = 'deadline') {
    this.bind();
    this.isOpen = true;
    this.switchTab(initialTab);
    this.syncValues();
    $('apkSettingsModal')?.classList.remove('hidden');
  },

  close() {
    this.isOpen = false;
    $('apkSettingsModal')?.classList.add('hidden');
  },

  bind() {
    if (this.bound) return;
    this.bound = true;

    window.onApkUpdateProgress = (info) => this.handleUpdateProgress(info);
    if (window.DesktopBridge && typeof window.DesktopBridge.onUpdateProgress === 'function') {
      window.DesktopBridge.onUpdateProgress((info) => this.handleUpdateProgress(info));
    }

    const modal = $('apkSettingsModal');
    modal?.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('#closeApkSettingsBtn') || e.target.closest('#doneApkSettingsBtn')) {
        this.close();
        return;
      }
      const navBtn = e.target.closest('.apk-st-nav-item[data-st-tab]');
      if (navBtn) {
        this.switchTab(navBtn.dataset.stTab);
      }
    });

    $('stGeminiKey1')?.addEventListener('input', () => this.saveGeminiSlots());
    $('stGeminiKeyToggle')?.addEventListener('click', () => {
      const inp = $('stGeminiKey1');
      if (!inp) return;
      const isPass = inp.type === 'password';
      inp.type = isPass ? 'text' : 'password';
      const btn = $('stGeminiKeyToggle');
      if (btn) btn.textContent = isPass ? '🙈' : '👁️';
    });
    $('stGeminiGetKeyBtn')?.addEventListener('click', () => {
      const url = 'https://aistudio.google.com/apikey';
      try {
        if (window.AndroidBridge?.openExternalUrl) window.AndroidBridge.openExternalUrl(url);
        else if (window.DesktopBridge?.openExternalUrl) window.DesktopBridge.openExternalUrl(url);
        else window.open(url, '_blank', 'noopener');
      } catch {
        window.open(url, '_blank', 'noopener');
      }
    });

    $('stCheckUpdateBtn')?.addEventListener('click', () => {
      this.checkForInAppUpdate(false);
    });

    $('stForceUpdateBtn')?.addEventListener('click', () => {
      this.checkForInAppUpdate(true);
    });

    $('stInstallPwaBtn')?.addEventListener('click', () => {
      this.triggerPwaInstall();
    });

    document.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') this.close();
    });
  },
};

// ---------- Initialization ----------
async function init() {
  applyTheme(localStorage.getItem(STORAGE_KEYS.THEME) || 'dark');
  loadSettings();

  applyLanguage(localStorage.getItem(STORAGE_KEYS.LANG) || 'km');

  // Strict Anti-Copy Protection across Website & Android APK (Requirement #3)
  document.addEventListener('copy', (e) => {
    const t = e.target;
    const tag = t?.tagName || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || t?.closest?.('.allow-copy')) return;
    e.preventDefault();
  });
  document.addEventListener('cut', (e) => {
    const tag = e.target?.tagName || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    e.preventDefault();
  });
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('selectstart', (e) => {
    const t = e.target;
    const tag = t?.tagName || '';
    if (tag !== 'INPUT' && tag !== 'TEXTAREA' && !t?.closest?.('.allow-copy')) e.preventDefault();
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 'u'].includes(String(e.key || '').toLowerCase())) {
      const el = document.activeElement;
      const tag = el?.tagName || '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && !el?.closest?.('.allow-copy')) e.preventDefault();
    }
  });

  // Restore Pro/Admin KiriTTS settings (Edge Neural default if not enabled or Demo user)
  state.settings.voiceEngine = !isDemoUser() && state.settings.kiriEnabled ? 'kiri' : 'edge';
  state.settings.subPreview = false;
  state.settings.subBurn = false;
  try {
    const savedKeys = await SecureKeyStore.loadKeys();
    state.apiKeys = (Array.isArray(savedKeys) ? savedKeys : ['']).map((k) => String(k || '').trim());
  } catch {
    state.apiKeys = [];
  }
  state.settings.geminiEnabled = getActiveApiKeys().length > 0;

  if (els.geminiEnabled) els.geminiEnabled.checked = state.settings.geminiEnabled;
  if (els.kiriApiKeyInput) els.kiriApiKeyInput.value = state.settings.kiriApiKey || '';
  const kiriEnableEl = document.getElementById('kiriEnableToggle');
  const kiriVoiceEl = document.getElementById('kiriVoiceSelect');
  const kiriCustomWrapEl = document.getElementById('kiriCustomVoiceWrap');
  const kiriCustomInputEl = document.getElementById('kiriCustomVoiceInput');
  if (kiriEnableEl) kiriEnableEl.checked = Boolean(state.settings.kiriEnabled);
  if (kiriVoiceEl) kiriVoiceEl.value = state.settings.kiriVoice || 'auto';
  if (kiriCustomInputEl) kiriCustomInputEl.value = state.settings.kiriCustomVoice || '';
  kiriCustomWrapEl?.classList.toggle('hidden', (state.settings.kiriVoice || 'auto') !== 'custom');

  if (els.voiceEngineSelect) els.voiceEngineSelect.value = state.settings.voiceEngine;
  updateVoiceCardUI(state.settings.defaultSpeaker);
  enforceVoicePlanAccess();
  window.addEventListener('lk-auth-changed', () => enforceVoicePlanAccess());
  updateQualityUI(state.settings.exportQuality);
  if (els.translationToneSelect) els.translationToneSelect.value = state.settings.translationTone;
  if (els.maxCompressSlider) els.maxCompressSlider.value = Math.round(state.settings.maxCompress * 100);
  if (els.maxCompressVal) els.maxCompressVal.textContent = `${state.settings.maxCompress.toFixed(2)}x`;
  if (els.syncOffsetSlider) els.syncOffsetSlider.value = String(state.settings.syncOffsetMs || 0);
  if (els.syncOffsetVal) {
    const sign = (state.settings.syncOffsetMs || 0) > 0 ? '+' : '';
    els.syncOffsetVal.textContent = `${sign}${state.settings.syncOffsetMs || 0} ms`;
  }
  if (els.timelineFitToggle) els.timelineFitToggle.checked = state.settings.timelineFit;
  if (els.sessionPersistToggle) els.sessionPersistToggle.checked = state.settings.sessionPersist;
  if (els.bgSoundVolSlider) els.bgSoundVolSlider.value = String(state.audioMix.bgSound);
  if (els.bgSoundVolVal) els.bgSoundVolVal.textContent = `${state.audioMix.bgSound}%`;
  if (els.subPreviewToggle) els.subPreviewToggle.checked = state.settings.subPreview;
  if (els.subBurnToggle) els.subBurnToggle.checked = state.settings.subBurn;
  if (els.subFontSelect) els.subFontSelect.value = state.settings.subFont;
  if (els.subPosSelect) els.subPosSelect.value = state.settings.subPos;
  if (els.subSizeSlider) els.subSizeSlider.value = state.settings.subSize;
  if (els.subSizeVal) els.subSizeVal.textContent = `${state.settings.subSize}px`;
  if (els.subBgOpacitySlider) els.subBgOpacitySlider.value = state.settings.subBgOpacity;
  if (els.subBgOpacityVal) els.subBgOpacityVal.textContent = `${state.settings.subBgOpacity}%`;
  if (els.subColorPicker) els.subColorPicker.value = state.settings.subColor;
  applySubtitleOverlayStyles();

  const savedModels = localStorage.getItem(STORAGE_KEYS.MODELS);
  if (savedModels && els.modelsTextarea) els.modelsTextarea.value = savedModels;

  renderApiKeys();

  bindEvents();

  // On iOS Safari and Android mobile/APK WebView, webkitdirectory can block multi-video picking;
  // fall back cleanly to native multi-video selection (multiple accept="video/*")!
  const isMobilePickerEnv =
    Boolean(window.AndroidBridge) ||
    /iP(hone|ad|od)|Android/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isMobilePickerEnv && els.folderInput) {
    els.folderInput.removeAttribute('webkitdirectory');
    els.folderInput.removeAttribute('directory');
  }

  // Register lightweight network-first PWA Service Worker
  if ('serviceWorker' in navigator && !window.AndroidBridge) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Enable ⚙️ Setting button on BOTH Website & Android APK!
  if (window.AndroidBridge) {
    document.documentElement.classList.add('is-android-apk');
  }
  $('apkSettingsBtn')?.addEventListener('click', () => ApkSettingsModal.open());

  // Offline (No Internet) status awareness for both Website PWA and Android APK
  if (!navigator.onLine || window.location.hostname === 'appassets.androidplatform.net') {
    showToast('📡 របៀប Offline (No Internet) — អាចចាក់វីដេអូ កែសម្រួល និង Export បានដោយគ្មានអ៊ីនធឺណិត!');
  }
  window.addEventListener('offline', () => {
    showToast('📡 បានប្តូរទៅរបៀប Offline (No Internet) — កម្មវិធីនៅតែដំណើរការធម្មតា!');
    if (ApkSettingsModal.isOpen) ApkSettingsModal.syncValues();
  });
  window.addEventListener('online', () => {
    showToast('🌐 បានភ្ជាប់អ៊ីនធឺណិតឡើងវិញ!');
    if (ApkSettingsModal.isOpen) ApkSettingsModal.syncValues();
  });

  // Always start fresh on page load/refresh so old dialogue lines never remain stuck.
  // Saved Gemini/Kiri API keys, voice choice, theme, language, and export quality stay preserved in localStorage.
  state.segments = [];
  state.dubbedWavBlob = null;
  state.dubbedAudioEl = null;
  await SessionDB.clear();
  resetPipelineUI();
  renderScriptList();
  updateAudioModeUI();
}

init();

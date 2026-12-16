'use strict';
const egoLocale = (() => {
  // Korean, English, Japanese, Simplified Chinese and Traditional Chinese.
  const messages = {
    title: ["인정욕구 채우기", "Feed Your Need for Approval", "承認欲求を満たす", "满足被认可的渴望", "滿足被認可的渴望"],
    logoTop: ["인정욕구", "Feed Your Need", "承認欲求", "满足", "滿足"],
    logoBottom: ["채우기", "for Approval", "を満たす", "被认可的渴望", "被認可的渴望"],
    language: ["언어", "Language", "言語", "语言", "語言"],
    automatic: ["자동", "Automatic", "自動", "自动", "自動"],
    pause: ["멈춤", "Pause", "一時停止", "暂停", "暫停"],
    nextSong: ["다음 곡", "Next tune", "次の曲", "下一曲", "下一曲"],
    skip: ["다음 곡으로 넘기기", "Skip to the next tune", "次の曲へ進む", "跳到下一曲", "跳到下一曲"],
    endShow: ["공연 끝내기", "End show", "公演を終える", "结束演出", "結束演出"],
    encore: ["한 곡 더", "One more tune", "もう一曲", "再来一曲", "再來一曲"],
    home: ["처음으로", "Back to title", "タイトルへ", "返回标题", "回到標題"],
    special: ["트럼펫 두 대", "Twin trumpets", "ダブルトランペット", "双小号", "雙小號"],
    snap: ["보정", "Snap", "補正", "校音", "校音"],
    free: ["자유", "Free", "自由", "自由", "自由"],
    manual: ["직접", "Manual", "手動", "手动", "手動"],
    autoPlay: ["자동", "Auto", "自動", "自动", "自動"],
    lastNote: ["마지막 음을 연주하고 손을 떼세요", "Play the last note, then release.", "最後の音を奏でて、指を離してください。", "奏出最后一个音，然后松手。", "奏出最後一個音，然後放手。"],
    arcade: ["혐규오락실", "Hyeomgyu Arcade", "ヒョムギュのゲーセン", "Hyeomgyu 游戏厅", "Hyeomgyu 電玩遊樂場"],
    arcadeLink: ["혐규오락실 — 다른 게임 하러 가기", "Play other games at Hyeomgyu Arcade", "ヒョムギュのゲーセンで他のゲームを遊ぶ", "去 Hyeomgyu 游戏厅玩其他游戏", "到 Hyeomgyu 電玩遊樂場玩其他遊戲"],
    loading: ["소리 준비 중", "Preparing audio", "音を準備中", "正在准备音频", "正在準備音效"],
    start: ["시작", "Start", "はじめる", "开始", "開始"],
    starting: ["곧 시작", "Starting soon", "まもなく開演", "即将开始", "即將開始"],
    retryAudio: ["소리 로딩 실패 · 다시 시도", "Audio failed · Retry", "音声読込失敗・再試行", "音频加载失败 · 重试", "音效載入失敗 · 重試"],
    audioFail: ["소리를 못 불러왔습니다", "Couldn’t load the audio", "音を読み込めませんでした", "无法加载音频", "無法載入音效"],
    audioMissing: ["소리 파일(audio.js)을 못 찾았습니다", "Audio file not found (audio.js)", "音声ファイル（audio.js）が見つかりません", "找不到音频文件（audio.js）", "找不到音效檔案（audio.js）"],
    audioPack: ["소리 묶음을 못 불러왔습니다", "Couldn’t load the sound pack", "音源を読み込めませんでした", "无法加载音色包", "無法載入音色包"],
    paused: ["잠깐 멈춤", "Paused", "ひと休み", "暂停中", "暫停中"],
    snapHelp: ["코드에 맞는 음으로", "Snap to notes in the chord", "コードの音に合わせる", "自动对准和弦音", "自動對準和弦音"],
    freeHelp: ["짚은 자리 그대로", "Play the exact pitch you touch", "触れた位置の音をそのまま鳴らす", "按在哪儿就奏哪个音", "按在哪裡就奏哪個音"],
    resume: ["계속", "Resume", "再開", "继续演奏", "繼續演奏"],
    credit: ["소리", "Sounds", "音源", "音源", "音源"],
    firstGlass: ["첫 잔", "First Glass", "最初の一杯", "第一杯", "第一杯"],
    lateAutumn: ["늦가을", "Late Autumn", "晩秋", "深秋", "深秋"],
    eveningBreeze: ["저녁 바람", "Evening Breeze", "夕風", "晚风", "晚風"],
    quickSteps: ["빠른 걸음", "Quick Steps", "早足", "快步", "快步"],
    lateLetter: ["늦은 편지", "A Late Letter", "遅い手紙", "迟来的信", "遲來的信"],
    deepWater: ["깊은 물", "Deep Water", "深い水", "深水", "深水"],
    slowStairs: ["느린 계단", "Slow Stairs", "ゆっくり上る階段", "缓缓的阶梯", "緩緩的階梯"],
    redRoof: ["붉은 지붕", "Red Roof", "赤い屋根", "红屋顶", "紅屋頂"],
    allRoads: ["모든 길", "All Roads", "すべての道", "所有的路", "所有的路"],
    rocker: ["흔들 의자", "Rocking Chair", "揺り椅子", "摇椅", "搖椅"],
    lastRide: ["막차", "Last Ride Home", "最終便", "末班车", "末班車"],
    shadow: ["그림자", "Shadow", "影", "影子", "影子"],
    downhill: ["내리막", "Downhill", "下り坂", "下坡", "下坡"],
    nightRun: ["달리는 밤", "Running Through the Night", "夜を駆ける", "奔跑的夜", "奔跑的夜"],
    goodNight: ["잘 자요", "Good Night", "おやすみ", "晚安", "晚安"],
  };
  const tags = ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant'];
  const names = ['한국어', 'English', '日本語', '简体中文', '繁體中文'];
  const storageKey = 'egotrip.language';
  const pickers = document.querySelectorAll('.language-picker');
  let choice = 'auto', column = 0;
  try { choice = localStorage.getItem(storageKey) || 'auto'; } catch {}

  function browserLanguage() {
    for (const tag of [...(navigator.languages || []), navigator.language || '']) {
      const [base, ...parts] = tag.toLowerCase().split(/[-_]/);
      if (base === 'zh') return !parts.includes('hans') && parts.some(p => ['hant', 'tw', 'hk', 'mo'].includes(p)) ? 'zh-Hant' : 'zh-Hans';
      if (tags.includes(base)) return base;
    }
    return 'ko';
  }
  function text(key) { return messages[key][column]; }
  function setText(el, key) {
    el.dataset.msg = key;
    el.textContent = text(key);
  }
  function refresh() {
    if (!tags.includes(choice)) choice = 'auto';
    const detected = browserLanguage();
    column = tags.indexOf(choice === 'auto' ? detected : choice);
    document.documentElement.lang = tags[column];
    document.title = text('title');
    document.querySelector('[property="og:title"]').content = document.title;
    for (const el of document.querySelectorAll('[data-msg]')) el.textContent = text(el.dataset.msg);
    for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', text(el.dataset.label));
    document.getElementById('arcade').title = text('arcade');
    for (const picker of pickers) {
      picker.options[0].text = text('automatic') + ' · ' + names[tags.indexOf(detected)];
      picker.value = choice;
      picker.setAttribute('aria-label', text('language'));
      picker.parentElement.title = text('language') + ' · ' + names[column];
      picker.previousElementSibling.textContent = names[column];
    }
    window.dispatchEvent(new Event('egotrip-language'));
  }
  for (const picker of pickers) {
    for (const [i, tag] of tags.entries()) {
      const option = new Option(names[i], tag);
      option.lang = tag;
      picker.add(option);
    }
    // The title normally starts the show on any tap.
    picker.parentElement.addEventListener('click', event => event.stopPropagation());
    picker.addEventListener('change', () => {
      choice = picker.value;
      try { localStorage.setItem(storageKey, choice); } catch {}
      refresh();
    });
  }
  window.addEventListener('languagechange', refresh);
  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    choice = event.newValue || 'auto';
    refresh();
  });
  refresh();
  return { text, setText };
})();

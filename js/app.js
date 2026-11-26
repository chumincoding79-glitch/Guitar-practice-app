/**
 * All-in-One Acoustic Guitar Chord Book & Song Library
 * Main Application Logic
 * - Spotify-style Library CRUD & Persistence (LocalStorage)
 * - 84 Full Chord Search, Filter & Quick-Add
 * - Audio Playback & Interactive SVG Fretboard
 * - Easy Chord Mode & Playing Practice Mode
 */

class AcousticChordApp {
  constructor() {
    this.chords = window.GUITAR_CHORDS || [];
    this.categories = window.CHORD_CATEGORIES || [];
    this.audio = window.guitarAudio;
    this.renderer = window.fretboardRenderer;

    // 현재 상태
    this.currentChord = null;
    this.isEasyModeActive = false;
    this.currentCategory = 'all';
    this.searchQuery = '';
    this.currentView = 'library'; // 'library' | 'cheatsheet'
    this.theme = localStorage.getItem('guitar_theme') || 'dark';
    this.isStageMode = false;

    // 자동 재생 (시퀀스 재생) 상태
    this.isPlayingSequence = false;
    this.sequenceTimer = null;
    this.sequenceBpm = 75; // BPM 또는 1코드당 지속시간 (약 2.5초)
    this.sequenceIntervalMs = 2400;
    this.isLoopActive = true;

    // 라이브러리 데이터 (LocalStorage)
    this.libraries = [];
    this.currentLibraryId = null;
    this.currentChordIndex = 0; // 현재 곡 내에서 선택된 코드 인덱스

    this.init();
  }

  init() {
    this.bindDOM();
    this.loadLibraries();
    this.initTheme();
    this.bindEvents();
    this.bindKeyboardShortcuts();

    // 초기 코드 선택 (기본 C 코드 또는 첫 번째 곡의 첫 코드)
    const activeLib = this.getCurrentLibrary();
    if (activeLib && activeLib.chords.length > 0) {
      const firstChordId = activeLib.chords[0];
      const found = this.findChordById(firstChordId);
      this.selectChord(found || this.chords[0], false);
    } else {
      this.selectChord(this.chords[0], false);
    }

    this.renderAll();
  }

  // ==========================================
  // 1. 데이터 저장 및 라이브러리 관리 (LocalStorage)
  // ==========================================
  loadLibraries() {
    const saved = localStorage.getItem('guitar_song_libraries_v2');
    if (saved) {
      try {
        this.libraries = JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved libraries', e);
        this.libraries = [];
      }
    }

    // 기본 프리셋 시드 데이터 (최초 실행 시 또는 비어있을 때)
    if (!this.libraries || this.libraries.length === 0) {
      this.libraries = [
        {
          id: 'song_yuika',
          title: '유이카 (Yuika) - 있잖아 (好きだから)',
          memo: '카포 1프렛 추천 / 풋풋한 16비트 스트로크 & 핑거스타일 / 잔잔하게 시작해서 후렴 신나게!',
          createdAt: Date.now(),
          chords: ['C', 'G', 'Am', 'Em', 'F', 'C_over_E', 'Dm7', 'G7']
        },
        {
          id: 'song_canon',
          title: '어쿠스틱 캐논 변주곡 (Canon Progression)',
          memo: '통기타 하행 베이스 런의 정석! (C → B → A → G → F → E → D → G) 엄지로 베이스음을 또렷이 튕겨주세요.',
          createdAt: Date.now() + 1,
          chords: ['C', 'G_over_B', 'Am', 'Em_over_B', 'F', 'C_over_E', 'F_over_G', 'G']
        },
        {
          id: 'song_citypop',
          title: 'City Pop & Jazz Groove (Just the Two of Us)',
          memo: '보사노바 / 네오소울 감성 4마디 명품 루프. 엄지와 검지/중지/약지를 동시에 뜯는 핑거링이 멋집니다.',
          createdAt: Date.now() + 2,
          chords: ['FM7', 'E7', 'Am7', 'C7']
        }
      ];
      this.saveLibraries();
    }

    const savedLastId = localStorage.getItem('guitar_last_active_library');
    if (savedLastId && this.libraries.some(lib => lib.id === savedLastId)) {
      this.currentLibraryId = savedLastId;
    } else {
      this.currentLibraryId = this.libraries[0]?.id || null;
    }
  }

  saveLibraries() {
    localStorage.setItem('guitar_song_libraries_v2', JSON.stringify(this.libraries));
    if (this.currentLibraryId) {
      localStorage.setItem('guitar_last_active_library', this.currentLibraryId);
    }
  }

  getCurrentLibrary() {
    return this.libraries.find(lib => lib.id === this.currentLibraryId) || this.libraries[0] || null;
  }

  findChordById(chordId) {
    return this.chords.find(c => c.id === chordId) || null;
  }

  createSong(title = '새 연습곡') {
    const newSong = {
      id: 'song_' + Date.now(),
      title: title,
      memo: '카포: 0 / 메모를 입력해 보세요 (주법, 템포, 가사 포인트 등)',
      createdAt: Date.now(),
      chords: ['C', 'G', 'Am', 'F']
    };
    this.libraries.unshift(newSong);
    this.currentLibraryId = newSong.id;
    this.currentChordIndex = 0;
    this.saveLibraries();
    this.renderLibrarySidebar();
    this.renderSongDeck();
    
    // 첫 코드 선택
    const firstChord = this.findChordById(newSong.chords[0]);
    if (firstChord) this.selectChord(firstChord, true);

    this.showToast(`'${title}' 곡이 생성되었습니다!`);
  }

  deleteCurrentSong() {
    const song = this.getCurrentLibrary();
    if (!song) return;

    if (confirm(`'${song.title}' 곡을 삭제하시겠습니까?`)) {
      this.stopAutoPlay();
      this.libraries = this.libraries.filter(l => l.id !== song.id);
      if (this.libraries.length === 0) {
        this.createSong('기본 연습곡');
      } else {
        this.currentLibraryId = this.libraries[0].id;
        this.currentChordIndex = 0;
      }
      this.saveLibraries();
      this.renderLibrarySidebar();
      this.renderSongDeck();

      const nextSong = this.getCurrentLibrary();
      if (nextSong && nextSong.chords.length > 0) {
        const c = this.findChordById(nextSong.chords[0]);
        if (c) this.selectChord(c, false);
      }
      this.showToast('곡이 삭제되었습니다.');
    }
  }

  updateSongTitle(newTitle) {
    const song = this.getCurrentLibrary();
    if (!song) return;
    song.title = newTitle.trim() || '무제 연습곡';
    this.saveLibraries();
    this.renderLibrarySidebar();
  }

  updateSongMemo(newMemo) {
    const song = this.getCurrentLibrary();
    if (!song) return;
    song.memo = newMemo;
    this.saveLibraries();
  }

  addChordToCurrentSong(chordId) {
    const song = this.getCurrentLibrary();
    if (!song) return;
    song.chords.push(chordId);
    this.saveLibraries();
    this.renderSongDeck();
    
    // 추가된 코드로 이동
    this.currentChordIndex = song.chords.length - 1;
    const addedChord = this.findChordById(chordId);
    if (addedChord) {
      this.selectChord(addedChord, true);
    }
    this.showToast(`${addedChord?.name || chordId} 코드가 추가되었습니다!`);
  }

  removeChordFromCurrentSong(index) {
    const song = this.getCurrentLibrary();
    if (!song || index < 0 || index >= song.chords.length) return;

    song.chords.splice(index, 1);
    if (this.currentChordIndex >= song.chords.length) {
      this.currentChordIndex = Math.max(0, song.chords.length - 1);
    }
    this.saveLibraries();
    this.renderSongDeck();

    if (song.chords.length > 0) {
      const nextChord = this.findChordById(song.chords[this.currentChordIndex]);
      if (nextChord) this.selectChord(nextChord, false);
    }
  }

  moveChordOrder(index, direction) {
    // direction: -1 (왼쪽/위), 1 (오른쪽/아래)
    const song = this.getCurrentLibrary();
    if (!song) return;

    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= song.chords.length) return;

    const temp = song.chords[index];
    song.chords[index] = song.chords[newIndex];
    song.chords[newIndex] = temp;

    if (this.currentChordIndex === index) {
      this.currentChordIndex = newIndex;
    } else if (this.currentChordIndex === newIndex) {
      this.currentChordIndex = index;
    }

    this.saveLibraries();
    this.renderSongDeck();
  }

  // ==========================================
  // 2. DOM 요소 연결 & 이벤트 바인딩
  // ==========================================
  bindDOM() {
    this.dom = {
      // 뷰 컨테이너
      libraryView: document.getElementById('view-library'),
      cheatsheetView: document.getElementById('view-cheatsheet'),
      btnNavLibrary: document.getElementById('btn-nav-library'),
      btnNavCheatsheet: document.getElementById('btn-nav-cheatsheet'),

      // 테마 및 컨트롤
      btnThemeToggle: document.getElementById('btn-theme-toggle'),
      themeIcon: document.getElementById('theme-icon'),
      btnStageModeToggle: document.getElementById('btn-stage-mode-toggle'),
      stageOverlay: document.getElementById('stage-mode-overlay'),
      btnStageClose: document.getElementById('btn-stage-close'),
      volumeSlider: document.getElementById('volume-slider'),
      volumeValue: document.getElementById('volume-value'),
      strumSpeedSlider: document.getElementById('strum-speed-slider'),
      strumSpeedValue: document.getElementById('strum-speed-value'),

      // 라이브러리 사이드바
      btnNewSong: document.getElementById('btn-new-song'),
      playlistContainer: document.getElementById('playlist-items-container'),

      // 곡 상세 & 덱
      songTitleInput: document.getElementById('song-title-input'),
      songMemoInput: document.getElementById('song-memo-input'),
      btnDeleteSong: document.getElementById('btn-delete-song'),
      chordSequenceContainer: document.getElementById('chord-sequence-container'),
      btnAddChordModalOpen: document.getElementById('btn-add-chord-modal-open'),

      // 시퀀스 플레이어 컨트롤
      btnPlaySequence: document.getElementById('btn-play-sequence'),
      btnPrevChord: document.getElementById('btn-prev-chord'),
      btnNextChord: document.getElementById('btn-next-chord'),
      btnLoopToggle: document.getElementById('btn-loop-toggle'),
      tempoSlider: document.getElementById('tempo-slider'),
      tempoDisplay: document.getElementById('tempo-display'),

      // 메인 상세 패널
      chordDisplayName: document.getElementById('chord-display-name'),
      chordCategoryBadge: document.getElementById('chord-category-badge'),
      chordTonesDisplay: document.getElementById('chord-tones-display'),
      fretboardContainer: document.getElementById('fretboard-svg-container'),
      stageFretboardContainer: document.getElementById('stage-fretboard-container'),
      stageChordName: document.getElementById('stage-chord-name'),
      stageChordTones: document.getElementById('stage-chord-tones'),
      btnEasyModeToggle: document.getElementById('btn-easy-mode-toggle'),
      chordTipContent: document.getElementById('chord-tip-content'),

      // 소리 버튼
      btnStrumDown: document.getElementById('btn-strum-down'),
      btnStrumUp: document.getElementById('btn-strum-up'),
      btnArpeggio: document.getElementById('btn-arpeggio'),

      // 84 치트시트 뷰 요소
      categoryTabsContainer: document.getElementById('category-tabs-container'),
      searchInput: document.getElementById('chord-search-input'),
      cheatsheetGrid: document.getElementById('cheatsheet-grid'),
      cheatsheetCount: document.getElementById('cheatsheet-count'),

      // 코드 추가 모달
      addChordModal: document.getElementById('add-chord-modal'),
      modalCloseBtn: document.getElementById('modal-close-btn'),
      modalSearchInput: document.getElementById('modal-search-input'),
      modalCategoryTabs: document.getElementById('modal-category-tabs'),
      modalChordGrid: document.getElementById('modal-chord-grid'),

      // 토스트 메시지
      toast: document.getElementById('app-toast')
    };
  }

  bindEvents() {
    // 뷰 전환
    this.dom.btnNavLibrary?.addEventListener('click', () => this.switchView('library'));
    this.dom.btnNavCheatsheet?.addEventListener('click', () => this.switchView('cheatsheet'));

    // 테마 토글
    this.dom.btnThemeToggle?.addEventListener('click', () => this.toggleTheme());

    // 확대 모드 (Stage View)
    this.dom.btnStageModeToggle?.addEventListener('click', () => this.toggleStageMode(true));
    this.dom.btnStageClose?.addEventListener('click', () => this.toggleStageMode(false));

    // 볼륨 & 스트로크 속도
    this.dom.volumeSlider?.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      this.audio.setVolume(val);
      if (this.dom.volumeValue) this.dom.volumeValue.textContent = `${Math.round(val * 100)}%`;
    });

    this.dom.strumSpeedSlider?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      this.audio.setStrumSpeed(val);
      if (this.dom.strumSpeedValue) this.dom.strumSpeedValue.textContent = `${val}ms`;
    });

    // 곡 생성 & 삭제
    this.dom.btnNewSong?.addEventListener('click', () => {
      const title = prompt('새 곡의 제목을 입력하세요 (예: 유이카 - 있잖아, 연습곡 1):', '새 연습곡');
      if (title) this.createSong(title);
    });

    this.dom.btnDeleteSong?.addEventListener('click', () => this.deleteCurrentSong());

    // 곡 제목 & 메모 변경
    this.dom.songTitleInput?.addEventListener('change', (e) => this.updateSongTitle(e.target.value));
    this.dom.songMemoInput?.addEventListener('input', (e) => this.updateSongMemo(e.target.value));

    // 시퀀스 컨트롤
    this.dom.btnPlaySequence?.addEventListener('click', () => this.toggleAutoPlay());
    this.dom.btnPrevChord?.addEventListener('click', () => this.navigateChord(-1));
    this.dom.btnNextChord?.addEventListener('click', () => this.navigateChord(1));
    this.dom.btnLoopToggle?.addEventListener('click', () => {
      this.isLoopActive = !this.isLoopActive;
      this.dom.btnLoopToggle.classList.toggle('active', this.isLoopActive);
      this.showToast(this.isLoopActive ? '루프 반복 켜짐' : '루프 반복 꺼짐');
    });

    this.dom.tempoSlider?.addEventListener('input', (e) => {
      const sec = parseFloat(e.target.value);
      this.sequenceIntervalMs = sec * 1000;
      if (this.dom.tempoDisplay) this.dom.tempoDisplay.textContent = `${sec.toFixed(1)}초`;
      if (this.isPlayingSequence) {
        this.restartAutoPlayTimer();
      }
    });

    // 소리 재생 버튼
    this.dom.btnStrumDown?.addEventListener('click', () => this.playCurrentChord('down'));
    this.dom.btnStrumUp?.addEventListener('click', () => this.playCurrentChord('up'));
    this.dom.btnArpeggio?.addEventListener('click', () => this.playCurrentChord('arpeggio'));

    // 약식 모드 토글
    this.dom.btnEasyModeToggle?.addEventListener('click', () => {
      this.isEasyModeActive = !this.isEasyModeActive;
      this.renderMainFretboard();
      this.playCurrentChord('down');
      this.showToast(this.isEasyModeActive ? '약식(간이) 운지법 적용' : '표준 정석 운지법 적용');
    });

    // 84 치트시트 검색
    this.dom.searchInput?.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.renderCheatsheetGrid();
    });

    // 코드 추가 모달 열기/닫기
    this.dom.btnAddChordModalOpen?.addEventListener('click', () => this.openAddChordModal());
    this.dom.modalCloseBtn?.addEventListener('click', () => this.closeAddChordModal());
    this.dom.addChordModal?.addEventListener('click', (e) => {
      if (e.target === this.dom.addChordModal) this.closeAddChordModal();
    });

    // 모달 내 검색
    this.dom.modalSearchInput?.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      this.renderModalChordGrid(q);
    });
  }

  // ==========================================
  // 3. 키보드 단축키 지원 (연주자 편의 극대화)
  // ==========================================
  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // 텍스트 입력 중일 때는 핫키 무시
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        if (e.key === 'Escape') e.target.blur();
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        this.playCurrentChord('down');
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        this.navigateChord(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        this.navigateChord(-1);
      } else if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        this.playCurrentChord('arpeggio');
      } else if (e.key === 'e' || e.key === 'E') {
        if (this.currentChord?.easy) {
          e.preventDefault();
          this.dom.btnEasyModeToggle?.click();
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        this.toggleStageMode(!this.isStageMode);
      } else if (e.key === 'Escape') {
        if (this.isStageMode) this.toggleStageMode(false);
        this.closeAddChordModal();
      } else if (e.key === '/') {
        e.preventDefault();
        if (this.currentView !== 'cheatsheet') {
          this.switchView('cheatsheet');
        }
        this.dom.searchInput?.focus();
      }
    });
  }

  // ==========================================
  // 4. 뷰 전환 & 테마
  // ==========================================
  switchView(viewName) {
    this.currentView = viewName;
    if (viewName === 'library') {
      this.dom.libraryView.style.display = 'grid';
      this.dom.cheatsheetView.style.display = 'none';
      this.dom.btnNavLibrary?.classList.add('active');
      this.dom.btnNavCheatsheet?.classList.remove('active');
    } else {
      this.dom.libraryView.style.display = 'none';
      this.dom.cheatsheetView.style.display = 'block';
      this.dom.btnNavLibrary?.classList.remove('active');
      this.dom.btnNavCheatsheet?.classList.add('active');
      this.renderCheatsheetCategories();
      this.renderCheatsheetGrid();
    }
  }

  initTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    this.updateThemeIcon();
  }

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.theme);
    localStorage.setItem('guitar_theme', this.theme);
    this.updateThemeIcon();
    this.renderMainFretboard();
    this.showToast(this.theme === 'dark' ? '다크 모드로 전환되었습니다' : '화이트 모드로 전환되었습니다');
  }

  updateThemeIcon() {
    if (this.dom && this.dom.themeIcon) {
      this.dom.themeIcon.textContent = this.theme === 'dark' ? '🌙' : '☀️';
    }
  }

  toggleStageMode(enable) {
    this.isStageMode = enable;
    if (this.dom.stageOverlay) {
      this.dom.stageOverlay.style.display = enable ? 'flex' : 'none';
      if (enable) {
        this.renderStageFretboard();
      }
    }
  }

  // ==========================================
  // 5. 코드 선택 및 소리 재생
  // ==========================================
  selectChord(chord, playSound = true) {
    if (!chord) return;
    this.currentChord = chord;
    this.isEasyModeActive = false; // 새 코드 선택 시 기본은 정석 운지

    this.renderChordInfo();
    this.renderMainFretboard();

    if (playSound) {
      this.playCurrentChord('down');
    }
  }

  playCurrentChord(type = 'down') {
    if (!this.currentChord) return;

    const activeChord = (this.isEasyModeActive && this.currentChord.easy) 
      ? this.currentChord.easy 
      : this.currentChord;

    // 스트링 진동 애니메이션 콜백
    const onNotePlay = (strIdx, note) => {
      this.highlightFretboardString(strIdx);
    };

    this.audio.playChord(activeChord.frets, type, onNotePlay);
  }

  highlightFretboardString(strIdx) {
    const stringLines = document.querySelectorAll(`.guitar-fretboard-svg .string-s${strIdx}`);
    stringLines.forEach(line => {
      line.classList.remove('vibrating');
      void line.offsetWidth; // Reflow
      line.classList.add('vibrating');
    });
  }

  // ==========================================
  // 6. UI 렌더링 함수들
  // ==========================================
  renderAll() {
    this.renderLibrarySidebar();
    this.renderSongDeck();
    this.renderChordInfo();
    this.renderMainFretboard();
    this.renderCheatsheetCategories();
    this.renderCheatsheetGrid();
  }

  // 사이드바 곡 플레이리스트 렌더링
  renderLibrarySidebar() {
    if (!this.dom.playlistContainer) return;
    this.dom.playlistContainer.innerHTML = '';

    this.libraries.forEach(lib => {
      const item = document.createElement('div');
      item.className = `playlist-item ${lib.id === this.currentLibraryId ? 'active' : ''}`;
      item.innerHTML = `
        <div class="playlist-item-icon">🎵</div>
        <div class="playlist-item-info">
          <div class="playlist-item-title">${this.escapeHtml(lib.title)}</div>
          <div class="playlist-item-count">${lib.chords.length}개 코드</div>
        </div>
      `;

      item.addEventListener('click', () => {
        this.currentLibraryId = lib.id;
        this.currentChordIndex = 0;
        this.saveLibraries();
        this.renderLibrarySidebar();
        this.renderSongDeck();

        if (lib.chords.length > 0) {
          const first = this.findChordById(lib.chords[0]);
          if (first) this.selectChord(first, true);
        }
      });

      this.dom.playlistContainer.appendChild(item);
    });
  }

  // 곡 상세 및 코드 순서 덱(Deck) 렌더링
  renderSongDeck() {
    const song = this.getCurrentLibrary();
    if (!song) return;

    if (this.dom.songTitleInput) this.dom.songTitleInput.value = song.title;
    if (this.dom.songMemoInput) this.dom.songMemoInput.value = song.memo || '';

    if (!this.dom.chordSequenceContainer) return;
    this.dom.chordSequenceContainer.innerHTML = '';

    if (song.chords.length === 0) {
      this.dom.chordSequenceContainer.innerHTML = `
        <div class="empty-deck-notice">
          등록된 코드가 없습니다. 아래 <strong>[+ 코드 추가]</strong> 버튼을 눌러 연주할 코드를 순서대로 담아보세요!
        </div>
      `;
      return;
    }

    song.chords.forEach((chordId, index) => {
      const chord = this.findChordById(chordId);
      if (!chord) return;

      const card = document.createElement('div');
      card.className = `sequence-chord-card ${index === this.currentChordIndex ? 'active' : ''}`;
      card.innerHTML = `
        <div class="card-order-badge">${index + 1}</div>
        <div class="card-chord-name">${chord.name}</div>
        <div class="card-category-sub">${chord.categoryName}</div>
        <div class="card-controls" onclick="event.stopPropagation();">
          <button class="btn-card-move" data-action="prev" title="앞으로 이동" ${index === 0 ? 'disabled' : ''}>◀</button>
          <button class="btn-card-move" data-action="next" title="뒤로 이동" ${index === song.chords.length - 1 ? 'disabled' : ''}>▶</button>
          <button class="btn-card-del" data-action="delete" title="코드 삭제">✕</button>
        </div>
      `;

      // 카드 클릭 시 해당 코드로 전환 & 소리 재생
      card.addEventListener('click', () => {
        this.currentChordIndex = index;
        this.renderSongDeck();
        this.selectChord(chord, true);
      });

      // 컨트롤 버튼 이벤트
      const btnPrev = card.querySelector('[data-action="prev"]');
      const btnNext = card.querySelector('[data-action="next"]');
      const btnDel = card.querySelector('[data-action="delete"]');

      btnPrev?.addEventListener('click', () => this.moveChordOrder(index, -1));
      btnNext?.addEventListener('click', () => this.moveChordOrder(index, 1));
      btnDel?.addEventListener('click', () => this.removeChordFromCurrentSong(index));

      this.dom.chordSequenceContainer.appendChild(card);
    });
  }

  // 현재 코드 정보 렌더링
  renderChordInfo() {
    if (!this.currentChord) return;

    if (this.dom.chordDisplayName) {
      this.dom.chordDisplayName.textContent = this.currentChord.name;
    }
    if (this.dom.chordCategoryBadge) {
      this.dom.chordCategoryBadge.textContent = this.currentChord.categoryName;
    }
    if (this.dom.chordTonesDisplay) {
      this.dom.chordTonesDisplay.innerHTML = `
        <span class="tones-label">구성음:</span> 
        ${this.currentChord.tones.map(t => `<span class="tone-pill">${t}</span>`).join(' ')}
      `;
    }

    // 약식 토글 버튼 노출 여부
    if (this.dom.btnEasyModeToggle) {
      if (this.currentChord.easy) {
        this.dom.btnEasyModeToggle.style.display = 'inline-flex';
        this.dom.btnEasyModeToggle.textContent = this.isEasyModeActive ? '✦ 표준 운지 보기' : '⚡ 약식(초보자) 운지 보기';
        this.dom.btnEasyModeToggle.classList.toggle('active', this.isEasyModeActive);
      } else {
        this.dom.btnEasyModeToggle.style.display = 'none';
      }
    }

    // 팁 렌더링
    if (this.dom.chordTipContent) {
      const tipText = (this.isEasyModeActive && this.currentChord.easy?.tip) 
        ? this.currentChord.easy.tip 
        : this.currentChord.tip;
      this.dom.chordTipContent.textContent = tipText || '손가락을 곧게 세우고 다른 줄에 닿지 않도록 주의하세요.';
    }

    // 확대 모드 텍스트도 갱신
    if (this.dom.stageChordName) {
      this.dom.stageChordName.textContent = this.currentChord.name;
    }
    if (this.dom.stageChordTones) {
      this.dom.stageChordTones.textContent = `구성음: ${this.currentChord.tones.join(' - ')}`;
    }
  }

  // 메인 지판 SVG 렌더링 및 인터랙션 바인딩
  renderMainFretboard() {
    if (!this.dom.fretboardContainer || !this.currentChord) return;

    const svgHtml = this.renderer.renderMainFretboard(this.currentChord, {
      isEasy: this.isEasyModeActive,
      isLarge: false
    });

    this.dom.fretboardContainer.innerHTML = svgHtml;
    this.bindFretboardInteractiveEvents(this.dom.fretboardContainer);

    if (this.isStageMode) {
      this.renderStageFretboard();
    }
  }

  renderStageFretboard() {
    if (!this.dom.stageFretboardContainer || !this.currentChord) return;
    const svgHtml = this.renderer.renderMainFretboard(this.currentChord, {
      isEasy: this.isEasyModeActive,
      isLarge: true
    });
    this.dom.stageFretboardContainer.innerHTML = svgHtml;
    this.bindFretboardInteractiveEvents(this.dom.stageFretboardContainer);
  }

  // 지판 현/핀 클릭 시 단음 소리 재생
  bindFretboardInteractiveEvents(container) {
    const activeChord = (this.isEasyModeActive && this.currentChord.easy) 
      ? this.currentChord.easy 
      : this.currentChord;

    // 각 현 클릭 이벤트
    const stringGroups = container.querySelectorAll('.interactive-guitar-string, .fret-pin-group');
    stringGroups.forEach(group => {
      group.style.cursor = 'pointer';
      group.addEventListener('click', (e) => {
        e.stopPropagation();
        const strIdx = parseInt(group.getAttribute('data-string-idx'));
        if (!isNaN(strIdx)) {
          const fret = activeChord.frets[strIdx];
          const noteInfo = this.audio.playSingleString(strIdx, fret);
          if (noteInfo) {
            this.highlightFretboardString(strIdx);
            this.showToast(`${6 - strIdx}번 줄: ${noteInfo.fullName} (${Math.round(noteInfo.freq)}Hz)`);
          } else {
            this.showToast(`${6 - strIdx}번 줄: 뮤트(소리 안 남)`);
          }
        }
      });
    });
  }

  // ==========================================
  // 7. 시퀀스 플레이어 (자동 연주 연습 모드)
  // ==========================================
  toggleAutoPlay() {
    if (this.isPlayingSequence) {
      this.stopAutoPlay();
    } else {
      this.startAutoPlay();
    }
  }

  startAutoPlay() {
    const song = this.getCurrentLibrary();
    if (!song || song.chords.length === 0) {
      this.showToast('연주할 코드가 없습니다.');
      return;
    }

    this.isPlayingSequence = true;
    if (this.dom.btnPlaySequence) {
      this.dom.btnPlaySequence.innerHTML = '⏹ 정지 (Stop)';
      this.dom.btnPlaySequence.classList.add('playing');
    }

    // 현재 코드 먼저 연주
    const currentChord = this.findChordById(song.chords[this.currentChordIndex]);
    if (currentChord) this.selectChord(currentChord, true);

    this.restartAutoPlayTimer();
    this.showToast('자동 코드 진행 연습이 시작되었습니다!');
  }

  restartAutoPlayTimer() {
    if (this.sequenceTimer) clearInterval(this.sequenceTimer);
    this.sequenceTimer = setInterval(() => {
      this.stepNextSequenceChord();
    }, this.sequenceIntervalMs);
  }

  stepNextSequenceChord() {
    const song = this.getCurrentLibrary();
    if (!song || song.chords.length === 0) return;

    let nextIndex = this.currentChordIndex + 1;
    if (nextIndex >= song.chords.length) {
      if (this.isLoopActive) {
        nextIndex = 0;
      } else {
        this.stopAutoPlay();
        this.showToast('연습이 완료되었습니다.');
        return;
      }
    }

    this.currentChordIndex = nextIndex;
    this.renderSongDeck();
    const chord = this.findChordById(song.chords[nextIndex]);
    if (chord) {
      this.selectChord(chord, true);
    }
  }

  stopAutoPlay() {
    this.isPlayingSequence = false;
    if (this.sequenceTimer) {
      clearInterval(this.sequenceTimer);
      this.sequenceTimer = null;
    }
    if (this.dom.btnPlaySequence) {
      this.dom.btnPlaySequence.innerHTML = '▶ 전체 순서대로 연습 (Play)';
      this.dom.btnPlaySequence.classList.remove('playing');
    }
  }

  navigateChord(direction) {
    const song = this.getCurrentLibrary();
    if (!song || song.chords.length === 0) return;

    let nextIndex = this.currentChordIndex + direction;
    if (nextIndex < 0) nextIndex = song.chords.length - 1;
    if (nextIndex >= song.chords.length) nextIndex = 0;

    this.currentChordIndex = nextIndex;
    this.renderSongDeck();
    const chord = this.findChordById(song.chords[nextIndex]);
    if (chord) {
      this.selectChord(chord, true);
    }
  }

  // ==========================================
  // 8. 84개 전체 코드 치트시트 모드
  // ==========================================
  renderCheatsheetCategories() {
    if (!this.dom.categoryTabsContainer) return;
    this.dom.categoryTabsContainer.innerHTML = '';

    this.categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = `category-tab-btn ${cat.id === this.currentCategory ? 'active' : ''}`;
      btn.innerHTML = `${cat.name} <span class="cat-count">(${cat.count})</span>`;
      btn.addEventListener('click', () => {
        this.currentCategory = cat.id;
        this.renderCheatsheetCategories();
        this.renderCheatsheetGrid();
      });
      this.dom.categoryTabsContainer.appendChild(btn);
    });
  }

  renderCheatsheetGrid() {
    if (!this.dom.cheatsheetGrid) return;
    this.dom.cheatsheetGrid.innerHTML = '';

    let filtered = this.chords;

    // 카테고리 필터
    if (this.currentCategory !== 'all') {
      filtered = filtered.filter(c => c.category === this.currentCategory);
    }

    // 검색어 필터
    if (this.searchQuery) {
      filtered = filtered.filter(c => {
        const nameMatch = c.name.toLowerCase().includes(this.searchQuery);
        const catMatch = c.categoryName.toLowerCase().includes(this.searchQuery);
        const idMatch = c.id.toLowerCase().includes(this.searchQuery);
        return nameMatch || catMatch || idMatch;
      });
    }

    if (this.dom.cheatsheetCount) {
      this.dom.cheatsheetCount.textContent = `총 ${filtered.length}개 코드`;
    }

    if (filtered.length === 0) {
      this.dom.cheatsheetGrid.innerHTML = `
        <div class="empty-search-notice">
          '${this.escapeHtml(this.searchQuery)}'에 해당하는 코드를 찾을 수 없습니다.
        </div>
      `;
      return;
    }

    filtered.forEach(chord => {
      const card = document.createElement('div');
      card.className = `cheatsheet-chord-card ${this.currentChord?.id === chord.id ? 'active' : ''}`;
      card.innerHTML = `
        <div class="cs-card-header">
          <div class="cs-card-title">${chord.name}</div>
          <span class="cs-card-badge">${chord.categoryName}</span>
        </div>
        <div class="cs-card-fretboard">
          ${this.renderer.renderMiniFretboard(chord)}
        </div>
        <div class="cs-card-tones">${chord.tones.join(' · ')}</div>
        <div class="cs-card-actions" onclick="event.stopPropagation();">
          <button class="btn-cs-play" title="소리 듣기">🔊 듣기</button>
          <button class="btn-cs-add" title="내 곡에 추가">+ 내 곡에 추가</button>
        </div>
      `;

      // 카드 클릭 시 상세 뷰로 이동 & 소리
      card.addEventListener('click', () => {
        this.selectChord(chord, true);
        this.switchView('library');
      });

      // 개별 버튼들
      const btnPlay = card.querySelector('.btn-cs-play');
      const btnAdd = card.querySelector('.btn-cs-add');

      btnPlay?.addEventListener('click', () => {
        this.selectChord(chord, true);
      });

      btnAdd?.addEventListener('click', () => {
        this.addChordToCurrentSong(chord.id);
      });

      this.dom.cheatsheetGrid.appendChild(card);
    });
  }

  // ==========================================
  // 9. 코드 추가 모달 (84개 코드 팝업 선택창)
  // ==========================================
  openAddChordModal() {
    if (!this.dom.addChordModal) return;
    this.dom.addChordModal.style.display = 'flex';
    if (this.dom.modalSearchInput) {
      this.dom.modalSearchInput.value = '';
      this.dom.modalSearchInput.focus();
    }
    this.renderModalCategories();
    this.renderModalChordGrid('');
  }

  closeAddChordModal() {
    if (this.dom.addChordModal) {
      this.dom.addChordModal.style.display = 'none';
    }
  }

  renderModalCategories() {
    if (!this.dom.modalCategoryTabs) return;
    this.dom.modalCategoryTabs.innerHTML = '';

    this.categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = 'modal-tab-btn';
      btn.textContent = `${cat.name} (${cat.count})`;
      btn.addEventListener('click', () => {
        this.dom.modalCategoryTabs.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.filterModalByCategory(cat.id);
      });
      this.dom.modalCategoryTabs.appendChild(btn);
    });
    this.dom.modalCategoryTabs.children[0]?.classList.add('active');
  }

  filterModalByCategory(catId) {
    let list = this.chords;
    if (catId !== 'all') {
      list = list.filter(c => c.category === catId);
    }
    this.renderModalChordGrid('', list);
  }

  renderModalChordGrid(searchQuery = '', customList = null) {
    if (!this.dom.modalChordGrid) return;
    this.dom.modalChordGrid.innerHTML = '';

    let list = customList || this.chords;
    if (searchQuery) {
      list = list.filter(c => c.name.toLowerCase().includes(searchQuery) || c.categoryName.toLowerCase().includes(searchQuery));
    }

    list.forEach(chord => {
      const item = document.createElement('div');
      item.className = 'modal-chord-card';
      item.innerHTML = `
        <div class="mcc-name">${chord.name}</div>
        <div class="mcc-cat">${chord.categoryName}</div>
      `;

      item.addEventListener('click', () => {
        this.addChordToCurrentSong(chord.id);
        this.closeAddChordModal();
      });

      this.dom.modalChordGrid.appendChild(item);
    });
  }

  // ==========================================
  // 10. 유틸리티 (토스트, XSS 방지 등)
  // ==========================================
  showToast(msg) {
    if (!this.dom.toast) return;
    this.dom.toast.textContent = msg;
    this.dom.toast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.dom.toast.classList.remove('show');
    }, 2200);
  }

  escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }
}

// 앱 시작
window.addEventListener('DOMContentLoaded', () => {
  window.acousticApp = new AcousticChordApp();
});

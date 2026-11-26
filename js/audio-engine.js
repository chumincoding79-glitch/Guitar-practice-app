/**
 * Acoustic Guitar Audio Engine (Web Audio API)
 * Karplus-Strong 물리 모델링 합성 알고리즘 + 통기타 바디 우드 공명 필터링
 * 0ms 지연, 외부 의존성 없는 100% 순수 브라우저 합성 사운드
 */

class AcousticGuitarAudioEngine {
  constructor() {
    this.audioCtx = null;
    this.masterGain = null;
    this.bodyFilter = null;
    this.volume = 0.8;
    this.strumSpeed = 30; // ms per string (다운스트로크 기본값)
    this.mode = 'strum'; // 'strum' | 'arpeggio'

    // 표준 튜닝 개방현 기본 주파수 (6번줄 -> 1번줄)
    // 6: E2 (82.41Hz), 5: A2 (110.00Hz), 4: D3 (146.83Hz), 3: G3 (196.00Hz), 2: B3 (246.94Hz), 1: E4 (329.63Hz)
    this.openStringFreqs = [82.4069, 110.0000, 146.8324, 196.0000, 246.9417, 329.6276];
    
    // 현별 음이름 매핑 기준
    this.noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    this.openMidiNotes = [40, 45, 50, 55, 59, 64]; // E2, A2, D3, G3, B3, E4

    this.isPlaying = false;
  }

  // AudioContext 초기화 (사용자 제스처 시 호출)
  initAudio() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContextClass();

      // 마스터 게인
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.audioCtx.currentTime);

      // 통기타 바디 우드 레조넌스 필터 (풍성한 기타 통울림 모사)
      this.bodyFilter = this.audioCtx.createBiquadFilter();
      this.bodyFilter.type = "peaking";
      this.bodyFilter.frequency.setValueAtTime(220, this.audioCtx.currentTime);
      this.bodyFilter.Q.setValueAtTime(1.5, this.audioCtx.currentTime);
      this.bodyFilter.gain.setValueAtTime(3.5, this.audioCtx.currentTime);

      // 컴프레서 (소리가 겹칠 때 클리핑 방지 및 어쿠스틱 서스테인 증폭)
      const compressor = this.audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, this.audioCtx.currentTime);
      compressor.knee.setValueAtTime(10, this.audioCtx.currentTime);
      compressor.ratio.setValueAtTime(4, this.audioCtx.currentTime);
      compressor.attack.setValueAtTime(0.002, this.audioCtx.currentTime);
      compressor.release.setValueAtTime(0.25, this.audioCtx.currentTime);

      this.bodyFilter.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.audioCtx.destination);
    }

    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.audioCtx.currentTime);
    }
  }

  setStrumSpeed(speedMs) {
    this.strumSpeed = Math.max(10, Math.min(200, speedMs));
  }

  /**
   * 특정 줄의 프렛에 대한 주파수와 음이름 계산
   * @param {number} stringIndex 0(6번줄)~5(1번줄)
   * @param {number} fret 프렛 번호 (-1은 뮤트, 0은 개방현)
   */
  getNoteInfo(stringIndex, fret) {
    if (fret < 0) return null;
    const baseFreq = this.openStringFreqs[stringIndex];
    const freq = baseFreq * Math.pow(2, fret / 12);
    const midi = this.openMidiNotes[stringIndex] + fret;
    const noteName = this.noteNames[midi % 12];
    const octave = Math.floor(midi / 12) - 1;
    return {
      freq,
      midi,
      noteName,
      octave,
      fullName: `${noteName}${octave}`
    };
  }

  /**
   * Karplus-Strong 물리 모델링을 활용한 통기타 현 소리 생성
   * @param {number} freq 진동 주파수
   * @param {number} velocity 픽킹 세기 (0.0 ~ 1.0)
   * @param {number} duration 지속 시간 (초)
   */
  createGuitarStringSound(freq, velocity = 0.8, duration = 2.5) {
    if (!this.audioCtx || freq < 20 || freq > 4000) return null;

    const sampleRate = this.audioCtx.sampleRate;
    const period = sampleRate / freq;
    const periodLength = Math.max(1, Math.round(period));
    const totalSamples = Math.round(sampleRate * duration);

    // 오디오 버퍼 생성 (모노)
    const audioBuffer = this.audioCtx.createBuffer(1, totalSamples, sampleRate);
    const channelData = audioBuffer.getChannelData(0);

    // 1단계: 통기타 현을 튕기는 초기 노이즈 임펄스 (Pluck Impulse)
    // 실제 통기타 피크가 금속/나일론 현을 긁을 때 나는 버스트 노이즈 모사
    for (let i = 0; i < periodLength; i++) {
      // 핑크 노이즈 성분의 어쿠스틱 임펄스
      const noise = (Math.random() * 2 - 1) * 0.9;
      // 저음현일수록 약간 더 둥근 어택을 주어 쇠소리를 조절
      const pluckShape = Math.sin((Math.PI * i) / periodLength);
      channelData[i] = noise * pluckShape * velocity;
    }

    // 2단계: Karplus-Strong 피드백 루프 + 감쇠(Decay) 및 로우패스 필터
    // 어쿠스틱 통기타 줄의 특성: 고음역 배음이 저음역보다 빠르게 사라짐
    // 감쇠 계수: 높은 주파수일수록 자연스럽게 서스테인이 짧아짐
    const decayFactor = 0.993 - (freq / 4000) * 0.008;

    for (let i = periodLength; i < totalSamples; i++) {
      const idxPrev = i - periodLength;
      const idxPrevMinus1 = i - periodLength - 1;
      const prevSample = channelData[idxPrev];
      const prevSampleMinus1 = idxPrevMinus1 >= 0 ? channelData[idxPrevMinus1] : 0;

      // 2포인트 이동 평균 로우패스 필터 (현의 진동 에너지 손실 모사)
      const filtered = (prevSample + prevSampleMinus1) * 0.5;
      channelData[i] = filtered * decayFactor;
    }

    // 버퍼 소스 노드 생성
    const source = this.audioCtx.createBufferSource();
    source.buffer = audioBuffer;

    // 개별 스트링 게인 노드 (피크 어택 볼륨 제어)
    const stringGain = this.audioCtx.createGain();
    stringGain.gain.setValueAtTime(velocity, this.audioCtx.currentTime);

    // 하이패스 필터 (불필요한 초저역 럼블 제거)
    const highpass = this.audioCtx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.setValueAtTime(60, this.audioCtx.currentTime);

    source.connect(stringGain);
    stringGain.connect(highpass);
    highpass.connect(this.bodyFilter);

    return { source, gain: stringGain };
  }

  /**
   * 단일 현 개별 튕기기 (지판에서 클릭 시)
   * @param {number} stringIndex 0(6번줄)~5(1번줄)
   * @param {number} fret 프렛 번호 (-1이면 뮤트)
   */
  playSingleString(stringIndex, fret) {
    this.initAudio();
    if (fret < 0) return null;

    const note = this.getNoteInfo(stringIndex, fret);
    if (!note) return null;

    const sound = this.createGuitarStringSound(note.freq, 0.9, 2.5);
    if (sound) {
      sound.source.start(this.audioCtx.currentTime);
    }
    return note;
  }

  /**
   * 전체 코드 스트로크 재생 (위에서 아래로 챠라랑~)
   * @param {Array<number>} frets [string6, string5, string4, string3, string2, string1]
   * @param {string} type 'down' | 'up' | 'arpeggio'
   * @param {Function} onNotePlay 각 줄이 울릴 때 콜백 (stringIndex)
   */
  playChord(frets, type = 'down', onNotePlay = null) {
    this.initAudio();
    if (!frets || frets.length !== 6) return;

    const now = this.audioCtx.currentTime;
    const delayPerString = (type === 'arpeggio' ? 140 : this.strumSpeed) / 1000;

    // 연주할 유효 현 인덱스 추출
    let stringIndices = [0, 1, 2, 3, 4, 5];
    if (type === 'up') {
      stringIndices = [5, 4, 3, 2, 1, 0];
    }

    let playedCount = 0;
    stringIndices.forEach((strIdx) => {
      const fret = frets[strIdx];
      if (fret >= 0) {
        const note = this.getNoteInfo(strIdx, fret);
        if (note) {
          const stringDelay = playedCount * delayPerString;
          const startTime = now + stringDelay;

          // 저음현(6,5)은 약간 더 묵직하게, 고음현(1,2)은 맑고 또렷하게 벨로시티 미세 조절
          const stringVelocity = 0.75 + (strIdx * 0.04);
          const sound = this.createGuitarStringSound(note.freq, stringVelocity, 3.0);

          if (sound) {
            sound.source.start(startTime);

            if (onNotePlay) {
              setTimeout(() => {
                onNotePlay(strIdx, note);
              }, stringDelay * 1000);
            }
          }
          playedCount++;
        }
      }
    });
  }
}

// 전역 인스턴스 등록
if (typeof window !== "undefined") {
  window.guitarAudio = new AcousticGuitarAudioEngine();
}

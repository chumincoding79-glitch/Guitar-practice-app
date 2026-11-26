/**
 * High-Resolution SVG Guitar Fretboard Renderer
 * 6번 줄(E)부터 1번 줄(e)까지 실제 기타 현 두께, 너트, 프렛 와이어,
 * 인레이 포지션 마크, 바레 막대, 손가락 번호(1:검지, 2:중지, 3:약지, 4:소지, T:엄지),
 * 개방현(O), 뮤트(X), 스트링 클릭 소리 재생까지 완벽 지원
 */

class FretboardRenderer {
  constructor() {
    this.numStrings = 6;
    this.numFrets = 5; // 화면에 보여줄 프렛 개수 (보통 4~5프렛)
  }

  /**
   * 대형 메인 지판 SVG 생성
   * @param {Object} chord 코드 객체
   * @param {Object} options 설정 { showNoteNames: false, isEasy: false, isLarge: false }
   * @returns {string} SVG 문자열
   */
  renderMainFretboard(chord, options = {}) {
    if (!chord) return '';

    const isEasy = options.isEasy && chord.easy;
    const activeChord = isEasy ? chord.easy : chord;

    const frets = activeChord.frets; // [str6, str5, str4, str3, str2, str1]
    const fingers = activeChord.fingers || [0, 0, 0, 0, 0, 0];
    const barres = activeChord.barres || [];
    const baseFret = activeChord.baseFret || 1;

    // SVG 캔버스 규격
    const width = options.isLarge ? 420 : 360;
    const height = options.isLarge ? 520 : 450;
    const topMargin = 70; // 상단 뮤트/개방현 마크 영역
    const bottomMargin = 40;
    const leftMargin = 60; // 좌측 시작 프렛 라벨 및 6번줄 여백
    const rightMargin = 40;

    const boardWidth = width - leftMargin - rightMargin;
    const boardHeight = height - topMargin - bottomMargin;

    const stringSpacing = boardWidth / (this.numStrings - 1);
    const fretSpacing = boardHeight / this.numFrets;

    // 실제 기타 현 두께 (6번줄: 4.2px ~ 1번줄: 1.5px)
    const stringGauges = [4.2, 3.4, 2.8, 2.2, 1.8, 1.3];

    let svg = `<svg class="guitar-fretboard-svg" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${chord.name} 기타 코드 다이어그램">`;

    // 1. 지판 목재 배경 텍스처 (로즈우드/에보니 톤의 따뜻하고 고급스러운 그라데이션)
    svg += `
      <defs>
        <linearGradient id="fretboardWood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--fretboard-wood-1, #241c18)" />
          <stop offset="100%" stop-color="var(--fretboard-wood-2, #18120f)" />
        </linearGradient>
        <linearGradient id="nutGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fdfbf7" />
          <stop offset="50%" stop-color="#dfd7ca" />
          <stop offset="100%" stop-color="#b8ad9a" />
        </linearGradient>
        <radialGradient id="inlayDotGradient" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="70%" stop-color="#e2e8f0" />
          <stop offset="100%" stop-color="#94a3b8" />
        </radialGradient>
        <filter id="fretGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="rgba(0,0,0,0.4)" />
        </filter>
        <filter id="pinShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="rgba(0,0,0,0.5)" />
        </filter>
      </defs>
    `;

    // 지판 본체 배경 (둥근 모서리)
    svg += `
      <rect x="${leftMargin - 12}" y="${topMargin - 4}" 
            width="${boardWidth + 24}" height="${boardHeight + 8}" 
            rx="8" fill="url(#fretboardWood)" 
            stroke="var(--fretboard-border, #3a2e28)" stroke-width="2" />
    `;

    // 2. 포지션 마크 (3, 5, 7, 9, 12 프렛 인레이)
    // 현재 baseFret 기준으로 지판 내에 해당하는 프렛에 닷 그리기
    for (let f = 1; f <= this.numFrets; f++) {
      const actualFret = baseFret + f - 1;
      const fretCenterY = topMargin + (f - 0.5) * fretSpacing;
      const boardCenterX = leftMargin + boardWidth / 2;

      if ([3, 5, 7, 9, 15, 17, 19, 21].includes(actualFret)) {
        svg += `
          <circle cx="${boardCenterX}" cy="${fretCenterY}" r="6.5" 
                  fill="url(#inlayDotGradient)" opacity="0.85" />
        `;
      } else if (actualFret === 12) {
        // 12프렛은 시그니처 더블 닷 (Double Dot)
        const offset = stringSpacing * 0.9;
        svg += `
          <circle cx="${boardCenterX - offset}" cy="${fretCenterY}" r="5.5" fill="url(#inlayDotGradient)" opacity="0.9" />
          <circle cx="${boardCenterX + offset}" cy="${fretCenterY}" r="5.5" fill="url(#inlayDotGradient)" opacity="0.9" />
        `;
      }
    }

    // 3. 프렛 가로줄 (Fret Wires)
    for (let f = 0; f <= this.numFrets; f++) {
      const y = topMargin + f * fretSpacing;

      if (f === 0) {
        if (baseFret === 1) {
          // 1프렛 시작일 때: 두꺼운 통기타 상단 너트(Bone Nut)
          svg += `
            <rect x="${leftMargin - 12}" y="${y - 8}" 
                  width="${boardWidth + 24}" height="10" 
                  rx="3" fill="url(#nutGradient)" filter="url(#fretGlow)" />
          `;
        } else {
          // 하이코드일 때: 일반 프렛 와이어
          svg += `
            <line x1="${leftMargin - 10}" y1="${y}" x2="${leftMargin + boardWidth + 10}" y2="${y}" 
                  stroke="var(--fret-wire, #94a3b8)" stroke-width="3" stroke-linecap="round" />
          `;
        }
      } else {
        // 프렛 와이어 메탈릭 라인
        svg += `
          <line x1="${leftMargin - 8}" y1="${y}" x2="${leftMargin + boardWidth + 8}" y2="${y}" 
                stroke="var(--fret-wire, #64748b)" stroke-width="2.2" stroke-linecap="round" />
          <line x1="${leftMargin - 8}" y1="${y - 0.7}" x2="${leftMargin + boardWidth + 8}" y2="${y - 0.7}" 
                stroke="rgba(255,255,255,0.4)" stroke-width="0.8" />
        `;
      }
    }

    // 4. 시작 프렛 번호 표기 (baseFret > 1일 때 좌측에 "3fr", "4fr" 등)
    if (baseFret > 1) {
      svg += `
        <text x="${leftMargin - 22}" y="${topMargin + fretSpacing * 0.6}" 
              class="fret-number-text" 
              text-anchor="middle" font-size="16" font-weight="800" 
              fill="var(--accent-color, #10b981)">${baseFret}fr</text>
      `;
    }

    // 5. 프렛 세로줄 (기타 6현: 6번줄 E부터 1번줄 e까지)
    for (let s = 0; s < this.numStrings; s++) {
      const x = leftMargin + s * stringSpacing;
      const gauge = stringGauges[s];
      const stringNum = 6 - s;
      const fretVal = frets[s];

      // 현 줄 렌더링 (클릭 가능한 인터랙티브 그룹)
      svg += `
        <g class="interactive-guitar-string" data-string-idx="${s}" data-fret="${fretVal}">
          <!-- 터치 영역 확장을 위한 투명 패딩 바 -->
          <line x1="${x}" y1="${topMargin - 15}" x2="${x}" y2="${topMargin + boardHeight + 10}" 
                stroke="transparent" stroke-width="20" class="string-hitbox" />
          
          <!-- 실제 현 그래픽 (니켈/브론즈 와운드 스트링) -->
          <line x1="${x}" y1="${topMargin}" x2="${x}" y2="${topMargin + boardHeight}" 
                stroke="var(--string-color, #d1d5db)" stroke-width="${gauge}" 
                stroke-linecap="round" class="string-visual string-s${s}" />
          
          <!-- 현 하이라이트 반사광 -->
          <line x1="${x - 0.5}" y1="${topMargin}" x2="${x - 0.5}" y2="${topMargin + boardHeight}" 
                stroke="rgba(255,255,255,0.4)" stroke-width="${Math.max(0.6, gauge * 0.3)}" />
        </g>
      `;

      // 6. 상단 개방현(O) / 뮤트(X) 심볼 표시
      const markY = topMargin - 26;
      if (fretVal === -1) {
        // 뮤트 (X) - 세련된 레드/오렌지 크로스
        svg += `
          <g class="string-mark mute-mark" transform="translate(${x}, ${markY})">
            <circle cx="0" cy="0" r="11" fill="var(--mute-bg, rgba(239, 68, 68, 0.15))" stroke="var(--mute-color, #ef4444)" stroke-width="1.8" />
            <path d="M -5 -5 L 5 5 M 5 -5 L -5 5" stroke="var(--mute-color, #ef4444)" stroke-width="2.2" stroke-linecap="round" />
          </g>
        `;
      } else if (fretVal === 0) {
        // 개방현 (O) - 맑고 화사한 에메랄드/그린 링
        svg += `
          <g class="string-mark open-mark" transform="translate(${x}, ${markY})">
            <circle cx="0" cy="0" r="11" fill="var(--open-bg, rgba(16, 185, 129, 0.15))" stroke="var(--open-color, #10b981)" stroke-width="2.2" />
            <circle cx="0" cy="0" r="4" fill="var(--open-color, #10b981)" />
          </g>
        `;
      } else {
        // 줄 번호 또는 튜닝 음이름 (작게 가이드)
        const noteName = ['E', 'A', 'D', 'G', 'B', 'e'][s];
        svg += `
          <text x="${x}" y="${markY + 4}" text-anchor="middle" font-size="12" font-weight="700" 
                fill="var(--text-muted, #9ca3af)">${noteName}</text>
        `;
      }

      // 하단 줄 번호 표시 (6, 5, 4, 3, 2, 1)
      svg += `
        <text x="${x}" y="${topMargin + boardHeight + 24}" text-anchor="middle" 
              font-size="12" font-weight="700" fill="var(--string-label, #6b7280)">${stringNum}줄</text>
      `;
    }

    // 7. 바레(Barre) 막대 렌더링 (여러 줄을 1번 손가락 등으로 눕혀 누르는 부분)
    if (barres && barres.length > 0) {
      barres.forEach(barre => {
        // barre: { fret: 1, fromString: 6, toString: 1, finger: 1 }
        // string 6은 index 0, string 1은 index 5
        const fromIdx = 6 - barre.fromString;
        const toIdx = 6 - barre.toString;
        const relativeFret = barre.fret - baseFret + 1;

        if (relativeFret >= 1 && relativeFret <= this.numFrets) {
          const x1 = leftMargin + fromIdx * stringSpacing;
          const x2 = leftMargin + toIdx * stringSpacing;
          const y = topMargin + (relativeFret - 0.5) * fretSpacing;
          const barreWidth = Math.abs(x2 - x1) + 26;
          const startX = Math.min(x1, x2) - 13;

          svg += `
            <g class="barre-group" filter="url(#pinShadow)">
              <!-- 둥근 캡슐 바레 막대 -->
              <rect x="${startX}" y="${y - 14}" width="${barreWidth}" height="28" rx="14" 
                    fill="var(--barre-color, #10b981)" opacity="0.92" />
              <!-- 바레 텍스트: 손가락 번호 및 바레 표시 -->
              <text x="${(x1 + x2) / 2}" y="${y + 5}" text-anchor="middle" 
                    font-size="14" font-weight="900" fill="#ffffff">
                ${barre.finger || 1}
              </text>
            </g>
          `;
        }
      });
    }

    // 8. 개별 운지 핀 (Fingering Pins)
    for (let s = 0; s < this.numStrings; s++) {
      const fretVal = frets[s];
      const fingerVal = fingers[s];

      if (fretVal > 0) {
        const relativeFret = fretVal - baseFret + 1;

        // 바레에 포함된 음인지 확인 (바레의 시작과 끝이 아닌 중간 현은 바레로 커버되므로 중복 핀 생략 가능하나, 팁 제공을 위해 렌더링)
        const isCoveredByBarre = barres.some(b => {
          const fromIdx = 6 - b.fromString;
          const toIdx = 6 - b.toString;
          const minIdx = Math.min(fromIdx, toIdx);
          const maxIdx = Math.max(fromIdx, toIdx);
          return b.fret === fretVal && s >= minIdx && s <= maxIdx && (fingerVal === (b.finger || 1) || fingerVal === 0);
        });

        if (relativeFret >= 1 && relativeFret <= this.numFrets) {
          const cx = leftMargin + s * stringSpacing;
          const cy = topMargin + (relativeFret - 0.5) * fretSpacing;

          // 바레 막대 위에 그대로 겹치는 같은 손가락은 깔끔함을 위해 바레 막대가 이미 보여주므로 넘김
          if (isCoveredByBarre) {
            continue;
          }

          // 손가락 라벨 (1: 검지, 2: 중지, 3: 약지, 4: 소지, T: 엄지)
          let fingerLabel = fingerVal ? String(fingerVal) : '';
          const isThumb = fingerVal === 'T' || fingerVal === 't';
          const pinColor = isThumb ? 'var(--thumb-pin-color, #f59e0b)' : 'var(--finger-pin-color, #3b82f6)';

          svg += `
            <g class="fret-pin-group" filter="url(#pinShadow)" data-string-idx="${s}" data-fret="${fretVal}">
              <circle cx="${cx}" cy="${cy}" r="15" fill="${pinColor}" 
                      stroke="#ffffff" stroke-width="2.5" class="fret-pin-circle" />
              <text x="${cx}" y="${cy + 5.5}" text-anchor="middle" 
                    font-size="15" font-weight="900" fill="#ffffff" class="fret-pin-text">
                ${fingerLabel}
              </text>
            </g>
          `;
        }
      }
    }

    svg += `</svg>`;
    return svg;
  }

  /**
   * 84개 코드 그리드용 초경량 미니 지판 SVG 생성
   * @param {Object} chord 코드 객체
   * @returns {string} 미니 SVG 문자열
   */
  renderMiniFretboard(chord) {
    if (!chord) return '';
    const frets = chord.frets;
    const baseFret = chord.baseFret || 1;
    const barres = chord.barres || [];

    const w = 120;
    const h = 135;
    const top = 22;
    const left = 20;
    const bw = 80;
    const bh = 95;
    const numFrets = 4;
    const strSpacing = bw / 5;
    const fretSpacing = bh / numFrets;

    let svg = `<svg class="mini-fretboard-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">`;

    // 지판 판자
    svg += `
      <rect x="${left - 4}" y="${top}" width="${bw + 8}" height="${bh}" rx="4" 
            fill="var(--mini-wood, #27201c)" stroke="var(--mini-border, #453730)" stroke-width="1.2" />
    `;

    // 너트 or 상단 라인
    if (baseFret === 1) {
      svg += `<rect x="${left - 4}" y="${top - 3}" width="${bw + 8}" height="4.5" fill="#f1ece1" rx="1.5" />`;
    } else {
      svg += `<line x1="${left - 3}" y1="${top}" x2="${left + bw + 3}" y2="${top}" stroke="#cbd5e1" stroke-width="2" />`;
      svg += `<text x="${left - 10}" y="${top + fretSpacing * 0.7}" font-size="10" font-weight="800" fill="var(--accent-color, #10b981)" text-anchor="middle">${baseFret}f</text>`;
    }

    // 프렛선
    for (let f = 1; f <= numFrets; f++) {
      const y = top + f * fretSpacing;
      svg += `<line x1="${left - 3}" y1="${y}" x2="${left + bw + 3}" y2="${y}" stroke="var(--mini-fret, #64748b)" stroke-width="1" />`;
    }

    // 세로줄
    for (let s = 0; s < 6; s++) {
      const x = left + s * strSpacing;
      svg += `<line x1="${x}" y1="${top}" x2="${x}" y2="${top + bh}" stroke="var(--mini-string, #cbd5e1)" stroke-width="${1.8 - s * 0.2}" />`;

      // O / X 표기
      const fVal = frets[s];
      if (fVal === -1) {
        svg += `<text x="${x}" y="${top - 7}" font-size="9" font-weight="900" fill="#ef4444" text-anchor="middle">×</text>`;
      } else if (fVal === 0) {
        svg += `<circle cx="${x}" cy="${top - 10}" r="3.2" fill="none" stroke="#10b981" stroke-width="1.4" />`;
      }
    }

    // 바레 미니
    if (barres && barres.length > 0) {
      barres.forEach(b => {
        const fromIdx = 6 - b.fromString;
        const toIdx = 6 - b.toString;
        const relF = b.fret - baseFret + 1;
        if (relF >= 1 && relF <= numFrets) {
          const x1 = left + fromIdx * strSpacing;
          const x2 = left + toIdx * strSpacing;
          const y = top + (relF - 0.5) * fretSpacing;
          const minX = Math.min(x1, x2) - 5;
          const bW = Math.abs(x2 - x1) + 10;
          svg += `<rect x="${minX}" y="${y - 4.5}" width="${bW}" height="9" rx="4.5" fill="#10b981" opacity="0.9" />`;
        }
      });
    }

    // 핀 미니
    for (let s = 0; s < 6; s++) {
      const fVal = frets[s];
      if (fVal > 0) {
        const relF = fVal - baseFret + 1;
        if (relF >= 1 && relF <= numFrets) {
          const cx = left + s * strSpacing;
          const cy = top + (relF - 0.5) * fretSpacing;
          // 바레 겹침 확인
          const isBarre = barres.some(b => b.fret === fVal && s >= Math.min(6 - b.fromString, 6 - b.toString) && s <= Math.max(6 - b.fromString, 6 - b.toString));
          if (!isBarre) {
            svg += `<circle cx="${cx}" cy="${cy}" r="4.8" fill="#3b82f6" stroke="#ffffff" stroke-width="1" />`;
          }
        }
      }
    }

    svg += `</svg>`;
    return svg;
  }
}

// 전역 인스턴스 등록
if (typeof window !== "undefined") {
  window.fretboardRenderer = new FretboardRenderer();
}

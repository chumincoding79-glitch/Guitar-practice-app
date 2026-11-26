/**
 * All-in-One Acoustic Guitar Chord Book - Chord Data (총 84개 코드 완벽 수록)
 * 1. Major (12개)
 * 2. Minor (12개)
 * 3. Dominant 7 (12개)
 * 4. Major 7 (12개)
 * 5. Minor 7 (12개)
 * 6. Tension & Suspended (16개)
 * 7. Slash (8개)
 * Total: 84 Chords
 */

const GUITAR_CHORDS = [
  // ==========================================
  // 1. 기본 메이저 (Major) - 12개
  // ==========================================
  {
    id: "C",
    name: "C",
    category: "major",
    categoryName: "기본 메이저",
    frets: [-1, 3, 2, 0, 1, 0],
    fingers: [0, 3, 2, 0, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["C", "E", "G"],
    tip: "1번 손가락(검지)이 1번 현에 닿아 소리가 죽지 않도록 손가락 마디를 직각으로 바짝 세워주세요. 6번 줄은 엄지로 살짝 뮤트합니다."
  },
  {
    id: "CSharp_Db",
    name: "C# / Db",
    category: "major",
    categoryName: "기본 메이저",
    frets: [-1, 4, 6, 6, 6, 4],
    fingers: [0, 1, 3, 3, 3, 1],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 5, toString: 1, finger: 1 }],
    tones: ["C#", "F", "G#"],
    tip: "4프렛 5현 A형 바레 코드입니다. 3번 손가락으로 2,3,4번 줄을 눕혀 잡거나, 2·3·4번 손가락을 모아 잡으세요.",
    easy: {
      name: "약식 C# / Db",
      frets: [-1, -1, 3, 1, 2, 1],
      fingers: [0, 0, 3, 1, 2, 1],
      baseFret: 1,
      barres: [{ fret: 1, fromString: 3, toString: 1, finger: 1 }],
      tip: "약식 운지: 1프렛에서 1,2,3번 줄을 검지 미니 바레로 잡고 4번 줄 3프렛을 약지로 누릅니다. 5,6번 줄은 치지 않습니다."
    }
  },
  {
    id: "D",
    name: "D",
    category: "major",
    categoryName: "기본 메이저",
    frets: [-1, -1, 0, 2, 3, 2],
    fingers: [0, 0, 0, 1, 3, 2],
    baseFret: 1,
    barres: [],
    tones: ["D", "F#", "A"],
    tip: "오픈 D코드입니다. 엄지손가락으로 5, 6번 줄을 가볍게 건드려 뮤트해 주면 아주 맑고 경쾌한 사운드가 납니다."
  },
  {
    id: "DSharp_Eb",
    name: "D# / Eb",
    category: "major",
    categoryName: "기본 메이저",
    frets: [-1, 6, 8, 8, 8, 6],
    fingers: [0, 1, 3, 3, 3, 1],
    baseFret: 6,
    barres: [{ fret: 6, fromString: 5, toString: 1, finger: 1 }],
    tones: ["D#", "G", "A#"],
    tip: "6프렛 A형 바레 코드입니다. 1번 손가락으로 6프렛 1~5번 줄을 누르고 3번 손가락으로 8프렛 3현을 잡습니다.",
    easy: {
      name: "약식 D# / Eb",
      frets: [-1, -1, 5, 3, 4, 3],
      fingers: [0, 0, 4, 1, 3, 2],
      baseFret: 3,
      barres: [],
      tip: "약식 운지: 3프렛 D폼 형태입니다. 5,6번 줄을 생략하고 1~4번 줄만 튕겨주면 소리가 깔끔합니다."
    }
  },
  {
    id: "E",
    name: "E",
    category: "major",
    categoryName: "기본 메이저",
    frets: [0, 2, 2, 1, 0, 0],
    fingers: [0, 2, 3, 1, 0, 0],
    baseFret: 1,
    barres: [],
    tones: ["E", "G#", "B"],
    tip: "통기타의 웅장함을 가장 잘 보여주는 6줄 전체 개방 코드입니다. 시원하게 스트로크해 보세요!"
  },
  {
    id: "F",
    name: "F",
    category: "major",
    categoryName: "기본 메이저",
    frets: [1, 3, 3, 2, 1, 1],
    fingers: [1, 3, 4, 2, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 6, toString: 1, finger: 1 }],
    tones: ["F", "A", "C"],
    tip: "기타 입문의 첫 관문! 검지의 바닥면이 아닌 측면 뼈 부분으로 1프렛을 누르고, 기타 바디를 몸 쪽으로 살짝 당겨 지렛대 원리를 활용하세요.",
    easy: {
      name: "약식 F (초보자 추천)",
      frets: [-1, -1, 3, 2, 1, 1],
      fingers: [0, 0, 3, 2, 1, 1],
      baseFret: 1,
      barres: [{ fret: 1, fromString: 2, toString: 1, finger: 1 }],
      tip: "약식 운지: 5,6번 줄을 뮤트하고 1,2번 줄만 검지로 함께 누릅니다. 실제 프로 연주자들도 빠른 연주 시 자주 애용합니다."
    }
  },
  {
    id: "FSharp_Gb",
    name: "F# / Gb",
    category: "major",
    categoryName: "기본 메이저",
    frets: [2, 4, 4, 3, 2, 2],
    fingers: [1, 3, 4, 2, 1, 1],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 6, toString: 1, finger: 1 }],
    tones: ["F#", "A#", "C#"],
    tip: "F코드 폼 그대로 2프렛으로 1칸 평행 이동한 바레 코드입니다.",
    easy: {
      name: "약식 F# / Gb",
      frets: [-1, -1, 4, 3, 2, 2],
      fingers: [0, 0, 3, 2, 1, 1],
      baseFret: 2,
      barres: [{ fret: 2, fromString: 2, toString: 1, finger: 1 }],
      tip: "약식 운지: 2프렛 1,2번 줄 바레 + 3,4번 줄 운지. 5,6번 줄은 스트로크하지 않습니다."
    }
  },
  {
    id: "G",
    name: "G",
    category: "major",
    categoryName: "기본 메이저",
    frets: [3, 2, 0, 0, 0, 3],
    fingers: [2, 1, 0, 0, 0, 3],
    baseFret: 1,
    barres: [],
    tones: ["G", "B", "D"],
    tip: "밝고 활기찬 울림을 주는 대표 메이저 코드입니다. 3번 손가락 대신 4번(새끼) 손가락으로 1번 줄을 잡으면 C코드로의 전환 속도가 2배 빨라집니다."
  },
  {
    id: "GSharp_Ab",
    name: "G# / Ab",
    category: "major",
    categoryName: "기본 메이저",
    frets: [4, 6, 6, 5, 4, 4],
    fingers: [1, 3, 4, 2, 1, 1],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 6, toString: 1, finger: 1 }],
    tones: ["G#", "C", "D#"],
    tip: "4프렛 E형 바레 코드입니다. 검지 손가락을 곧게 펴서 4프렛 전체를 밀착시킵니다.",
    easy: {
      name: "약식 G# / Ab",
      frets: [-1, -1, 6, 5, 4, 4],
      fingers: [0, 0, 3, 2, 1, 1],
      baseFret: 4,
      barres: [{ fret: 4, fromString: 2, toString: 1, finger: 1 }],
      tip: "약식 운지: 4프렛 1~4번 줄만 연주합니다."
    }
  },
  {
    id: "A",
    name: "A",
    category: "major",
    categoryName: "기본 메이저",
    frets: [-1, 0, 2, 2, 2, 0],
    fingers: [0, 0, 1, 2, 3, 0],
    baseFret: 1,
    barres: [],
    tones: ["A", "C#", "E"],
    tip: "2프렛의 세 줄(4,3,2번 줄)을 손가락 3개(1,2,3)로 좁게 모아 잡거나, 검지 1개로 세 줄을 눕혀서 누르는 원핑거 바레도 좋습니다."
  },
  {
    id: "ASharp_Bb",
    name: "A# / Bb",
    category: "major",
    categoryName: "기본 메이저",
    frets: [-1, 1, 3, 3, 3, 1],
    fingers: [0, 1, 3, 3, 3, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 5, toString: 1, finger: 1 }],
    tones: ["A#", "D", "F"],
    tip: "1프렛 5현 A형 바레 코드입니다. 가요 F키의 단골 코드입니다.",
    easy: {
      name: "약식 A# / Bb",
      frets: [-1, -1, 3, 3, 3, 1],
      fingers: [0, 0, 2, 3, 4, 1],
      baseFret: 1,
      barres: [],
      tip: "약식 운지: 1번 줄 1프렛을 검지로 누르고 2,3,4번 줄 3프렛을 손가락 3개로 누릅니다. 5,6번 줄은 뮤트합니다."
    }
  },
  {
    id: "B",
    name: "B",
    category: "major",
    categoryName: "기본 메이저",
    frets: [-1, 2, 4, 4, 4, 2],
    fingers: [0, 1, 3, 3, 3, 1],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 5, toString: 1, finger: 1 }],
    tones: ["B", "D#", "F#"],
    tip: "2프렛 A형 바레 코드입니다. 3번 손가락으로 2,3,4번 줄을 누르면서 1번 줄이 살짝 닿지 않도록 손목 각도를 조절하세요.",
    easy: {
      name: "약식 B",
      frets: [-1, -1, 4, 4, 4, 2],
      fingers: [0, 0, 2, 3, 4, 1],
      baseFret: 2,
      barres: [],
      tip: "약식 운지: 2프렛 1번 줄, 4프렛 2,3,4번 줄만 소리 냅니다."
    }
  },

  // ==========================================
  // 2. 기본 마이너 (Minor) - 12개
  // ==========================================
  {
    id: "Cm",
    name: "Cm",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [-1, 3, 5, 5, 4, 3],
    fingers: [0, 1, 3, 4, 2, 1],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 5, toString: 1, finger: 1 }],
    tones: ["C", "Eb", "G"],
    tip: "3프렛 Am형 바레 코드입니다. 2번 손가락으로 2번 줄 4프렛을 정확히 짚어주세요.",
    easy: {
      name: "약식 Cm",
      frets: [-1, -1, 5, 5, 4, 3],
      fingers: [0, 0, 3, 4, 2, 1],
      baseFret: 3,
      barres: [],
      tip: "약식 운지: 5, 6번 줄을 생략하고 1~4번 줄만 운지합니다."
    }
  },
  {
    id: "CSharp_m",
    name: "C#m",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [-1, 4, 6, 6, 5, 4],
    fingers: [0, 1, 3, 4, 2, 1],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 5, toString: 1, finger: 1 }],
    tones: ["C#", "E", "G#"],
    tip: "4프렛 Am형 바레 코드입니다. E키와 A키 발라드 곡의 감성을 이끄는 핵심 마이너 코드입니다.",
    easy: {
      name: "약식 C#m",
      frets: [-1, -1, 6, 6, 5, 4],
      fingers: [0, 0, 3, 4, 2, 1],
      baseFret: 4,
      barres: [],
      tip: "약식 운지: 4프렛 1~4번 줄만 짚어 소리 냅니다."
    }
  },
  {
    id: "Dm",
    name: "Dm",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [-1, -1, 0, 2, 3, 1],
    fingers: [0, 0, 0, 2, 3, 1],
    baseFret: 1,
    barres: [],
    tones: ["D", "F", "A"],
    tip: "서정적인 멜로디의 필수 오픈 마이너 코드입니다. 1번 손가락이 1프렛 1번 줄을 바짝 세워 눌러야 맑은 소리가 납니다."
  },
  {
    id: "DSharp_Ebm",
    name: "D#m / Ebm",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [-1, 6, 8, 8, 7, 6],
    fingers: [0, 1, 3, 4, 2, 1],
    baseFret: 6,
    barres: [{ fret: 6, fromString: 5, toString: 1, finger: 1 }],
    tones: ["D#", "F#", "A#"],
    tip: "6프렛 Am형 바레 코드입니다. 5번 줄 6프렛 루트(D#)를 중심으로 스트로크합니다.",
    easy: {
      name: "약식 D#m / Ebm",
      frets: [-1, -1, 4, 3, 4, 2],
      fingers: [0, 0, 3, 2, 4, 1],
      baseFret: 2,
      barres: [],
      tip: "약식 운지: 2프렛 Dm폼 형태입니다. 1~4번 줄만 가볍게 튕겨줍니다."
    }
  },
  {
    id: "Em",
    name: "Em",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [0, 2, 2, 0, 0, 0],
    fingers: [0, 2, 3, 0, 0, 0],
    baseFret: 1,
    barres: [],
    tones: ["E", "G", "B"],
    tip: "기타에서 가장 잡기 쉽고 웅장한 코드 중 하나입니다. 중지(2)와 약지(3)로 5, 4번 줄 2프렛을 나란히 누릅니다."
  },
  {
    id: "Fm",
    name: "Fm",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [1, 3, 3, 1, 1, 1],
    fingers: [1, 3, 4, 1, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 6, toString: 1, finger: 1 }],
    tones: ["F", "Ab", "C"],
    tip: "1프렛 6현 Em형 바레 코드입니다. F코드에서 2번 손가락(3번 줄 2프렛)을 떼면 Fm가 됩니다.",
    easy: {
      name: "약식 Fm",
      frets: [-1, -1, 3, 1, 1, 1],
      fingers: [0, 0, 3, 1, 1, 1],
      baseFret: 1,
      barres: [{ fret: 1, fromString: 3, toString: 1, finger: 1 }],
      tip: "약식 운지: 1프렛 1~3번 줄을 검지 하나로 누르고 4번 줄 3프렛을 약지로 누릅니다."
    }
  },
  {
    id: "FSharp_m",
    name: "F#m",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [2, 4, 4, 2, 2, 2],
    fingers: [1, 3, 4, 1, 1, 1],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 6, toString: 1, finger: 1 }],
    tones: ["F#", "A", "C#"],
    tip: "2프렛 6현 Em형 바레 코드입니다. A키, D키 곡에서 감정의 깊이를 더해주는 필수 코드입니다.",
    easy: {
      name: "약식 F#m",
      frets: [-1, -1, 4, 2, 2, 2],
      fingers: [0, 0, 3, 1, 1, 1],
      baseFret: 2,
      barres: [{ fret: 2, fromString: 3, toString: 1, finger: 1 }],
      tip: "약식 운지: 2프렛 1~3번 줄 검지 바레 + 4번 줄 4프렛 약지 운지."
    }
  },
  {
    id: "Gm",
    name: "Gm",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [3, 5, 5, 3, 3, 3],
    fingers: [1, 3, 4, 1, 1, 1],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 6, toString: 1, finger: 1 }],
    tones: ["G", "Bb", "D"],
    tip: "3프렛 6현 Em형 바레 코드입니다.",
    easy: {
      name: "약식 Gm",
      frets: [-1, -1, 5, 3, 3, 3],
      fingers: [0, 0, 3, 1, 1, 1],
      baseFret: 3,
      barres: [{ fret: 3, fromString: 3, toString: 1, finger: 1 }],
      tip: "약식 운지: 3프렛 1~3번 줄 바레 + 4번 줄 5프렛."
    }
  },
  {
    id: "GSharp_m",
    name: "G#m",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [4, 6, 6, 4, 4, 4],
    fingers: [1, 3, 4, 1, 1, 1],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 6, toString: 1, finger: 1 }],
    tones: ["G#", "B", "D#"],
    tip: "4프렛 6현 Em형 바레 코드입니다. E키의 VI도 마이너 코드입니다.",
    easy: {
      name: "약식 G#m",
      frets: [-1, -1, 6, 4, 4, 4],
      fingers: [0, 0, 3, 1, 1, 1],
      baseFret: 4,
      barres: [{ fret: 4, fromString: 3, toString: 1, finger: 1 }],
      tip: "약식 운지: 4프렛 1~3번 줄 바레 + 4번 줄 6프렛."
    }
  },
  {
    id: "Am",
    name: "Am",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [-1, 0, 2, 2, 1, 0],
    fingers: [0, 0, 2, 3, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["A", "C", "E"],
    tip: "통기타의 가장 대표적인 오픈 마이너 코드입니다. E코드 운지 모양을 그대로 1줄씩 아래로 내린 형태입니다."
  },
  {
    id: "ASharp_Bbm",
    name: "A#m / Bbm",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [-1, 1, 3, 3, 2, 1],
    fingers: [0, 1, 3, 4, 2, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 5, toString: 1, finger: 1 }],
    tones: ["A#", "C#", "F"],
    tip: "1프렛 5현 Am형 바레 코드입니다.",
    easy: {
      name: "약식 A#m / Bbm",
      frets: [-1, -1, 3, 3, 2, 1],
      fingers: [0, 0, 3, 4, 2, 1],
      baseFret: 1,
      barres: [],
      tip: "약식 운지: 1프렛 1번 줄, 2프렛 2번 줄, 3프렛 3,4번 줄만 연주합니다."
    }
  },
  {
    id: "Bm",
    name: "Bm",
    category: "minor",
    categoryName: "기본 마이너",
    frets: [-1, 2, 4, 4, 3, 2],
    fingers: [0, 1, 3, 4, 2, 1],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 5, toString: 1, finger: 1 }],
    tones: ["B", "D", "F#"],
    tip: "D키와 G키 노래의 핵심 마이너 코드입니다. 2프렛 검지 바레를 바짝 밀착시켜 잡으세요.",
    easy: {
      name: "약식 Bm (초보자 추천)",
      frets: [-1, -1, 4, 4, 3, 2],
      fingers: [0, 0, 3, 4, 2, 1],
      baseFret: 2,
      barres: [],
      tip: "약식 운지: 5, 6번 줄을 치지 않고 2프렛 1번 줄부터 4프렛 4번 줄까지만 운지합니다. 바레 없이도 바로 소리가 납니다!"
    }
  },

  // ==========================================
  // 3. Dominant 7 - 12개
  // ==========================================
  {
    id: "C7",
    name: "C7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [-1, 3, 2, 3, 1, 0],
    fingers: [0, 3, 2, 4, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["C", "E", "G", "Bb"],
    tip: "C코드 모양에서 새끼손가락(4번)으로 3번 줄 3프렛(Bb음)을 추가합니다. F코드로 넘어가기 직전에 환상적인 추진력을 줍니다."
  },
  {
    id: "CSharp7",
    name: "C#7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [-1, 4, 3, 4, 2, -1],
    fingers: [0, 3, 2, 4, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["C#", "F", "G#", "B"],
    tip: "C7 폼을 1프렛 올린 형태입니다. 1번 줄과 6번 줄을 뮤트하고 2~5번 줄만 연주합니다."
  },
  {
    id: "D7",
    name: "D7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [-1, -1, 0, 2, 1, 2],
    fingers: [0, 0, 0, 2, 1, 3],
    baseFret: 1,
    barres: [],
    tones: ["D", "F#", "A", "C"],
    tip: "D코드 모양의 삼각형이 반대로 뒤집힌 형태입니다. G코드로 해결되는 블루스 및 팝의 클래식 세븐스 코드입니다."
  },
  {
    id: "Eb7",
    name: "Eb7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [-1, 6, 5, 6, 4, -1],
    fingers: [0, 3, 2, 4, 1, 0],
    baseFret: 4,
    barres: [],
    tones: ["Eb", "G", "Bb", "Db"],
    tip: "C7 폼을 3프렛 올려 5번 줄 6프렛 루트로 연주합니다."
  },
  {
    id: "E7",
    name: "E7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [0, 2, 0, 1, 0, 0],
    fingers: [0, 2, 0, 1, 0, 0],
    baseFret: 1,
    barres: [],
    tones: ["E", "G#", "B", "D"],
    tip: "E코드에서 약지(4번 줄 2프렛)를 떼기만 하면 완성! 통기타 블루스에서 가장 많이 쓰이는 마법 같은 코드입니다."
  },
  {
    id: "F7",
    name: "F7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [1, 3, 1, 2, 1, 1],
    fingers: [1, 3, 1, 2, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 6, toString: 1, finger: 1 }],
    tones: ["F", "A", "C", "Eb"],
    tip: "F코드에서 새끼손가락(4번)을 떼면 F7이 됩니다. 바레 검지의 힘이 중요합니다."
  },
  {
    id: "FSharp7",
    name: "F#7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [2, 4, 2, 3, 2, 2],
    fingers: [1, 3, 1, 2, 1, 1],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 6, toString: 1, finger: 1 }],
    tones: ["F#", "A#", "C#", "E"],
    tip: "2프렛 6현 E7형 바레 코드입니다. Bm나 B로 진행할 때 최고의 긴장감을 선사합니다."
  },
  {
    id: "G7",
    name: "G7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [3, 2, 0, 0, 0, 1],
    fingers: [3, 2, 0, 0, 0, 1],
    baseFret: 1,
    barres: [],
    tones: ["G", "B", "D", "F"],
    tip: "C키의 도미넌트 세븐스 코드입니다. 검지로 1번 줄 1프렛(F)을 누르고, C코드로 상쾌하게 해결됩니다."
  },
  {
    id: "Ab7",
    name: "Ab7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [4, 6, 4, 5, 4, 4],
    fingers: [1, 3, 1, 2, 1, 1],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 6, toString: 1, finger: 1 }],
    tones: ["Ab", "C", "Eb", "Gb"],
    tip: "4프렛 6현 E7형 바레 코드입니다."
  },
  {
    id: "A7",
    name: "A7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [-1, 0, 2, 0, 2, 0],
    fingers: [0, 0, 2, 0, 3, 0],
    baseFret: 1,
    barres: [],
    tones: ["A", "C#", "E", "G"],
    tip: "A코드에서 가운데 손가락만 살짝 비워 3번 줄을 개방현(G음)으로 열어줍니다."
  },
  {
    id: "Bb7",
    name: "Bb7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [-1, 1, 3, 1, 3, 1],
    fingers: [0, 1, 3, 1, 4, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 5, toString: 1, finger: 1 }],
    tones: ["Bb", "D", "F", "Ab"],
    tip: "1프렛 5현 A7형 바레 코드입니다. 1번 검지로 1프렛 5개 줄을 바레합니다."
  },
  {
    id: "B7",
    name: "B7",
    category: "dominant7",
    categoryName: "Dominant 7",
    frets: [-1, 2, 1, 2, 0, 2],
    fingers: [0, 2, 1, 3, 0, 4],
    baseFret: 1,
    barres: [],
    tones: ["B", "D#", "F#", "A"],
    tip: "E키 노래에서 후렴구 전환 시 단골로 등장하는 통기타의 대표 오픈 세븐스 코드입니다."
  },

  // ==========================================
  // 4. Major 7 (Maj7) - 12개
  // ==========================================
  {
    id: "CM7",
    name: "CM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [-1, 3, 2, 0, 0, 0],
    fingers: [0, 3, 2, 0, 0, 0],
    baseFret: 1,
    barres: [],
    tones: ["C", "E", "G", "B"],
    tip: "C코드에서 1번 손가락(검지)을 떼기만 하면 울려 퍼지는 몽환적이고 감미로운 코드입니다. 1, 2, 3번 줄 개방현의 울림을 느껴보세요."
  },
  {
    id: "DbM7",
    name: "DbM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [-1, 4, 6, 5, 6, 4],
    fingers: [0, 1, 3, 2, 4, 1],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 5, toString: 1, finger: 1 }],
    tones: ["Db", "F", "Ab", "C"],
    tip: "4프렛 5현 AM7형 바레 코드입니다. 세련된 R&B, 네오소울 코드 진행에 단골로 쓰입니다."
  },
  {
    id: "DM7",
    name: "DM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [-1, -1, 0, 2, 2, 2],
    fingers: [0, 0, 0, 1, 1, 1],
    baseFret: 1,
    barres: [{ fret: 2, fromString: 3, toString: 1, finger: 1 }],
    tones: ["D", "F#", "A", "C#"],
    tip: "검지 손가락 하나로 2프렛 1, 2, 3번 줄을 가볍게 눕혀 누르면 매우 부드럽고 편리하게 잡을 수 있습니다."
  },
  {
    id: "EbM7",
    name: "EbM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [-1, 6, 8, 7, 8, 6],
    fingers: [0, 1, 3, 2, 4, 1],
    baseFret: 6,
    barres: [{ fret: 6, fromString: 5, toString: 1, finger: 1 }],
    tones: ["Eb", "G", "Bb", "D"],
    tip: "6프렛 5현 AM7형 바레 코드입니다. 재즈 발라드의 핵심 코드입니다."
  },
  {
    id: "EM7",
    name: "EM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [0, 2, 1, 1, 0, 0],
    fingers: [0, 2, 1, 1, 0, 0],
    baseFret: 1,
    barres: [],
    tones: ["E", "G#", "B", "D#"],
    tip: "E코드에서 4번 줄을 1프렛(D#)으로 내려잡은 감성 충만한 메이저세븐 코드입니다."
  },
  {
    id: "FM7",
    name: "FM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [-1, -1, 3, 2, 1, 0],
    fingers: [0, 0, 3, 2, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["F", "A", "C", "E"],
    tip: "1번 줄을 개방현(E음)으로 열어두어 바레 없이도 잡을 수 있는 환상적인 핑거스타일 & 어쿠스틱 오픈 코드입니다."
  },
  {
    id: "FSharpM7",
    name: "F#M7",
    category: "major7",
    categoryName: "Major 7",
    frets: [2, 4, 3, 3, 2, 2],
    fingers: [1, 4, 2, 3, 1, 1],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 6, toString: 1, finger: 1 }],
    tones: ["F#", "A#", "C#", "F"],
    tip: "2프렛 6현 EM7형 바레 코드입니다."
  },
  {
    id: "GM7",
    name: "GM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [3, 2, 0, 0, 0, 2],
    fingers: [2, 1, 0, 0, 0, 3],
    baseFret: 1,
    barres: [],
    tones: ["G", "B", "D", "F#"],
    tip: "G코드에서 1번 줄을 3프렛 대신 2프렛(F#음)으로 잡습니다. 맑고 평온한 아침 햇살 같은 사운드입니다."
  },
  {
    id: "AbM7",
    name: "AbM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [4, 6, 5, 5, 4, 4],
    fingers: [1, 4, 2, 3, 1, 1],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 6, toString: 1, finger: 1 }],
    tones: ["Ab", "C", "Eb", "G"],
    tip: "4프렛 6현 메이저세븐 바레 코드입니다."
  },
  {
    id: "AM7",
    name: "AM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [-1, 0, 2, 1, 2, 0],
    fingers: [0, 0, 2, 1, 3, 0],
    baseFret: 1,
    barres: [],
    tones: ["A", "C#", "E", "G#"],
    tip: "보사노바, 어쿠스틱 발라드에서 자주 쓰이는 우아한 소리의 오픈 메이저세븐 코드입니다."
  },
  {
    id: "BbM7",
    name: "BbM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [-1, 1, 3, 2, 3, 1],
    fingers: [0, 1, 3, 2, 4, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 5, toString: 1, finger: 1 }],
    tones: ["Bb", "D", "F", "A"],
    tip: "1프렛 5현 AM7 바레 폼입니다. 1번 검지로 1프렛 5개 줄을 바레합니다."
  },
  {
    id: "BM7",
    name: "BM7",
    category: "major7",
    categoryName: "Major 7",
    frets: [-1, 2, 4, 3, 4, 2],
    fingers: [0, 1, 3, 2, 4, 1],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 5, toString: 1, finger: 1 }],
    tones: ["B", "D#", "F#", "A#"],
    tip: "2프렛 5현 AM7 바레 폼입니다. 버스커버스커의 벚꽃엔딩 인트로 첫 코드로도 유명합니다."
  },

  // ==========================================
  // 5. Minor 7 (m7) - 12개
  // ==========================================
  {
    id: "Cm7",
    name: "Cm7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [-1, 3, 5, 3, 4, 3],
    fingers: [0, 1, 3, 1, 2, 1],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 5, toString: 1, finger: 1 }],
    tones: ["C", "Eb", "G", "Bb"],
    tip: "3프렛 5현 Am7 바레 폼입니다. 1번 검지로 3프렛을 단단히 바레합니다."
  },
  {
    id: "CSharp_m7",
    name: "C#m7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [-1, 4, 6, 4, 5, 4],
    fingers: [0, 1, 3, 1, 2, 1],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 5, toString: 1, finger: 1 }],
    tones: ["C#", "E", "G#", "B"],
    tip: "4프렛 5현 Am7 바레 폼입니다. J-POP, K-POP, 시티팝 명곡의 단골 코드입니다."
  },
  {
    id: "Dm7",
    name: "Dm7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [-1, -1, 0, 2, 1, 1],
    fingers: [0, 0, 0, 2, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 2, toString: 1, finger: 1 }],
    tones: ["D", "F", "A", "C"],
    tip: "검지로 1번과 2번 줄 1프렛을 동시에 눕혀서 누르고(미니 바레), 중지로 3번 줄 2프렛을 짚습니다."
  },
  {
    id: "Ebm7",
    name: "Ebm7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [-1, 6, 8, 6, 7, 6],
    fingers: [0, 1, 3, 1, 2, 1],
    baseFret: 6,
    barres: [{ fret: 6, fromString: 5, toString: 1, finger: 1 }],
    tones: ["Eb", "Gb", "Bb", "Db"],
    tip: "6프렛 5현 Am7 바레 폼입니다."
  },
  {
    id: "Em7",
    name: "Em7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [0, 2, 0, 0, 0, 0],
    fingers: [0, 1, 0, 0, 0, 0],
    baseFret: 1,
    barres: [],
    tones: ["E", "G", "B", "D"],
    tip: "손가락 단 하나(5번 줄 2프렛)만 짚어도 환상적인 하모니가 울려 퍼지는 마법 같은 어쿠스틱 코드입니다."
  },
  {
    id: "Fm7",
    name: "Fm7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [1, 3, 1, 1, 1, 1],
    fingers: [1, 3, 1, 1, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 6, toString: 1, finger: 1 }],
    tones: ["F", "Ab", "C", "Eb"],
    tip: "1프렛 6현 Em7형 바레 코드입니다. 검지로 1프렛 전체를 누르고 3번 손가락으로 5번 줄 3프렛만 누르면 끝!"
  },
  {
    id: "FSharp_m7",
    name: "F#m7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [2, 4, 2, 2, 2, 2],
    fingers: [1, 3, 1, 1, 1, 1],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 6, toString: 1, finger: 1 }],
    tones: ["F#", "A", "C#", "E"],
    tip: "2프렛 6현 바레 코드입니다. 손가락 2개(검지 바레 + 약지 5번줄)만으로 잡을 수 있어 매우 실용적입니다."
  },
  {
    id: "Gm7",
    name: "Gm7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [3, 5, 3, 3, 3, 3],
    fingers: [1, 3, 1, 1, 1, 1],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 6, toString: 1, finger: 1 }],
    tones: ["G", "Bb", "D", "F"],
    tip: "3프렛 6현 Em7 바레 폼입니다."
  },
  {
    id: "GSharp_m7",
    name: "G#m7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [4, 6, 4, 4, 4, 4],
    fingers: [1, 3, 1, 1, 1, 1],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 6, toString: 1, finger: 1 }],
    tones: ["G#", "B", "D#", "F#"],
    tip: "4프렛 6현 Em7 바레 폼입니다."
  },
  {
    id: "Am7",
    name: "Am7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [-1, 0, 2, 0, 1, 0],
    fingers: [0, 0, 2, 0, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["A", "C", "E", "G"],
    tip: "Am코드에서 3번 줄 2프렛(약지)을 떼어 개방현으로 열어줍니다. 투명하고 맑은 감성을 줍니다."
  },
  {
    id: "Bbm7",
    name: "Bbm7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [-1, 1, 3, 1, 2, 1],
    fingers: [0, 1, 3, 1, 2, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 5, toString: 1, finger: 1 }],
    tones: ["Bb", "Db", "F", "Ab"],
    tip: "1프렛 5현 Am7 바레 폼입니다."
  },
  {
    id: "Bm7",
    name: "Bm7",
    category: "minor7",
    categoryName: "Minor 7",
    frets: [-1, 2, 4, 2, 3, 2],
    fingers: [0, 1, 3, 1, 2, 1],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 5, toString: 1, finger: 1 }],
    tones: ["B", "D", "F#", "A"],
    tip: "Bm보다 새끼손가락을 뗀 형태로 잡기 훨씬 쉽습니다. 2프렛 5개 줄을 검지로 바레합니다.",
    easy: {
      name: "약식 Bm7",
      frets: [-1, 2, 0, 2, 0, 2],
      fingers: [0, 1, 0, 2, 0, 3],
      baseFret: 1,
      barres: [],
      tip: "약식 운지: 바레 없이 손가락 3개로만 잡는 감성 어쿠스틱 오픈 Bm7입니다."
    }
  },

  // ==========================================
  // 6. 텐션 & 서스펜디드 (Tension & Suspended) - 16개
  // ==========================================
  {
    id: "Csus4",
    name: "Csus4",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, 3, 3, 0, 1, 1],
    fingers: [0, 3, 4, 0, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 2, toString: 1, finger: 1 }],
    tones: ["C", "F", "G"],
    tip: "C코드에서 3음(E)을 4음(F)으로 끌어올려 신비로운 긴장감을 조성합니다. C코드로 해결될 때의 쾌감이 일품입니다."
  },
  {
    id: "Dsus4",
    name: "Dsus4",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, -1, 0, 2, 3, 3],
    fingers: [0, 0, 0, 1, 2, 4],
    baseFret: 1,
    barres: [],
    tones: ["D", "G", "A"],
    tip: "D코드 모양에서 새끼손가락(4번)으로 1번 줄 3프렛을 추가합니다. D와 Dsus4를 번갈아 치면 곡이 풍성해집니다."
  },
  {
    id: "Esus4",
    name: "Esus4",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [0, 2, 2, 2, 0, 0],
    fingers: [0, 2, 3, 4, 0, 0],
    baseFret: 1,
    barres: [],
    tones: ["E", "A", "B"],
    tip: "E코드에서 3번 줄 1프렛 대신 2프렛을 눌러 팽팽하고 웅장한 서스펜스 느낌을 연출합니다."
  },
  {
    id: "Gsus4",
    name: "Gsus4",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [3, 2, 0, 0, 1, 3],
    fingers: [3, 2, 0, 0, 1, 4],
    baseFret: 1,
    barres: [],
    tones: ["G", "C", "D"],
    tip: "G코드에서 2번 줄 1프렛(C음)을 검지로 누릅니다. G코드로 해결되는 인트로에 자주 쓰입니다."
  },
  {
    id: "Asus4",
    name: "Asus4",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, 0, 2, 2, 3, 0],
    fingers: [0, 0, 1, 2, 4, 0],
    baseFret: 1,
    barres: [],
    tones: ["A", "D", "E"],
    tip: "A코드에서 2번 줄 2프렛 대신 3프렛을 새끼손가락으로 눌러줍니다."
  },
  {
    id: "Asus2",
    name: "Asus2",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, 0, 2, 2, 0, 0],
    fingers: [0, 0, 1, 2, 0, 0],
    baseFret: 1,
    barres: [],
    tones: ["A", "B", "E"],
    tip: "A코드에서 2번 줄을 개방현(B)으로 열어줍니다. 물방울이 떨어지듯 맑고 청량한 사운드가 특징입니다."
  },
  {
    id: "Dsus2",
    name: "Dsus2",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, -1, 0, 2, 3, 0],
    fingers: [0, 0, 0, 1, 2, 0],
    baseFret: 1,
    barres: [],
    tones: ["D", "E", "A"],
    tip: "D코드에서 1번 줄 2프렛을 떼어 개방현(E)으로 엽니다. 아르페지오 연주 시 환상적인 투명함을 선사합니다."
  },
  {
    id: "Cadd9",
    name: "Cadd9",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, 3, 2, 0, 3, 0],
    fingers: [0, 2, 1, 0, 3, 0],
    baseFret: 1,
    barres: [],
    tones: ["C", "E", "G", "D"],
    tip: "어쿠스틱 팝의 최고 인기 코드! 9도음(D)이 더해져 반짝반짝 빛나는 울림을 줍니다. 1, 2번 줄 3프렛을 둘 다 잡는 폼도 좋습니다."
  },
  {
    id: "Dadd9",
    name: "Dadd9",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, -1, 0, 2, 5, 2],
    fingers: [0, 0, 0, 1, 4, 2],
    baseFret: 1,
    barres: [],
    tones: ["D", "F#", "A", "E"],
    tip: "D코드에 9도음(E)이 고음으로 더해진 영롱한 코드입니다."
  },
  {
    id: "Gadd9",
    name: "Gadd9",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [3, 2, 0, 2, 0, 3],
    fingers: [2, 1, 0, 3, 0, 4],
    baseFret: 1,
    barres: [],
    tones: ["G", "B", "D", "A"],
    tip: "G코드에 3번 줄 2프렛 9도음(A)이 추가되어 더욱 따뜻하고 풍성한 어쿠스틱 사운드를 들려줍니다."
  },
  {
    id: "Em7add11",
    name: "Em7(add11)",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [0, 2, 2, 0, 3, 3],
    fingers: [0, 1, 2, 0, 3, 4],
    baseFret: 1,
    barres: [],
    tones: ["E", "G", "B", "D", "A"],
    tip: "오아시스(Oasis - Wonderwall)의 전매특허 시그니처 코드! 1, 2번 줄 3프렛을 약지와 소지로 고정하고 칩니다."
  },
  {
    id: "Bm7b5",
    name: "Bm7b5",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, 2, 3, 2, 3, -1],
    fingers: [0, 1, 3, 2, 4, 0],
    baseFret: 1,
    barres: [],
    tones: ["B", "D", "F", "A"],
    tip: "하프 디미니쉬드(Half-Diminished) 코드입니다. 재즈나 감성 발라드 2-5-1 진행(Bm7b5 → E7 → Am)의 필수 핵심 코드입니다."
  },
  {
    id: "FSharp_m7b5",
    name: "F#m7b5",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [2, -1, 2, 2, 1, -1],
    fingers: [2, 0, 3, 4, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["F#", "A", "C", "E"],
    tip: "엄지로 6번 줄 2프렛을 누르거나 2번 손가락으로 베이스를 잡고, 5번 줄과 1번 줄은 뮤트합니다. Em로 연결되는 명진행입니다."
  },
  {
    id: "CSharp_m7b5",
    name: "C#m7b5",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, 4, 5, 4, 5, -1],
    fingers: [0, 1, 3, 2, 4, 0],
    baseFret: 4,
    barres: [],
    tones: ["C#", "E", "G", "B"],
    tip: "4프렛 하프 디미니쉬드 폼입니다. 1번 줄과 6번 줄은 건드리지 않도록 뮤트합니다."
  },
  {
    id: "Cdim7",
    name: "Cdim7",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [-1, 3, 4, 2, 4, -1],
    fingers: [0, 2, 4, 1, 3, 0],
    baseFret: 1,
    barres: [],
    tones: ["C", "Eb", "Gb", "A"],
    tip: "디미니쉬드 세븐스 코드입니다. 코드 사이를 자연스럽게 이어주는 경과음(Passing Chord)으로 최고의 긴장감을 만듭니다."
  },
  {
    id: "GSharp_dim7",
    name: "G#dim7",
    category: "tension",
    categoryName: "텐션 & 서스",
    frets: [4, -1, 3, 4, 3, -1],
    fingers: [3, 0, 1, 4, 2, 0],
    baseFret: 3,
    barres: [],
    tones: ["G#", "B", "D", "F"],
    tip: "G코드에서 Am코드로 부드럽게 올라갈 때 징검다리 역할을 해주는 세련된 디미니쉬 코드입니다."
  },

  // ==========================================
  // 7. 실전 분수(Slash) 코드 - 8개
  // ==========================================
  {
    id: "C_over_G",
    name: "C/G",
    category: "slash",
    categoryName: "실전 분수 코드",
    frets: [3, 3, 2, 0, 1, 0],
    fingers: [3, 4, 2, 0, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["G (Bass)", "C", "E", "G"],
    tip: "C코드에서 약지(3)로 6번 줄 3프렛(G), 새끼손가락(4)으로 5번 줄 3프렛을 눌러 묵직하고 웅장한 저음을 더합니다."
  },
  {
    id: "C_over_E",
    name: "C/E",
    category: "slash",
    categoryName: "실전 분수 코드",
    frets: [0, 3, 2, 0, 1, 0],
    fingers: [0, 3, 2, 0, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["E (Bass)", "C", "E", "G"],
    tip: "C코드에서 6번 줄 개방현(E음)을 그대로 울려 상행/하행 베이스 라인을 부드럽게 연결하는 1전위 분수코드입니다."
  },
  {
    id: "G_over_B",
    name: "G/B",
    category: "slash",
    categoryName: "실전 분수 코드",
    frets: [-1, 2, 0, 0, 0, 3],
    fingers: [0, 1, 0, 0, 0, 3],
    baseFret: 1,
    barres: [],
    tones: ["B (Bass)", "D", "G"],
    tip: "C → G/B → Am으로 떨어지는 계단식 하행 베이스 진행(C-B-A)의 핵심 분수코드입니다. 6번 줄은 뮤트합니다."
  },
  {
    id: "D_over_FSharp",
    name: "D/F#",
    category: "slash",
    categoryName: "실전 분수 코드",
    frets: [2, -1, 0, 2, 3, 2],
    fingers: ["T", 0, 0, 1, 3, 2],
    baseFret: 1,
    barres: [],
    tones: ["F# (Bass)", "D", "A"],
    tip: "어쿠스틱 핑거스타일의 꽃! 엄지손가락(T)으로 넥 위를 감싸 6번 줄 2프렛을 누르고, 5번 줄은 엄지 안쪽 살로 자연스럽게 뮤트합니다."
  },
  {
    id: "F_over_G",
    name: "F/G",
    category: "slash",
    categoryName: "실전 분수 코드",
    frets: [3, -1, 3, 2, 1, 1],
    fingers: [3, 0, 4, 2, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 2, toString: 1, finger: 1 }],
    tones: ["G (Bass)", "F", "A", "C"],
    tip: "G9sus4와 같은 화려하고 도회적인 느낌을 주는 시티팝/발라드 필수 코드입니다. 3번 손가락으로 6번 줄 3프렛을 잡습니다."
  },
  {
    id: "Am_over_G",
    name: "Am/G",
    category: "slash",
    categoryName: "실전 분수 코드",
    frets: [3, 0, 2, 2, 1, 0],
    fingers: [4, 0, 2, 3, 1, 0],
    baseFret: 1,
    barres: [],
    tones: ["G (Bass)", "A", "C", "E"],
    tip: "Am코드에서 새끼손가락(4번)으로 6번 줄 3프렛을 눌러 베이스 라인을 C → G/B → Am → Am/G → F로 하행시킵니다."
  },
  {
    id: "Em_over_B",
    name: "Em/B",
    category: "slash",
    categoryName: "실전 분수 코드",
    frets: [-1, 2, 2, 0, 0, 0],
    fingers: [0, 1, 2, 0, 0, 0],
    baseFret: 1,
    barres: [],
    tones: ["B (Bass)", "E", "G"],
    tip: "Em코드에서 6번 줄을 뮤트하고 5번 줄 2프렛(B음)을 베이스로 울려 캐논 진행 등에서 매끄러운 연결을 만듭니다."
  },
  {
    id: "A_over_CSharp",
    name: "A/C#",
    category: "slash",
    categoryName: "실전 분수 코드",
    frets: [-1, 4, 2, 2, 2, 0],
    fingers: [0, 4, 1, 2, 3, 0],
    baseFret: 1,
    barres: [],
    tones: ["C# (Bass)", "A", "E"],
    tip: "D키 노래에서 D → A/C# → Bm으로 하행할 때 쓰이는 보석 같은 분수코드입니다. 새끼손가락(4)으로 5번 줄 4프렛(C#)을 잡습니다."
  }
];

// 코드 카테고리 정의
const CHORD_CATEGORIES = [
  { id: "all", name: "전체 코드", count: 84 },
  { id: "major", name: "기본 메이저", count: 12 },
  { id: "minor", name: "기본 마이너", count: 12 },
  { id: "dominant7", name: "Dominant 7", count: 12 },
  { id: "major7", name: "Major 7", count: 12 },
  { id: "minor7", name: "Minor 7", count: 12 },
  { id: "tension", name: "텐션 & 서스", count: 16 },
  { id: "slash", name: "실전 분수 코드", count: 8 }
];

// 전역 내보내기 (브라우저 환경)
if (typeof window !== "undefined") {
  window.GUITAR_CHORDS = GUITAR_CHORDS;
  window.CHORD_CATEGORIES = CHORD_CATEGORIES;
}

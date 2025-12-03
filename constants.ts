import { Question } from './types';

export const QUESTIONS: Question[] = [
  // --- 1) Basic Temperament (1-10) ---
  {
    id: 1,
    category: '기질 분석',
    text: '새로운 아이디어가 떠오르면 바로 메모하거나 시도해보는 편인가요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },
  {
    id: 2,
    category: '기질 분석',
    text: '세밀한 작업(그림 세부 묘사, 문제풀이 등)을 오래 해도 괜찮은가요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },
  {
    id: 3,
    category: '기질 분석',
    text: '계획을 미리 세워야 마음이 안정되는 편인가요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },
  {
    id: 4,
    category: '기질 분석',
    text: '친구의 표정이나 분위기 변화를 빨리 알아차리는 편인가요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },
  {
    id: 5,
    category: '기질 분석',
    text: '위험하거나 불확실한 상황은 가급적 피하는 편인가요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },
  {
    id: 6,
    category: '기질 분석',
    text: '혼자 조용히 생각하는 시간이 꼭 필요한가요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },
  {
    id: 7,
    category: '기질 분석',
    text: '새로운 활동이나 경험은 ‘일단 해보고 보는’ 스타일인가요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },
  {
    id: 8,
    category: '기질 분석',
    text: '함께하는 과제·활동에서 에너지가 나는 편인가요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },
  {
    id: 9,
    category: '기질 분석',
    text: '내가 만드는 작업물(사진·영상·그림·글 등)에는 나만의 스타일이 있다고 느끼나요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },
  {
    id: 10,
    category: '기질 분석',
    text: '목표가 생기면 웬만하면 끝까지 해내려고 노력하는 편인가요?',
    type: 'binary',
    options: [{ label: '예', value: 'yes' }, { label: '아니오', value: 'no' }]
  },

  // --- 2) Interest Flow (11-13) ---
  {
    id: 11,
    category: '관심사',
    text: '쉬는 시간에 가장 자주 하는 활동은 무엇인가요?',
    type: 'choice',
    options: [
      { label: '혼자 영상/웹툰 보기', value: 'media_alone' },
      { label: '친구랑 수다/채팅', value: 'social' },
      { label: '그림·글·영상 만들기', value: 'creative' },
      { label: '운동·산책 등 몸 움직이기', value: 'active' }
    ]
  },
  {
    id: 12,
    category: '관심사',
    text: '학교에서 가장 흥미로운 수업은 어디인가요?',
    type: 'choice',
    options: [
      { label: '미술/음악/예체능', value: 'arts' },
      { label: '과학/실험', value: 'science' },
      { label: '국어/사회(이야기, 토론)', value: 'humanities' },
      { label: '동아리/프로젝트', value: 'projects' }
    ]
  },
  {
    id: 13,
    category: '관심사',
    text: '시간이 가장 빨리 가는 순간은 언제인가요?',
    type: 'complex',
    hasTextInput: true,
    textInputPlaceholder: '왜 그런가요?',
    options: [
      { label: '좋아하는 영상이나 콘텐츠 볼 때', value: 'content' },
      { label: '친구랑 뭔가 만들고 있을 때', value: 'making_friends' },
      { label: '혼자 집중해서 뭔가 만들 때', value: 'making_alone' },
      { label: '밖에서 돌아다니거나 활동할 때', value: 'active' }
    ]
  },

  // --- 3) Strengths (14-15) ---
  {
    id: 14,
    category: '강점',
    text: '남들보다 좀 더 자신 있는 부분은 무엇인가요?',
    type: 'choice',
    options: [
      { label: '아이디어 내기', value: 'ideas' },
      { label: '분위기 만들기', value: 'vibe' },
      { label: '정리·계획', value: 'planning' },
      { label: '디자인/만들기', value: 'making' },
      { label: '논리/문제 해결', value: 'logic' }
    ]
  },
  {
    id: 15,
    category: '강점',
    text: '아직 잘 못하지만 꼭 해보고 싶은 것은 무엇인가요?',
    type: 'choice',
    options: [
      { label: '발표/말하기', value: 'speaking' },
      { label: '그림·디자인', value: 'design' },
      { label: '영상·음악 제작', value: 'media' },
      { label: '코딩/앱 개발', value: 'dev' },
      { label: '리더 역할', value: 'leadership' }
    ]
  },

  // --- 4) Values (16-17) ---
  {
    id: 16,
    category: '가치관',
    text: '미래의 나에게 가장 중요한 가치는 무엇인가요?',
    type: 'choice',
    options: [
      { label: '안정', value: 'stability' },
      { label: '자유', value: 'freedom' },
      { label: '의미', value: 'meaning' },
      { label: '영향력', value: 'influence' }
    ]
  },
  {
    id: 17,
    category: '가치관',
    text: '어떤 환경에서 가장 잘 성장할 것 같나요?',
    type: 'choice',
    options: [
      { label: '규칙적이고 안정적인 환경', value: 'stable' },
      { label: '자유롭고 유연한 환경', value: 'flexible' },
      { label: '사람과 자주 만나는 환경', value: 'social' },
      { label: '혼자 집중할 수 있는 환경', value: 'solitary' }
    ]
  },

  // --- 5) Attitude (18-20) ---
  {
    id: 18,
    category: '태도',
    text: '예술(그림·음악·춤 등)에 대한 나의 태도는 어떤가요?',
    type: 'choice',
    options: [
      { label: '감상하는 걸 좋아한다', value: 'appreciate' },
      { label: '직접 만드는 걸 좋아한다', value: 'create' },
      { label: '둘 다 괜찮다', value: 'both' },
      { label: '잘 모르겠다', value: 'unsure' }
    ]
  },
  {
    id: 19,
    category: '태도',
    text: 'AI(챗GPT, 이미지 생성, 영상 생성 등)는 나에게 어떤 느낌인가요?',
    type: 'choice',
    options: [
      { label: '공부·작업 도와주는 도구', value: 'tool' },
      { label: '경쟁자 같음', value: 'competitor' },
      { label: '함께 쓰는 친구 같은 느낌', value: 'partner' },
      { label: '아직 잘 모르겠다', value: 'unknown' }
    ]
  },
  {
    id: 20,
    category: '태도',
    text: '예술+AI를 함께 쓸 수 있다면, 먼저 해보고 싶은 건 무엇인가요?',
    type: 'choice',
    options: [
      { label: '나만의 캐릭터·세계관 만들기', value: 'world_building' },
      { label: '노래·비트 만들기', value: 'music' },
      { label: '영상·애니메이션 만들기', value: 'video' },
      { label: '게임·인터랙티브 콘텐츠 만들기', value: 'game' }
    ]
  },

  // --- 6) Future Visualization (21-23) ---
  {
    id: 21,
    category: '미래 모습',
    text: 'Sora에서 표현될 미래의 내 모습은 어떤 분위기가 좋나요?',
    type: 'choice',
    options: [
      { label: '지금보다 더 도전적인 모습', value: 'challenging' },
      { label: '차분하고 집중하는 모습', value: 'calm' },
      { label: '창의적이고 예술적인 모습', value: 'creative' },
      { label: '자유롭고 여행하는 모습', value: 'free' }
    ]
  },
  {
    id: 22,
    category: '미래 모습',
    text: '영상 속 내 얼굴 표정은 어떤 느낌이면 좋나요?',
    type: 'choice',
    options: [
      { label: '자신감 있는 표정', value: 'confident' },
      { label: '미묘하게 미소 짓는 표정', value: 'smile' },
      { label: '집중/몰입하는 표정', value: 'focused' },
      { label: '진지하고 진솔한 표정', value: 'sincere' }
    ]
  },
  {
    id: 23,
    category: '미래 모습',
    text: '영상에서 내가 등장하길 원하는 스타일은?',
    type: 'choice',
    options: [
      { label: '실사 느낌', value: 'realistic' },
      { label: '애니메이션 느낌', value: 'animation' },
      { label: '영화 같은 드라마톤', value: 'cinematic' },
      { label: '다큐멘터리 느낌', value: 'documentary' }
    ]
  },

  // --- 7) Hero's Journey (24-27) ---
  {
    id: 24,
    category: '스토리',
    text: '요즘 나를 가장 괴롭히는 고민은 무엇인가요?',
    type: 'text',
    maxChars: 40,
    textInputPlaceholder: '예: 성적, 교우관계, 미래 진로 등...'
  },
  {
    id: 25,
    category: '스토리',
    text: '최근에 “용기냈던 순간”이 있었나요?',
    type: 'complex',
    hasTextInput: true,
    textInputPlaceholder: '어떤 상황이었나요?',
    options: [
      { label: '네', value: 'yes' },
      { label: '아니오', value: 'no' }
    ]
  },
  {
    id: 26,
    category: '스토리',
    text: '미래의 내가 이루었으면 하는 목표를 한 가지 고른다면?',
    type: 'choice',
    options: [
      { label: '예술가·크리에이터', value: 'artist' },
      { label: '개발자/기술 쪽', value: 'tech' },
      { label: '기획자·교육자', value: 'educator' },
      { label: '아직 잘 모르겠음', value: 'unsure' }
    ]
  },
  {
    id: 27,
    category: '스토리',
    text: '미래의 내가 갖고 있었으면 하는 하나의 능력은?',
    type: 'choice',
    options: [
      { label: '창의력', value: 'creativity' },
      { label: '실행력', value: 'execution' },
      { label: '집중력', value: 'focus' },
      { label: '인간관계 능력', value: 'social' },
      { label: '기술력', value: 'tech' }
    ]
  },

  // --- 8) Final Recommendation Adjustment (28-30) ---
  {
    id: 28,
    category: '진로 방향',
    text: '아래 중 더 끌리는 직업 방향은 무엇인가요?',
    type: 'choice',
    options: [
      { label: '예술·창작', value: 'art' },
      { label: '기술·개발', value: 'tech' },
      { label: '사람·교육', value: 'people' },
      { label: '기획·디자인', value: 'planning' },
      { label: '데이터·AI', value: 'data' }
    ]
  },
  {
    id: 29,
    category: '진로 방향',
    text: '현실적인 제약도 고려할까요?',
    type: 'choice',
    options: [
      { label: '네 (부모님, 성적, 입시 등 고려)', value: 'yes' },
      { label: '아니오 (내가 가장 끌리는 방향 위주)', value: 'no' }
    ]
  },
  {
    id: 30,
    category: '진로 방향',
    text: '미래의 일에서 중요하게 생각하는 비중을 선택해주세요.',
    type: 'choice',
    options: [
      { label: '안정 > 자유', value: 'stability_over_freedom' },
      { label: '안정 = 자유', value: 'stability_equal_freedom' },
      { label: '자유 > 안정', value: 'freedom_over_stability' }
    ]
  }
];
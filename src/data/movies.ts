import Synopsis from "../components/Synopsis";
import type { Movie } from "./types";

export const movies: Movie[] = [
  {
    id: 1,
    poster: "/images/1.jpeg",
    title: "인터스텔라",
    genre: "SF",
    ageRating: "12",
    showStatus: "상영종료",
    director: "크리스토퍼 놀란",
    casting: [
      {
        id: 1,
        name: "매튜 맥커너",
        character: "쿠퍼",
        image: "./images/images1.jpeg",
      },
      {
        id: 2,
        name: "앤 헤서웨이",
        character: "브랜드",
        image: "./images/images2.jpeg",
      },
      {
        id: 3,
        name: "제시카 차스테인",
        character: "머피",
        image: "./images/images3.jpeg",
      },
    ],
    synopsis:
      '"우리는 답을 찾을 것이다. 늘 그랬듯이." 세계 각국의 정부와 경제가 완전히 붕괴된 미래가 다가온다. 지난 20세기에 범한 잘못이 전 세계적인 식량 부족을 불러왔고, NASA도 해체되었다. 이때 시공간에 불가사의한 틈이 열리고, 남은 자들에게는 이 곳을 탐험해 인류를 구해야 하는 임무가 지워진다. 사랑하는 가족들을 뒤로 한 채 인류라는 더 큰 가족을 위해, 그들은 이제 희망을 찾아 우주로 간다. 그리고 우린 답을 찾을 것이다. 늘 그랬듯이…',
    reviews: [
      {
        id: 1,
        name: "송경원",
        score: 5,
        content:
          "어쨌든, 압도한다. 뼈대는 가족영화, 원초적인 간절함을 자극한다. 살갗은 [2001 스페이스 오디세이], 이미 상상된 거의 모든 것을 시각화한다. 신파조차 장대한 우주적 체험 안에 녹여내는 '놀란'식 비주얼쇼크.",
      },
      {
        id: 2,
        name: "이은선",
        score: 5,
        content:
          "경이롭고 따뜻한 놀란의 우주.  타당한 이론을 바탕으로 그 어떤 SF도 닿지 못했던 지점에 도달한다. 거대하고 집요한 그림 안에서 미시적으로 인간과 감정을 들여다보는, 시공간의 모든 차원을 뛰어넘는 영화적 경험.",
      },
      {
        id: 3,
        name: "leog****",
        score: 5,
        content:
          "전율과 환희의 169분이었다. 그 어떤 영화도 시도한 적 없는 명석함과 감동이 담겨 있었다. 이 영화를 만들어낸 놀란의 야심과 능력이 존경스럽다",
      },
    ],
  },
  {
    id: 2,
    poster: "/images/2.jpeg",
    title: "폭설",
    genre: "Mystery",
    ageRating: "15",
    showStatus: "상영중",
    director: "홍의정",
    casting: [
      { id: 1, name: "김윤석", character: "갑수" },
      { id: 2, name: "구교환", character: "현택" },
      { id: 3, name: "노윤서", character: "선우" },
    ],
    reviews: [
      {
        id: 1,
        name: "이자연",
        score: 5,
        content:
          "설산의 침묵 속 가장 시끄러운 건 이 모든 걸 지켜본 내 심장 소리",
      },
      {
        id: 2,
        name: "남선우",
        score: 5,
        content: "웃다보면 서글픈, 두 서사적 주체의 충돌",
      },
      {
        id: 3,
        name: "rncn****",
        score: 5,
        content:
          "김윤석, 구교화 케미가 돋보임, 왜 살벌한 패트와 매트라고 하는지 알겠는 영화",
      },
    ],
  },
  {
    id: 3,
    poster: "/images/3.jpeg",
    title: "이터널 선샤인",
    genre: "Romance",
    ageRating: "15",
    showStatus: "재개봉",
    director: "미셀 공드리",
    casting: [
      { id: 1, name: "짐 캐리", character: "조엘" },
      { id: 2, name: "케이트 윈슬렛", character: "클레멘타인" },
      { id: 3, name: "커스틴 던스트", character: "매리" },
    ],
    reviews: [
      {
        id: 1,
        name: "황진미",
        score: 5,
        content: "30세 이상, 연애전적 3전 이상 관람가. 사랑이란… 업보다",
      },
      {
        id: 2,
        name: "이동진",
        score: 5,
        content: "지금 사랑 영화가 내게 줄 수 있는 모든 것",
      },
      {
        id: 3,
        name: "kda0****",
        score: 5,
        content: "어떻게 끝나는지를 아는데 시작할 수 있는걸까",
      },
    ],
  },
  {
    id: 4,
    poster: "/images/4.jpeg",
    title: "악마를 보았다",
    genre: "Crime",
    ageRating: "20",
    showStatus: "상영종료",
    director: "김지운",
    casting: [
      { id: 1, name: "이병헌", character: "김수현" },
      { id: 2, name: "최민식", character: "장경철" },
      { id: 3, name: "전국환", character: "장 반장" },
    ],
    reviews: [
      {
        id: 1,
        name: "이용철",
        score: 5,
        content: "시대의 물화인가, 아니면 그냥 이물감인가",
      },
      {
        id: 2,
        name: "이화정",
        score: 5,
        content: "악마를 온전히 보지 못했다",
      },
      {
        id: 3,
        name: "dlal****",
        score: 5,
        content:
          "사랑하는 사람을 위한 광기와 무차별적이고 이유 없는 광기는 눈물 한 방울의 차이다. 결코 잔임함의 차이가 아니다. ",
      },
    ],
  },
];

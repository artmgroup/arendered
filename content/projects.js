window.KEYNOTE_PORTFOLIO = {
  projects: [
    {
      key: "podium126",
      title: { ko: "Podium126", en: "Podium126" },
      type: {
        ko: "로컬 셀렉트숍 인테리어 사진",
        en: "Local Select Shop Interior Photography",
      },
      images: [
        { src: "assets/portfolio-2026/podium-01.webp", alt: { ko: "Podium126 공간 사진", en: "Podium126 interior photograph" }, layout: "wide", aspect: "landscape" },
        { src: "assets/portfolio-2026/podium-02.webp", alt: { ko: "Podium126 내부 진열 사진", en: "Podium126 interior display photograph" }, layout: "half", aspect: "landscape" },
        { src: "assets/portfolio-2026/podium-03.webp", alt: { ko: "Podium126 내부 사진", en: "Podium126 interior photograph" }, layout: "half", aspect: "landscape" },
        { src: "assets/portfolio-2026/podium-04.webp", alt: { ko: "Podium126 공간 디테일 사진", en: "Podium126 interior detail photograph" }, layout: "half", aspect: "landscape" },
        { src: "assets/portfolio-2026/podium-05.webp", alt: { ko: "Podium126 오브제 사진", en: "Podium126 object photograph" }, layout: "half", aspect: "landscape" },
      ],
    },
    {
      key: "museum-archive-mmca",
      title: { ko: "Museum Archive × MMCA", en: "Museum Archive × MMCA" },
      type: { ko: "오브제 사진", en: "Object Photography" },
      images: [
        { src: "assets/portfolio-2026/museum-01.webp", alt: { ko: "Museum Archive × MMCA 작업 장면", en: "Museum Archive × MMCA workshop photograph" }, layout: "landscape", aspect: "landscape" },
        { src: "assets/portfolio-2026/museum-02.webp", alt: { ko: "Museum Archive × MMCA 작업 디테일", en: "Museum Archive × MMCA workshop detail photograph" }, layout: "landscape", aspect: "landscape" },
        { src: "assets/portfolio-2026/museum-03.webp", alt: { ko: "Museum Archive × MMCA 오브제 사진", en: "Museum Archive × MMCA object photograph" }, layout: "landscape", aspect: "landscape" },
        { src: "assets/portfolio-2026/museum-04.webp", alt: { ko: "Museum Archive × MMCA 세로 오브제 사진", en: "Museum Archive × MMCA vertical object photograph" }, layout: "portrait", aspect: "portrait" },
        { src: "assets/portfolio-2026/museum-05.webp", alt: { ko: "Museum Archive × MMCA 오브제 디테일", en: "Museum Archive × MMCA object detail photograph" }, layout: "portrait", aspect: "portrait" },
      ],
    },
    {
      key: "hyundai-motorstudio-seoul",
      title: { ko: "Hyundai Motorstudio Seoul", en: "Hyundai Motorstudio Seoul" },
      type: { ko: "이벤트 사진", en: "Event Photography" },
      images: [
        { src: "assets/portfolio-2026/hyundai-01.webp", alt: { ko: "Hyundai Motorstudio Seoul 이벤트 사진", en: "Hyundai Motorstudio Seoul event photograph" }, layout: "landscape", aspect: "landscape" },
        { src: "assets/portfolio-2026/hyundai-02.webp", alt: { ko: "Hyundai Motorstudio Seoul 행사 장면", en: "Hyundai Motorstudio Seoul event scene" }, layout: "half", aspect: "landscape" },
        { src: "assets/portfolio-2026/hyundai-03.webp", alt: { ko: "Hyundai Motorstudio Seoul 인물 사진", en: "Hyundai Motorstudio Seoul portrait photograph" }, layout: "half", aspect: "landscape" },
        { src: "assets/portfolio-2026/hyundai-04.webp", alt: { ko: "Hyundai Motorstudio Seoul 외관 사진", en: "Hyundai Motorstudio Seoul exterior photograph" }, layout: "landscape", aspect: "landscape" },
      ],
    },
  ],
};

const workTightCropFiles = new Set([
  "hyundai-motorstudio-seoul-02",
  "hyundai-motorstudio-seoul-04",
  "inthelocal-01",
  "inthelocal-02",
  "inthelocal-03",
  "inthelocal-04",
  "podium126-01",
  "podium126-02",
  "podium126-03",
  "podium126-04",
  "museum-archive-29cm-01",
  "museum-archive-29cm-02",
  "museum-archive-29cm-03",
  "museum-archive-29cm-04",
  "museum-archive-29cm-05",
  "reincheonclub-02",
  "reincheonclub-03",
  "reincheonclub-05",
  "museum-archive-mmca-01",
  "museum-archive-mmca-02",
  "museum-archive-mmca-03",
  "museum-archive-mmca-04",
]);

const workExcludedImageNumbers = {
  reincheonclub: new Set([4]),
  inthelocal: new Set([5]),
  podium126: new Set([5]),
};

const brochurePhoto = (filename, title, imageNumber, total, aspect = "landscape") => ({
  src: `assets/brochure-portfolio/${filename}.jpg`,
  crop: workTightCropFiles.has(filename) ? "tight" : "default",
  alt: {
    ko: `${title.ko} 프로젝트 이미지 ${imageNumber}/${total}`,
    en: `${title.en} project image ${imageNumber} of ${total}`,
  },
  aspect,
});

const brochurePhotoSeries = (slug, title, count, portraitImageNumbers = [], excludedImageNumbers = new Set()) => {
  const sourceImageNumbers = Array.from({ length: count }, (_, index) => index + 1).filter(
    (imageNumber) => !excludedImageNumbers.has(imageNumber),
  );
  return sourceImageNumbers.map((sourceImageNumber, index) => {
    return brochurePhoto(
      `${slug}-${String(sourceImageNumber).padStart(2, "0")}`,
      title,
      index + 1,
      sourceImageNumbers.length,
      portraitImageNumbers.includes(sourceImageNumber) ? "portrait" : "landscape",
    );
  });
};

const saintworksPhotos = [
  ["01", 2000, 1334, "남산룸 천장 꽃 설치와 버진로드", "Namsan Room aisle beneath a hanging floral ceiling"],
  ["02", 2000, 1334, "남산룸 단상의 줄 장식과 꽃", "Namsan Room stage with hanging strands and flowers"],
  ["03", 2000, 1334, "남산룸 단상의 원형 꽃 아치", "Circular floral arch on the Namsan Room stage"],
  ["04", 2000, 1334, "남산룸 벚나무 사이의 버진로드", "Namsan Room aisle framed by cherry branches"],
  ["05", 2000, 1334, "남산룸 드레이프와 초록 소재 단상", "Namsan Room stage with drapery and greenery"],
  ["06", 2000, 1334, "남산룸 흰 꽃 버진로드", "White floral aisle in the Namsan Room"],
  ["07", 2000, 1334, "남산룸 흰 드레이프 단상", "Namsan Room stage with white drapery"],
  ["08", 2000, 1334, "로비 원형 테이블의 꽃 장식", "Floral arrangement on a round lobby table"],
  ["09", 2000, 1334, "워터폴 가든의 야외 연회 자리", "Outdoor reception at the Waterfall Garden"],
  ["10", 2000, 1334, "나무에 매단 분홍 장식", "Pink hanging pieces in the trees"],
  ["11", 2000, 1334, "워터폴 가든의 예식 자리", "Ceremony seating at the Waterfall Garden"],
  ["12", 2000, 1334, "그랜드 볼룸 전경", "Grand Ballroom overview"],
  ["13", 2000, 1334, "그랜드 볼룸의 샹들리에와 버진로드", "Grand Ballroom aisle with chandeliers"],
  ["14", 2000, 1334, "그랜드 볼룸 무대의 조명 장식", "Grand Ballroom stage with hanging lights"],
  ["15", 1440, 1800, "안스리움과 흰 꽃", "Anthurium and white flowers"],
  ["16", 1350, 1800, "어두운 볼룸의 테이블 센터피스", "Table centrepiece in a dark ballroom"],
  ["17", 1440, 1800, "회색 화기의 흰 꽃 어레인지먼트", "White arrangement in a grey vessel"],
  ["18", 1440, 1800, "유리 화기의 꽃 어레인지먼트", "Arrangement in a glass bowl"],
  ["19", 1440, 1800, "크리스털 화기의 테이블 꽃", "Table flowers in a crystal bowl"],
  ["20", 1440, 1800, "유리병의 분홍 튤립", "Pink tulips in a glass vase"],
].map(([number, width, height, ko, en]) => ({
  src: `assets/portfolio-2026/saintworks-${number}.webp`,
  width,
  height,
  crop: "default",
  alt: { ko, en },
  aspect: width >= height ? "landscape" : "portrait",
}));

window.BROCHURE_PHOTOGRAPHY_PORTFOLIO = {
  projects: [
    {
      key: "saintworks",
      title: { ko: "Saintworks", en: "Saintworks" },
      type: { ko: "데코레이션 사진", en: "Decoration Photography" },
      images: saintworksPhotos,
    },
    {
      key: "builddweller-29cm",
      title: { ko: "Builddweller × 29CM", en: "Builddweller × 29CM" },
      type: { ko: "인테리어 사진", en: "Interior Photography" },
      images: [
        brochurePhoto("builddweller-29cm-01", { ko: "Builddweller × 29CM", en: "Builddweller × 29CM" }, 1, 2),
        brochurePhoto("builddweller-29cm-02", { ko: "Builddweller × 29CM", en: "Builddweller × 29CM" }, 2, 2),
      ],
    },
    {
      key: "hyundai-motorstudio-seoul",
      title: { ko: "Hyundai Motorstudio Seoul", en: "Hyundai Motorstudio Seoul" },
      type: { ko: "이벤트 사진", en: "Event Photography" },
      images: [
        brochurePhoto("hyundai-motorstudio-booktalk-01", { ko: "Hyundai Motorstudio Seoul 리트레이스 매거진 북토크", en: "Hyundai Motorstudio Seoul RETRACE Magazine book talk" }, 1, 8),
        brochurePhoto("hyundai-motorstudio-booktalk-02", { ko: "Hyundai Motorstudio Seoul 리트레이스 매거진 북토크", en: "Hyundai Motorstudio Seoul RETRACE Magazine book talk" }, 2, 8),
        brochurePhoto("hyundai-motorstudio-booktalk-03", { ko: "Hyundai Motorstudio Seoul 리트레이스 매거진 북토크", en: "Hyundai Motorstudio Seoul RETRACE Magazine book talk" }, 3, 8),
        brochurePhoto("hyundai-motorstudio-booktalk-04", { ko: "Hyundai Motorstudio Seoul 리트레이스 매거진 북토크", en: "Hyundai Motorstudio Seoul RETRACE Magazine book talk" }, 4, 8),
        brochurePhoto("hyundai-motorstudio-seoul-01", { ko: "Hyundai Motorstudio Seoul", en: "Hyundai Motorstudio Seoul" }, 5, 8),
        brochurePhoto("hyundai-motorstudio-seoul-02", { ko: "Hyundai Motorstudio Seoul", en: "Hyundai Motorstudio Seoul" }, 6, 8),
        brochurePhoto("hyundai-motorstudio-booktalk-05", { ko: "Hyundai Motorstudio Seoul 리트레이스 매거진 북토크", en: "Hyundai Motorstudio Seoul RETRACE Magazine book talk" }, 7, 8, "portrait"),
        brochurePhoto("hyundai-motorstudio-booktalk-06", { ko: "Hyundai Motorstudio Seoul 리트레이스 매거진 북토크", en: "Hyundai Motorstudio Seoul RETRACE Magazine book talk" }, 8, 8, "portrait"),
      ],
    },
    {
      key: "museum-archive-29cm",
      title: { ko: "Museum Archive", en: "Museum Archive" },
      type: { ko: "프로세스 영상 & 사진", en: "Process Video & Photography" },
      images: [
        ...brochurePhotoSeries("museum-archive-29cm", { ko: "Museum Archive", en: "Museum Archive" }, 6),
        ...brochurePhotoSeries("museum-archive-mmca", { ko: "Museum Archive", en: "Museum Archive" }, 4, [1, 2, 3, 4]),
      ],
    },
    {
      key: "reincheonclub",
      title: { ko: "Reincheonclub", en: "Reincheonclub" },
      type: { ko: "에디토리얼 사진", en: "Editorial Photography" },
      images: brochurePhotoSeries("reincheonclub", { ko: "Reincheonclub", en: "Reincheonclub" }, 5, [], workExcludedImageNumbers.reincheonclub),
    },
    {
      key: "inthelocal",
      title: { ko: "Inthelocal", en: "Inthelocal" },
      type: { ko: "로컬 아카이브 사진", en: "Local Archive Photography" },
      images: brochurePhotoSeries("inthelocal", { ko: "Inthelocal", en: "Inthelocal" }, 5, [], workExcludedImageNumbers.inthelocal),
    },
    {
      key: "podium126",
      title: { ko: "Podium126", en: "Podium126" },
      type: { ko: "로컬 셀렉트숍 인테리어 사진", en: "Local Select Shop Interior Photography" },
      images: brochurePhotoSeries("podium126", { ko: "Podium126", en: "Podium126" }, 5, [], workExcludedImageNumbers.podium126),
    },
    {
      key: "builddweller-product",
      title: { ko: "Builddweller", en: "Builddweller" },
      type: { ko: "제품 사진", en: "Product Photography" },
      images: [
        brochurePhoto("builddweller-product-01", { ko: "Builddweller", en: "Builddweller" }, 1, 1, "panorama"),
      ],
    },
  ],
};

window.MOVING_IMAGE_PORTFOLIO = {
  projects: [
    {
      key: "hyundai-motorstudio-opening-2025",
      title: { ko: "Hyundai Motor Studio Seoul", en: "Hyundai Motor Studio Seoul" },
      type: { ko: "SNS 프로모션 필름 · 2025", en: "SNS Promotion Film · 2025" },
      href: "https://www.youtube.com/watch?v=sZ6OwEBDlIw",
      image: {
        src: "assets/video-stills/cropped/hyundai-motorstudio-opening-2025.png",
        alt: { ko: "Hyundai Motor Studio Seoul 오프닝 프로모션의 외관 스틸", en: "Exterior still from the Hyundai Motor Studio Seoul opening promotion" },
      },
      films: [
        {
          title: { ko: "Opening Promotion", en: "Opening Promotion" },
          href: "https://www.youtube.com/watch?v=sZ6OwEBDlIw",
          image: {
            src: "assets/video-stills/cropped/hyundai-motorstudio-opening-2025.png",
            alt: { ko: "Hyundai Motor Studio Seoul 오프닝 프로모션의 외관 스틸", en: "Exterior still from the Hyundai Motor Studio Seoul opening promotion" },
          },
        },
        {
          title: { ko: "RETRACE Magazine Book Talk", en: "RETRACE Magazine Book Talk" },
          href: "https://www.instagram.com/hyundai.motorstudio/reel/DQbIIAnCVrs/",
          image: {
            src: "assets/brochure-portfolio/hyundai-motorstudio-booktalk-03.jpg",
            alt: { ko: "리트레이스 매거진 북토크에서 스텔라를 둘러보는 관람객", en: "Visitors around a Hyundai Stellar at the RETRACE Magazine book talk" },
          },
        },
      ],
    },
    {
      key: "olectronica-studio-2026",
      title: { ko: "Olectronica Studio", en: "Olectronica Studio" },
      type: { ko: "아티스트 스튜디오 필름 · 2026", en: "Artist Studio Film · 2026" },
      href: "https://www.youtube.com/watch?v=U92-MEjVzZc",
      credits: [
        { label: { ko: "촬영", en: "Film" }, value: "Kojima Naoto, Kong Jisu" },
        { label: { ko: "사운드", en: "Sound" }, value: "Jeong Sewon" },
      ],
      image: {
        src: "assets/video-stills/cropped/olectronica-studio-2026.jpg",
        alt: { ko: "체육관을 쓰는 Olectronica 작업실 전경", en: "Wide view of Olectronica’s studio in a gymnasium" },
      },
      images: brochurePhotoSeries("olectronica-studio", { ko: "Olectronica Studio", en: "Olectronica Studio" }, 10),
    },
    {
      key: "builddweller-short-film-2026",
      title: { ko: "Builddweller", en: "Builddweller" },
      type: { ko: "숏폼 필름 · 2026", en: "Short-Form Film · 2026" },
      href: "https://www.youtube.com/shorts/kAGEfvEhUkU",
      credits: [
        { label: { ko: "기획", en: "Planning" }, value: "Jeong Heewon, Kong Jisu" },
        { label: { ko: "촬영", en: "Film" }, value: "Jeong Heewon, Kong Jisu" },
        { label: { ko: "편집", en: "Edit" }, value: "Jeong Heewon, Kong Jisu" },
      ],
      image: {
        src: "assets/brochure-portfolio/builddweller-short-film.jpg",
        alt: { ko: "Builddweller 숏폼 영상의 파츠, 집기, 공간 장면", en: "Parts, furniture and a room from the Builddweller short-form film" },
      },
    },
  ],
};

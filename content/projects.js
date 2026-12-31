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

window.BROCHURE_PHOTOGRAPHY_PORTFOLIO = {
  projects: [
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
        src: "assets/brochure-portfolio/olectronica-studio-03.jpg",
        alt: { ko: "위에서 본 Olectronica 작업실", en: "Olectronica’s studio seen from above" },
      },
      // Photo 03 is the film's cover, so the photographs below the film leave it out.
      images: brochurePhotoSeries("olectronica-studio", { ko: "Olectronica Studio", en: "Olectronica Studio" }, 10, [], new Set([3])),
    },
    {
      key: "hyundai-motorstudio-christmas-mobility-town-2024",
      title: { ko: "Hyundai Motor Studio Christmas Mobility Town Project", en: "Hyundai Motor Studio Christmas Mobility Town Project" },
      type: { ko: "SNS 프로모션 필름 · 2024", en: "SNS Promotion Film · 2024" },
      href: "https://www.instagram.com/reel/DDtSDTopCWq/",
      image: {
        src: "assets/video-stills/cropped/hyundai-motorstudio-christmas-mobility-town-2024.png",
        alt: { ko: "Hyundai Motor Studio 크리스마스 모빌리티 타운의 컬러 블록 설치 스틸", en: "Colour-block installation still from the Hyundai Motor Studio Christmas Mobility Town project" },
      },
    },
  ],
};

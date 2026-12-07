export type ProjectModule =
  | { type: "image"; src: string }
  | { type: "iframe"; src: string; ratio: number };

export type BehanceProject = {
  id: string;
  title: string;
  tagline: string;
  descriptionKo: string;
  descriptionEn: string;
  modules: ProjectModule[];
  url: string;
  overviewImage: string;
};

// Helper for image URLs (max_3840_webp for high resolution)
const img = (path: string): ProjectModule => ({
  type: "image",
  src: `https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/${path}`,
});
const vimeo = (src: string, ratio: number): ProjectModule => ({ type: "iframe", src, ratio });

export const behanceProjects: BehanceProject[] = [
  {
    id: "neoul",
    title: "Neoul: casual accessory brand",
    tagline: "Ride Your Own Wave, Neoul",
    descriptionKo:
      "Neoul(너울)은 바다의 분위기를 감각적인 디자인으로 풀어낸 캐주얼 액세서리 브랜드입니다. 바다의 큰 물결을 뜻하는 '너울'에서 이름을 따, 진주·조개·실버를 소재로 한 주얼리와 소품을 선보입니다. 차분한 은빛과 유려한 곡선으로 몽환적이면서도 가볍게 즐길 수 있는 디자인을 지향합니다.",
    descriptionEn:
      "Neoul is a casual accessory brand that translates the mood of the sea into sensory, refined design. Named after \"Neoul,\" the Korean word for the sea's rolling swell, it offers jewelry and lifestyle objects made with pearls, shells and silver. With calm silver tones and flowing curves, its designs aim to feel dreamy yet light and easy to enjoy.",
    url: "https://www.behance.net/gallery/259168205/Neoulcasual-accessory-brand",
    overviewImage: "/images/overview-neoul.png",
    modules: [
      img("b3c990259168205.6b16ce99d7057.png"),
      img("b38249259168205.6b16ce99d308a.png"),
      img("307ff5259168205.6b16ce99d3841.png"),
      img("d2a7c3259168205.6b16ce99d4b72.png"),
      img("625102259168205.6b16ce99d3fe6.png"),
      vimeo("https://player.vimeo.com/video/1250956583?autoplay=1&muted=1&loop=1&background=1&autopause=0", 1.7304),
      img("8d119d259168205.6b16ce99d3c14.png"),
      img("82afd0259168205.6b16ce99d52e6.png"),
      img("694a65259168205.6b16ce99d4f45.png"),
      img("40ca35259168205.6b16ce99d77b0.png"),
      img("4df2f7259168205.6b16ce99d43a0.png"),
      img("cb9eb8259168205.6b16ce99d348c.png"),
      img("1799ee259168205.6b16ce99d7420.png"),
      img("6b196e259168205.6b16ce99d68db.png"),
      img("6e6a73259168205.6b16ce99d7b45.png"),
      img("5609d9259168205.6b16ce99d5dad.png"),
      vimeo("https://player.vimeo.com/video/1250850757?autoplay=1&muted=1&loop=1&background=1&autopause=0", 1.7765),
      img("fb5a4d259168205.6b16ce99d56a6.png"),
      img("c66fa1259168205.6b16ce99d6160.png"),
      img("9238ee259168205.6b16ce99d6ca0.png"),
      img("89b45f259168205.6b16ce99d651c.png"),
      vimeo("https://player.vimeo.com/video/1250849487?autoplay=1&muted=1&loop=1&background=1&autopause=0", 1.4166),
      img("60420f259168205.6b16ce99d4799.png"),
      img("0958da259168205.6b16ce99d5a37.png"),
      img("f7435c259168205.6b16ce99d2c05.png"),
    ],
  },
  {
    id: "sepya",
    title: "Sepya Branding",
    tagline: "Made To Be Worn Out.",
    descriptionKo:
      "Sepya(세피야)는 시간이 지나도 바래지 않고, 오히려 깊어지는 색을 담은 컬러 코스메틱 브랜드입니다.",
    descriptionEn:
      "Sepya is a color cosmetics brand holding hues that do not fade but deepen with time.",
    url: "https://www.behance.net/gallery/258494907/Sepya-Branding",
    overviewImage: "/images/overview-sepya.png",
    modules: [
      img("4f18ea258494907.6af88077942ff.png"),
      img("69c58c258494907.6af88077927e0.png"),
      img("bee52f258494907.6af880779358a.png"),
      vimeo("https://player.vimeo.com/video/1246861215?background=1&autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&dnt=1", 1.3083),
      vimeo("https://player.vimeo.com/video/1246862227?background=1&autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&dnt=1", 1.9907),
      img("982d48258494907.6af8807792ed1.png"),
      img("b5a1a7258494907.6af880779648e.png"),
      vimeo("https://player.vimeo.com/video/1246862966?background=1&autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&dnt=1", 1.9907),
      img("1b6b80258494907.6afa805cad6ec.png"),
      img("ed7864258494907.6af8807791b15.png"),
      img("e57ca5258494907.6afa805cad011.png"),
      img("277531258494907.6af8807790e11.png"),
      img("0f5cf9258494907.6af8807796afe.png"),
      img("93bd54258494907.6af87a98d0f93.png"),
      img("ad17b2258494907.6afa89989b075.png"),
      vimeo("https://player.vimeo.com/video/1247028381?autoplay=0&muted=0&loop=0&autopause=0&playsinline=1&dnt=1", 1.7750),
      img("26d40e258494907.6af8821e04869.png"),
      vimeo("https://player.vimeo.com/video/1246863260?background=1&autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&dnt=1", 1.5000),
      img("8cfcf2258494907.6af8807793c6c.png"),
      img("acc578258494907.6af8807794940.png"),
      img("11a295258494907.6af8807790026.png"),
      img("47abcc258494907.6af8807795e35.png"),
      img("d53314258494907.6af87a98cf826.png"),
      img("28c234258494907.6af8807791490.png"),
      img("3831e7258494907.6af881237b47c.png"),
      img("26ab2f258494907.6af8807790738.png"),
    ],
  },
  {
    id: "bimo",
    title: "BIMO App Branding",
    tagline: "AI-powered interactive storybook for children",
    descriptionKo:
      "BIMO(비모)는 아이의 그림이 AI와 함께 캐릭터와 동화로 자라나는 인터랙티브 동화책 서비스입니다.",
    descriptionEn:
      "BIMO is an interactive storybook service in which a child's drawings grow — with AI — into characters and stories.",
    url: "https://www.behance.net/gallery/257573415/BIMO-App-Branding",
    overviewImage: "/images/overview-bimo.png",
    modules: [
      img("0c66b4257573415.6addc66a4c09e.png"),
      img("a77b15257573415.6addc66a4d1fe.png"),
      img("9d4c9c257573415.6addc66a4d9f3.png"),
      img("dee854257573415.6addc66a4f5e5.png"),
      img("3cf81d257573415.6addc66a4a668.png"),
      img("ab635d257573415.6addc66a4b429.png"),
      img("7428ca257573415.6addc66a4e1c0.png"),
      img("d4c464257573415.6addc66a4c519.png"),
      vimeo("https://player.vimeo.com/video/1239193776?background=1&autoplay=1&loop=1&muted=1&autopause=0&quality=2k", 3.4355),
      img("1a0c21257573415.6addc66a4af74.png"),
      img("d6664f257573415.6addc66a4e5c8.png"),
      img("703607257573415.6addd1c2d21e3.png"),
      img("6c3e7b257573415.6addcf9e8f96d.png"),
      img("36615a257573415.6addc66a4bc7f.png"),
      img("7a62e9257573415.6addc66a4e9d6.png"),
      vimeo("https://player.vimeo.com/video/1239203470?autoplay=1&loop=1&muted=1&autopause=0&playsinline=1&quality=2k&controls=0&title=0&byline=0&portrait=0&dnt=1", 1.7667),
      img("7b1d86257573415.6addc66a4b82d.png"),
      img("346d1c257573415.6addc66a4c960.png"),
      vimeo("https://player.vimeo.com/video/1239197880?autoplay=1&loop=1&muted=1&autopause=0&quality=2k&controls=0&title=0&byline=0&portrait=0&dnt=1", 2.0286),
      img("e91689257573415.6addc66a4f1ef.png"),
      vimeo("https://player.vimeo.com/video/1239198575?autoplay=1&loop=1&muted=1&autopause=0&quality=2k&controls=0&title=0&byline=0&portrait=0&dnt=1", 2.0882),
      vimeo("https://player.vimeo.com/video/1239200608?autoplay=1&loop=1&muted=1&autopause=0&playsinline=1&quality=2k&controls=0&title=0&byline=0&portrait=0&dnt=1", 2.0882),
      img("7ac493257573415.6addc66a4d61c.png"),
      img("727fb9257573415.6addc66a4edc5.png"),
      img("3d7ef8257573415.6adedee41d542.png"),
    ],
  },
];

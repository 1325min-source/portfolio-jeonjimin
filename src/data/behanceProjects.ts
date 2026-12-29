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
  overviewImage?: string;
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
    modules: [
      img("b3c990259168205.6b16ce99d7057.png"),
      img("b38249259168205.6b16ce99d308a.png"),
      img("307ff5259168205.6b16ce99d3841.png"),
      img("d2a7c3259168205.6b16ce99d4b72.png"),
      img("625102259168205.6b16ce99d3fe6.png"),
      vimeo("https://player.vimeo.com/video/1256778582?autoplay=1&muted=1&loop=1&background=1&autopause=0", 1.7305),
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
      vimeo("https://player.vimeo.com/video/1256779016?autoplay=1&muted=1&loop=1&background=1&autopause=0", 1.7766),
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
    modules: [
      img("e7db5c258494907.6b26bdcbb8dd0.png"),
      img("3dcced258494907.6b272c8c79942.png"),
      img("b8ac12258494907.6b272c8c7948f.png"),
      vimeo("https://player.vimeo.com/video/1256774741?autoplay=1&muted=1&loop=1&background=1&autopause=0", 1.3096),
      vimeo("https://player.vimeo.com/video/1246862227?background=1&autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&dnt=1", 1.9907),
      img("982d48258494907.6af8807792ed1.png"),
      img("8a61c3258494907.6b274bb16b046.png"),
      vimeo("https://player.vimeo.com/video/1256790719?autoplay=1&muted=1&loop=1&background=1&autopause=0", 1.7766),
      img("121623258494907.6b272f6358538.png"),
      img("f8adf1258494907.6b27412d156bc.png"),
      img("ed7864258494907.6af8807791b15.png"),
      img("8531bf258494907.6b272f6357dbb.png"),
      img("76dacd258494907.6b272fcc1eba6.png"),
      img("93bd54258494907.6af87a98d0f93.png"),
      img("0f5cf9258494907.6af8807796afe.png"),
      img("28ad17258494907.6b274bb16aad1.png"),
      img("84d522258494907.6b27612bcc600.png"),
      img("a2ec7e258494907.6b27430128da0.png"),
      img("26d40e258494907.6af8821e04869.png"),
      vimeo("https://player.vimeo.com/video/1246863260?background=1&autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&dnt=1", 1.5000),
      img("8cfcf2258494907.6af8807793c6c.png"),
      img("acc578258494907.6af8807794940.png"),
      img("11a295258494907.6af8807790026.png"),
      img("47abcc258494907.6af8807795e35.png"),
      img("d53314258494907.6af87a98cf826.png"),
      img("28c234258494907.6af8807791490.png"),
      img("3831e7258494907.6af881237b47c.png"),
      img("f35988258494907.6b274d220298f.png"),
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
    modules: [
      img("b53588257573415.6b260f3576f34.png"),
      img("89392d257573415.6b260318574de.png"),
      img("f65eec257573415.6b260318582f4.png"),
      img("5daf2c257573415.6b26031858c46.png"),
      img("b7b40b257573415.6b26031857bfa.png"),
      img("56c1f5257573415.6b260f3575f19.png"),
      img("742a72257573415.6b26b9fe3c0e6.png"),
      vimeo("https://player.vimeo.com/video/1239193776?background=1&autoplay=1&loop=1&muted=1&autopause=0&quality=2k", 3.4355),
      img("1a0c21257573415.6addc66a4af74.png"),
      img("d6664f257573415.6addc66a4e5c8.png"),
      img("341805257573415.6b260f3576ad4.png"),
      img("6c3e7b257573415.6addcf9e8f96d.png"),
      img("bce670257573415.6b260f3576684.png"),
      vimeo("https://player.vimeo.com/video/1256734147?autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&controls=0&title=0&byline=0&portrait=0&quality=2k&dnt=1", 2798 / 6770),
      img("cdc58b257573415.6b26b7f492bc6.png"),
      vimeo("https://player.vimeo.com/video/1239203470?autoplay=1&loop=1&muted=1&autopause=0&playsinline=1&quality=2k&controls=0&title=0&byline=0&portrait=0&dnt=1", 1.7667),
      img("7b1d86257573415.6addc66a4b82d.png"),
      img("ec6b9b257573415.6b260f3576319.png"),
      vimeo("https://player.vimeo.com/video/1239197880?autoplay=1&loop=1&muted=1&autopause=0&quality=2k&controls=0&title=0&byline=0&portrait=0&dnt=1", 2.0286),
      img("893947257573415.6b260f35757ba.png"),
      vimeo("https://player.vimeo.com/video/1239198575?autoplay=1&loop=1&muted=1&autopause=0&quality=2k&controls=0&title=0&byline=0&portrait=0&dnt=1", 2.0882),
      vimeo("https://player.vimeo.com/video/1239200608?autoplay=1&loop=1&muted=1&autopause=0&playsinline=1&quality=2k&controls=0&title=0&byline=0&portrait=0&dnt=1", 2.0882),
      img("7ac493257573415.6addc66a4d61c.png"),
      vimeo("https://player.vimeo.com/video/1256716087?autoplay=0&muted=0&loop=0&autopause=0&playsinline=1&title=0&byline=0&portrait=0&dnt=1", 2800 / 2804),
      img("727fb9257573415.6addc66a4edc5.png"),
      img("ee1d0f257573415.6b260f3575340.png"),
    ],
  },
  {
    id: "onstage",
    title: "Onstage : XR Speech Service",
    tagline: "Practice like it's real",
    descriptionKo:
      "Onstage(온스테이지)는 실제 무대의 긴장감을 미리 경험하는 XR 발표 연습 서비스입니다.",
    descriptionEn:
      "Onstage is an XR speech practice service that lets you experience the tension of a real stage in advance.",
    url: "https://www.behance.net/gallery/260307197/Onstage-XR-Speech-Service",
    modules: [
      img("816e29260307197.6b2e114f74e57.png"),
      img("9a16ef260307197.6b2a1114b44c7.png"),
      vimeo("https://player.vimeo.com/video/1258511569?autoplay=1&muted=1&loop=1&autopause=0&playsinline=1&title=0&byline=0&portrait=0", 1920 / 1080),
      img("d299e6260307197.6b2cf2217b006.png"),
      img("758fbe260307197.6b2a2b3d9b9c4.png"),
      img("9c4d66260307197.6b2e197d7c87e.png"),
      img("08d189260307197.6b2e1ae1650b2.png"),
      img("971b08260307197.6b2e114f7572b.png"),
      img("4a0a68260307197.6b2e052a46349.png"),
      img("78dd50260307197.6b2d1d3a5c0a9.png"),
      img("fe22fb260307197.6b2e8354de0df.png"),
      img("87ab98260307197.6b2d374808a16.png"),
      vimeo("https://player.vimeo.com/video/1258009270?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 1576),
      img("dc42a7260307197.6b2d417629d9b.png"),
      img("d5bd01260307197.6b2d374808082.png"),
      img("56867c260307197.6b2d417629600.png"),
      img("0105e6260307197.6b2d3748094b4.png"),
      img("1b4fd8260307197.6b2e052a46b23.png"),
      img("7d7783260307197.6b2e20abe7b76.png"),
      vimeo("https://player.vimeo.com/video/1257951697?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2252),
      vimeo("https://player.vimeo.com/video/1257951983?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2252),
      vimeo("https://player.vimeo.com/video/1257954636?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2252),
      vimeo("https://player.vimeo.com/video/1257956435?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2252),
      vimeo("https://player.vimeo.com/video/1257959269?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2252),
      vimeo("https://player.vimeo.com/video/1257993676?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2252),
      vimeo("https://player.vimeo.com/video/1257997285?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2252),
      vimeo("https://player.vimeo.com/video/1257999126?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2252),
      vimeo("https://player.vimeo.com/video/1258470450?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2342),
      vimeo("https://player.vimeo.com/video/1258475322?background=1&autoplay=1&muted=1&loop=1&autopause=0", 2800 / 2242),
      img("9c498c260307197.6b2f4e086cd8b.png"),
      img("1caf84260307197.6b2f5a51cbb9a.png"),
      img("190856260307197.6b2f5a51cb43c.png"),
      img("a66846260307197.6b2f4e086c6c2.png"),
    ],
  },
];

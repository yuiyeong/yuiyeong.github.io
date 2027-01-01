<%*
// 제목 입력 받기
const title = await tp.system.prompt("포스트 제목");
if (!title) throw new Error("제목이 필요합니다");

const post_filename = await tp.system.prompt("포스트 파일 이름을 간단한 영어로 적어주세요.");
if (!post_filename) throw new Error("포스트 파일 이름이 필요합니다");

// 이야기 종류마다 목차가 다르다. 목차는 여기서 자유롭게 고치면 된다.
// category 는 _data/topics.yml 의 categories 와 맞춘다. spoiler 가 true 면 접어 두는 칸을 넣는다.
const stories = [
  {
    label: "🔥 실무에서 푼 문제",
    category: "WORK",
    outline: ["🔥 무슨 일이 있었냐면", "🔍 범인을 찾아서", "🛠️ 이렇게 풀었다", "📊 그래서 나아졌나", "💭 다시 한다면"],
  },
  {
    label: "🛠️ 직접 만든 것",
    category: "PROJECT",
    outline: ["🤷 어쩌다 만들었냐면", "✂️ 넣은 것과 뺀 것", "🛠️ 이렇게 만들었다", "🪨 만들다 걸린 것", "🌱 만들고 나서"],
  },
  {
    label: "🎬 영화",
    category: "MOVIE",
    outline: ["🎬 어떤 영화냐면", "🍿 보는 동안", "🌙 보고 나서"],
    spoiler: true,
  },
  {
    label: "📖 책",
    category: "BOOK",
    outline: ["📖 어떤 책이냐면", "🔖 밑줄 그은 곳", "☕ 덮고 나서"],
    spoiler: true,
  },
  {
    label: "📱 웹소설",
    category: "WEBNOVEL",
    outline: ["📱 어떤 작품이냐면", "🌀 다음 화를 누르게 한 것", "💭 읽고 나서"],
    spoiler: true,
  },
  {
    label: "🖼️ 전시",
    category: "EXHIBITION",
    outline: ["🖼️ 어떤 전시냐면", "👀 오래 서 있던 자리", "🚶 나오는 길에"],
  },
  {
    label: "🎭 공연",
    category: "PERFORMANCE",
    outline: ["🎭 어떤 공연이냐면", "🎶 아직 맴도는 순간", "👏 막이 내리고"],
    spoiler: true,
  },
  {
    label: "🍃 겪은 일과 생각 (목차 없이 시작)",
    category: "LIFE",
    outline: [],
  },
];

const story = await tp.system.suggester(
  stories.map((s) => s.label),
  stories,
  false,
  "어떤 이야기인가요?"
);
if (!story) throw new Error("이야기 종류를 골라야 합니다");

// 제목은 이모지로 시작한다. 직접 넣지 않았으면 이야기 종류의 이모지를 붙인다.
const emoji = story.label.split(" ")[0];
const postTitle = /^\p{Extended_Pictographic}/u.test(title) ? title : `${emoji} ${title}`;

// 파일명 생성 (YYYY-MM-DD-title.md 형식)
const fileDate = tp.date.now("YYYY-MM-DD");
const fileName = fileDate + "-" + post_filename.toLowerCase().replace(/\s+/g, '-');

// 템플릿 내용 생성 (대표 글은 pin 을 true 로 바꾸며, 최대 3편까지 고정)
const frontMatter = `---
title: ${JSON.stringify(postTitle)}
date: ${tp.date.now("YYYY-MM-DD HH:mm:00 +0900")}
categories: [ ${story.category} ]
tags: [ "GeekAndChill", "기깬칠" ]
pin: false
toc: true
comments: false
mermaid: true
math: false
---`;

const spoiler = `<details markdown="1">
<summary>🤫 여기부터는 스포일러</summary>

결말까지 본 사람과 나누고 싶은 이야기

</details>`;

const sections = story.outline.map((heading) => `## ${heading}`);
if (story.spoiler) sections.push(spoiler);
const content = "\n\n" + sections.join("\n\n") + "\n";

// 파일 이름 변경 및 내용 설정
await tp.file.rename(fileName);
tR = frontMatter + content;
-%>

/* ============================================================
   게임 목록 — 이 파일만 고치면 사이트의 게임 카드와 설명이 바뀝니다.
   (GitHub 저장소에서 games.js 를 열고 연필 아이콘으로 수정한 뒤 Commit changes)

   고칠 때 규칙
   1) 글자는 반드시 큰따옴표 " " 안에 씁니다. 글 안에서 큰따옴표를 쓰고 싶으면 \" 로 씁니다.
   2) 게임 하나는 { ... } 이고, 게임과 게임 사이에는 쉼표(,)가 필요합니다.
   3) 항목 끝의 쉼표(,)를 지우지 마세요. 단, 마지막 항목(desc)만 쉼표가 없습니다.
   4) 게임을 지우려면 { ... } 한 덩어리(앞뒤 쉼표 정리 포함)를 통째로 지웁니다.

   항목 설명
   id       : 영문 소문자·숫자·하이픈. 한 번 정하면 바꾸지 마세요(코멘트가 이 값에 묶입니다)
   title    : 게임 이름
   cat      : 분류. 아래 CATEGORIES 의 id 중 하나 ("mobile" 또는 "proto")
   status   : 카드에 보이는 상태 표시 (예: 개발 중, 출시, 테스트 중)
   tagline  : 카드에 보이는 한 줄 소개
   platform : 플랫폼 표시
   accent   : 게임 대표 색 (#RRGGBB)
   theme    : 분위기 그림. "lantern"(등불 저택) 또는 "gears"(톱니·증기) 또는 "stars"(별)
   desc     : 게임을 눌렀을 때 위쪽에 보이는 설명
   ============================================================ */

const CATEGORIES = [
  {id:"all",    label:"전체"},
  {id:"mobile", label:"모바일"},
  {id:"proto",  label:"프로토타입"}
];

const GAMES = [
  {
    id: "light-on-mansion",
    title: "LIGHT ON Mansion",
    cat: "mobile",
    status: "개발 중",
    tagline: "등불 하나로 밤의 저택을 버티는 서바이벌",
    platform: "Android (Godot)",
    accent: "#f2c46d",
    theme: "lantern",
    desc: "어두운 저택에서 등불 하나에 의지해 밤을 버티는 게임입니다. 스테이지 구성, 난이도, 조작감 위주로 의견을 들려주세요."
  },
  {
    id: "rusted-road",
    title: "녹슨 길 (RUSTED ROAD)",
    cat: "proto",
    status: "개발 중",
    tagline: "거대한 기계 다리로 걷는 기지를 몰고 폐허를 건너는 스팀펑크 경영",
    platform: "웹 프로토타입",
    accent: "#d9803f",
    theme: "gears",
    desc: "산업로봇이 폭주해 무너진 세계에서, 다리로 걷는 보행선을 꾸리며 길 끝의 등대를 향해 나아가는 이동형 기지 경영 게임입니다. 장치 설명이 직관적인지, 조작이 편한지, 처음 10분의 흐름이 어땠는지 들려주세요."
  }
];

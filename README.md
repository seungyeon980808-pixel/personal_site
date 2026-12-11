# psy.ai.kr

개인 사이트 [www.psy.ai.kr](https://www.psy.ai.kr) 의 원본입니다. GitHub Pages로 `main`을 그대로 게시합니다(`CNAME`).

## 주소별 폴더

| 주소 | 폴더 | 내용 |
|---|---|---|
| `/` | `index.html`, `assets/` | 첫 화면 |
| `/class` | `class/` | 학습지·공지 자료실 |
| `/guide` | `guide/` | 교사·학생·학부모 AI 사용 지침서 |
| `/sc` | `sc/` | 소통 창구(칠판 앱, Firebase) |
| `/upload` | `upload/` | 파일 수합 도구 입구 |
| `/ourdocs` | `ourdocs/` | OurDocs 입구 |
| `/paper` | `paper/` | paper.5e.ai.kr 로 넘기는 주소 |

`docfinder/`, `docsbox/`, `hub/`, `memo/`, `projects/`, `prototypes/`, `shader-experiment/` 는 예전 실험입니다.

## 검사

```bash
npm install
npx playwright test
```

Firestore 규칙은 `firestore.rules`, 규칙 검사는 `firebase.rules-test.json` 을 씁니다.

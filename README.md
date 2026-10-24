# 내 앱 모음

`apps/` 폴더에 HTML 파일을 넣으면 휴대폰 앱 목록에 자동으로 나타납니다.

- 이름: 파일의 `<title>` 내용
- 설명(선택): `<meta name="description" content="...">`
- 파일 하나에 CSS/JS를 모두 넣은 단일 HTML이 가장 안전합니다.

## 파일 추가
GitHub 저장소 → `apps` 폴더 → Add file → Upload files → 드래그 → Commit changes.
1~2분 뒤 휴대폰 앱에서 ↻(또는 앱 다시 열기)하면 반영됩니다.

## 구조
- `index.html` 런처 화면
- `build.js` 배포 때 apps 폴더를 읽어 `apps.json` 목록 생성
- `manifest.webmanifest`, 아이콘 → 홈 화면 설치용

## Cloudflare Pages 설정값
- Framework preset: None
- Build command: `node build.js`
- Build output directory: `/`

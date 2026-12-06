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

## 아이콘·이름·설명 수정
목록 오른쪽 위 ✎ → 수정할 카드 선택 → 이모지/사진, 배경색, 이름, 설명 입력 → 저장.

### 모든 기기에 반영하려면 (GitHub 연결)
1. GitHub → Settings → Developer settings → Fine-grained tokens → 새 토큰
   (이 저장소만 선택, Contents: Read and write)
2. 허브 ✎ → 'GitHub 연결' → 저장소(아이디/저장소), 브랜치, 토큰 입력 → 연결
3. 이후 저장하면 저장소의 `apps-meta.json`에 커밋되고, Netlify 재배포(1~2분) 뒤 모든 기기에 반영됩니다.
- 토큰은 수정할 기기에만 입력하면 됩니다. 보기만 하는 기기는 입력 불필요.
- 연결 전에 저장한 수정 내용은 연결할 때 자동으로 올라갑니다.
- 연결하지 않으면 그 기기 브라우저에만 저장됩니다.

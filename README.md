# 선물저널 (Sunmool)

React + Vite로 만든 선물 큐레이션 사이트입니다.

- 운영 주소: https://present.tipspedia.kr
- Firebase 프로젝트: `tipspedia-kr`
- 전용 Hosting 사이트: `tipspedia-present`
- GitHub: https://github.com/playskang-svg/sunmool (private)

## 로컬 실행

Node.js 22 이상에서 실행합니다. 현재 화면에는 Gemini API 키가 필요하지 않습니다.

```sh
npm ci
npm run dev
```

## 검증 및 자동 배포

```sh
npm run lint
npm run build
```

`.github/workflows/firebase-hosting.yml`이 PR에서 타입 검사와 빌드를 실행하고,
`main` 반영 시 Firebase Hosting에 `dist/`를 배포합니다.
배포 후 `version.txt`가 해당 Git 커밋과 일치하는지 확인합니다.
별도 `verify-domain` 작업이 `present.tipspedia.kr`의 유효한 HTTPS 인증서와
배포 커밋까지 확인해야 전체 워크플로가 성공합니다. 최초 인증서 발급 중에는
최대 30분간 재확인하며, 시간 내 완료되지 않으면 실패로 표시합니다.
수동 실행은 GitHub Actions의 Run workflow에서 main을 선택합니다.

배포 전용 서비스계정은 GitHub Actions의
`FIREBASE_SERVICE_ACCOUNT_TIPSPEDIA_KR` 시크릿에 보관합니다.
키를 소스, `.env`, 로그에 넣지 않습니다.

커스텀 도메인은 Firebase Hosting에서 인증서를 관리하며,
Cloudflare DNS는 프록시를 끈 DNS only로 연결합니다.
배포 대상은 `firebase.json`의 `hosting.site`로 고정되어 있어
기존 `tipspedia-kr` 메인 사이트의 콘텐츠를 덮어쓰지 않습니다.

## 현재 앱 범위

현재 원본은 정적 프런트엔드입니다. 기사 편집은 React 메모리 상태에만
반영되며 새로고침하면 초기화됩니다. 상품 데이터에는 `example-*` 예시 링크가
포함되어 있습니다. Firebase Hosting 연결은 CMS나 실제 제휴 API 연동을 추가하지 않습니다.

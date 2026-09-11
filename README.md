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

## 제휴 링크 운영

`linkmgr`의 쿠팡 API 클라이언트로 후보를 수집한 뒤 상품명·모델·구성을 검토합니다.
API 검색 결과의 다른 브랜드 상품을 자동으로 연결하지 않습니다.

- 중앙 원본: `~/dev/A-factory/affiliate-links.json`의 `sunmool-*` 키
- 전체 후보 및 조회 근거: `data/affiliate-candidates.json`
- 포스팅·카드 연결표와 보류 사유: `data/affiliate-placements.json`
- 브라우저에 제공하는 공개 데이터: `src/data/affiliate/catalog.json`

후보를 새로 수집하려면 `npm run affiliate:collect`를 실행합니다. 이 명령은
로컬 `linkmgr`를 사용하며 자동으로 연결표를 바꾸지 않습니다.

```sh
npm run affiliate:sync
npm run affiliate:verify
npm run lint
npm run build
```

`affiliate:sync`는 검토 후 활성화한 중앙 링크만 허용된 공개 필드로 내보냅니다.
API 키·시크릿은 이 파일에 포함하지 않습니다. CI는 커밋된 공개 스냅샷을 빌드하므로
브라우저나 GitHub 배포 환경에 쿠팡 키가 필요하지 않습니다.
조회 후 24시간이 지난 가격은 숫자 대신 판매처 확인 안내를 표시합니다.
리뷰·할인율·정품 보증은 API에서 확인되지 않아 표시하지 않습니다.

브랜드커넥트와 링크프라이스도 중앙 원본에 승인된 상품 링크를 추가하고 연결표에
키를 등록하면 같은 방식으로 출력됩니다. 계정 연결 후 브랜드커넥트는 풀리오 V3
링크 발급·ON 상태까지, 링크프라이스는 선물저널 전용 매체 등록까지 확인했습니다.
정확한 상품별 발급 URL을 확보하지 못해 두 제휴망은 아직 공개 카탈로그에 포함하지 않습니다.
세부 진행 상황과 제한은 `data/affiliate-report.md`에 기록합니다.

## 현재 앱 범위

기사 편집은 React 메모리 상태에만 반영되며 새로고침하면 초기화됩니다.
포스팅 제휴 링크는 Git으로 관리되는 공개 스냅샷에 저장됩니다.

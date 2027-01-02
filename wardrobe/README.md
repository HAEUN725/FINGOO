# 핀구 옷장

구독 스킨 8종과 가챠 스킨 13종을 각각 11색으로 만들었습니다. 하나의 FINGOO_Wardrobe.riv에서 231개 프리셋과 28개 동작을 사용할 수 있습니다. 가챠 탭은 스킨을 보여주는 카테고리입니다. 뽑기나 결제 기능은 포함하지 않습니다.

## 미리보기와 다운로드

1. 세트와 색상을 고릅니다. 주소에 `?skin=saver`처럼 소스 키를 붙이면 해당 스킨으로 열립니다. 구독과 가챠의 파츠를 함께 쓸 수 있습니다.
2. 상의, 하의, 신발, 모자, 안경, 등, 소품을 선택합니다. 파츠 옆의 색상 버튼을 누르면 그 부위만 변경됩니다. 색이 고정된 소품에는 색상 버튼이 없습니다. 소매는 상의를 따라갑니다.
3. 동작 목록에서 움직임을 고릅니다. 스페이스바로 멈추거나 재생할 수 있고 방향키로 동작을 전환할 수 있습니다.
4. 상단 RIV 다운로드는 현재 코디를 Current의 기본값과 첫 화면에 반영합니다. 하단 기본 RIV 받기는 우량주 수집가 핀구 남색으로 시작하는 통합 파일을 받습니다. 두 파일 모두 231개 프리셋과 28개 동작을 담고 있습니다. 다운로드한 파일은 손 흔들기로 시작합니다.

## 스킨 구성

| 구분 | 스킨 이름 | 소스 키 |
| --- | --- | --- |
| 구독 | 우량주 수집가 핀구 | bluechip |
| 구독 | 증권맨 핀구 | broker |
| 구독 | 달나라 핀구 | moon |
| 구독 | 존버 핀구 | hold |
| 구독 | 거북이 핀구 | turtle |
| 구독 | 칼손절러 핀구 | cut |
| 구독 | 개미 투자자 핀구 | ant |
| 구독 | 야수 트레이더 핀구 | beast |
| 가챠 | 금고지기 핀구 | vault |
| 가챠 | 장투 마법사 핀구 | wizard |
| 가챠 | 배당 부자 핀구 | dividend |
| 가챠 | 저축왕 핀구 | saver |
| 가챠 | 복리 농부 핀구 | compound |
| 가챠 | 상한가 레이서 핀구 | racer |
| 가챠 | 불장 구미호 핀구 | fox |
| 가챠 | 자산 탐정 핀구 | detective |
| 가챠 | 복냥이 핀구 | luckycat |
| 가챠 | 떡상 우주인 핀구 | orbit |
| 가챠 | 배당 배달부 핀구 | courier |
| 가챠 | 다이아손 핀구 | diamond |
| 가챠 | 재물룡 핀구 | dragon |

## 앱 연동

스킨 번호는 0부터 시작합니다. 기존 9번은 장투 마법사(`wizard`), 14번은 불장 구미호(`fox`)로 교체했습니다. 예전 뷰어 링크의 `market`과 `whale`은 같은 번호의 새 스킨을 엽니다. 다이아손(`diamond`, 19번)은 깃털 페도라와 가면을 쓴 디자인입니다. 화면에 보이는 순서와 무관하게 저장하려면 소스 키를 사용하세요.

아트보드는 `FINGOO`, 상태 머신은 `Motion`, View Model은 `Fingoo`입니다. 기본 인스턴스 `Current`와 이름이 `증권맨 핀구 · 검정`과 같은 프리셋 인스턴스 231개가 있습니다. 앱에는 통합 파일 한 개를 두고 프리셋을 선택하면 됩니다. 231개의 개별 파일은 초기 코디만 다르므로 앱에 모두 포함할 필요가 없습니다.

웹은 @rive-app/canvas 2.61.0으로 검증했습니다. 아래 코드는 autoBind를 켠 뒤 로딩이 완료된 시점에 실행합니다. 각 파츠는 [스킨 번호, 색상 번호]를 0부터 세며 모자, 안경, 등, 소품은 null로 해제할 수 있습니다.

~~~js
import {preset, resolve, apply} from './adapter.mjs';
const db = await (await fetch('wardrobe.json')).json();
const look = preset(db, 1, 1);
look.hat = [8, 5];
look.prop = [9, 7];
look.eyes = null;
apply(player.viewModelInstance, resolve(db, look));
player.stateMachineInputs('Motion').find(t => t.name === '만세').fire();
~~~

파츠는 숫자형 표시 값과 색상형 속성으로 제어합니다. `docs/adapter.mjs`의 resolve는 중복 착용, 양손 소품, 뿔과 모자의 겹침을 처리하기 위한 값을 함께 반환합니다. 앱에서 개별 속성을 직접 바꿀 때도 이 규칙을 적용해야 합니다. 소품을 들 수 없는 자세에서는 내려놓고 다시 듭니다. 동작 선택은 현재 버전에서 지원하는 상태 머신 트리거를 사용합니다. 향후 런타임을 올릴 때는 트리거 지원과 동작 전환을 확인하세요. 비웹 앱은 해당 런타임에서 별도 검증이 필요합니다.

## 저장소 구조와 재생성

- docs 폴더 전체가 GitHub Pages용 정적 사이트입니다. 외부 CDN 없이 실행할 수 있습니다. 로컬에서는 저장소 루트에서 python3 -m http.server 8080 -d docs 명령으로 실행합니다.
- src/rig.mjs는 공통 모션, parts.mjs, gacha.mjs, collection.mjs와 specials.mjs는 의상과 소품, catalog.mjs는 팔레트, build.mjs와 finish.mjs는 View Model과 RIV를 구성합니다.
- Node.js 20 이상에서 아래 순서로 재생성합니다. 런타임 파일은 docs/runtime에 포함되어 있습니다. 빌드 도구는 npm에서 설치합니다.

~~~sh
npm install --ignore-scripts
npm run build
node src/offline.mjs FINGOO_Wardrobe.html
node src/export.mjs export
~~~

RIV, wardrobe.json과 adapter.mjs를 같은 빌드로 배포하세요. 현재 코디 다운로드가 해당 RIV용 위치 정보를 사용합니다. 썸네일은 기본 색상 렌더링 21장을 별도로 저장한 docs/thumbs.json입니다. 스킨 디자인을 바꾸면 썸네일도 갱신해야 합니다.

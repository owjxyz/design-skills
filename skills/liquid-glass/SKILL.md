---
name: liquid-glass
description: Implement Skydive-style procedural Liquid Glass on the web with WebGL 2, including clear capsule rims, blue glass, shape morphing and elastic highlights. Use for 리퀴드 글래스, 유리 음성 바, 유리 재질 셰이더 or matching this visual effect. For native Apple components or true background refraction, distinguish those requirements before choosing this renderer.
---

# Liquid Glass

기존 웹 프로젝트에서 얇은 유리 테두리, 배경이 비치는 캡슐, 파란 유리와 탄성 변형을 재현한다. 사용자가 요청한 상태만 적용한다. 음성 바에 유리 질감만 요청받으면 꽃·커서·자동 재생을 추가할 필요가 없다.

## 작업 순서

1. 대상의 실제 크기, 배경, 콘텐츠, 포커스, 반응형 규칙과 기존 렌더링 경로를 확인한다. 배경 격자가 그대로 비쳐야 하는지, 굴절로 휘어야 하는지 구분한다. 이 스킬은 반사광·흡수·알파 합성을 사용한다. 실제 굴절이 필요하면 [구현 가이드의 굴절 경계](references/rendering.md#굴절이-필요한-경우)를 먼저 읽는다.
2. [실행 예제](assets/demo.html)를 열고 필요한 장면을 정한다. [렌더러](assets/liquid-glass.js)를 기존 자산 경로에 복사하거나 기존 WebGL 파이프라인에 필요한 수식만 이식한다. 프로젝트에서 스킬 설치 경로나 원본 사이트에 의존하지 않도록 한다. 셰이더 재작성 전 [좌표·재질·타이밍·검증 가이드](references/rendering.md)를 읽는다.
3. 실제 버튼, 텍스트, 음성 상태와 접근성 이름은 기존 HTML에 유지한다. 장식용 캔버스에는 `aria-hidden="true"`와 `pointer-events: none`을 적용한다. 초기 HTML에 기존 배경이나 SVG를 남기고 `canvas[data-ready]`가 있을 때만 대체 표면을 숨긴다. 대비가 부족하면 콘텐츠 뒤에 바탕색을 보강한다.
4. 정적 UI는 한 번 그린 뒤 리사이즈만 반영한다. 애니메이션은 호스트의 시계 하나로 구동하고 이탈·일시 정지·동작 줄이기 설정을 반영한다. 컴포넌트가 사라지면 예약한 프레임을 취소하고 `dispose()`를 호출한다.
5. `assets/demo.html?check`에서 `PASS · WebGL 2`를 확인하고 프로젝트 빌드 및 실제 화면에서도 확인한다. WebGL이 없으면 SVG 대체 화면을 확인하고 GPU 검증을 생략한 사실을 알린다. 파일을 수정한 경우 해당 복사본으로 검사한다.

## 완료 기준

- 밝고 어두운 배경에서 캡슐 중앙은 투명하고 가장자리에는 가는 밝은 선과 넓은 반사광이 함께 보인다. 격자는 캡슐 안에서 곧게 이어진다.
- 변형을 요청받았다면 꽃잎 골의 반사가 끊기지 않고 당겨지는 쪽의 빛과 외곽선이 함께 움직인다. 완전히 채색된 꽃의 내부는 불투명하다.
- 실제 사용 크기와 모바일에서 테두리, 탭 포커스, 글자 대비, 리사이즈와 WebGL 실패 시의 기본 UI를 확인한다. 다른 요소의 모서리나 테마는 유지한다.

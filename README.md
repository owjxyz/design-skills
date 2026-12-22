# Design Skills

웹 프로젝트에 부드러운 모서리와 유리 재질을 적용하는 두 가지 Codex 스킬입니다. 필요한 스킬만 설치하거나 함께 사용할 수 있습니다.

**[Liquid Glass 데모 열기 ↗](https://owjxyz.github.io/design-skills/)**

<a href="https://owjxyz.github.io/design-skills/">
  <picture>
    <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset=".github/liquid-glass-dark-still.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset=".github/liquid-glass-still.webp">
    <source media="(prefers-color-scheme: dark)" srcset=".github/liquid-glass-dark.webp">
    <img src=".github/liquid-glass.webp" alt="Send Message 버튼이 GitHub 아이콘을 담은 원형 유리 버튼으로 변하는 Liquid Glass 데모 열기" width="900">
  </picture>
</a>

## 스킬 선택

| 스킬 | 적용 대상 | 구현 |
| --- | --- | --- |
| [`$soft-corners`](skills/soft-corners/SKILL.md) | 버튼, 카드, 프레임, 이미지 래퍼, SVG 아이콘 | CSS `superellipse(1.8)`과 반경 보정, 미지원 환경의 기존 반경 유지. [SVG 아이콘 곡률과 크기 변환](skills/soft-corners/references/svg-icon-curvature.md) |
| [`$liquid-glass`](skills/liquid-glass/SKILL.md) | 투명한 음성 바, 유색 유리, 탄성 변형 | WebGL 2로 반사광과 투명도를 계산하고 SVG 또는 기존 UI로 대체 표시 |

## 설치

Codex에서 다음과 같이 요청하세요.

```text
$skill-installer owjxyz/design-skills 저장소의 skills/soft-corners와 skills/liquid-glass를 설치해줘.
```

Liquid Glass만 추가할 수도 있습니다.

```text
$skill-installer https://github.com/owjxyz/design-skills/tree/main/skills/liquid-glass 스킬을 설치해줘.
```

개별 설치 경로는 [soft-corners](skills/soft-corners)와 [liquid-glass](skills/liquid-glass)입니다. 이전 저장소 루트에서 설치한 Soft Corners에 SVG 아이콘 곡률을 추가하려면 해당 스킬을 최신 버전으로 업데이트하세요. 설치 후 Codex를 재시작하세요.

## 사용 예시

```text
$soft-corners 버튼과 헤더 이미지에 주변 디자인과 어울리는 부드러운 모서리를 적용해줘.
```

```text
$soft-corners 기존 연락처 버튼과 동일한 SVG 아이콘 곡률로 40px 버튼을 만들어줘. 내부 로고는 유지해줘.
```

```text
$liquid-glass 기존 검색 바의 크기와 키보드 동작을 유지하면서 얇은 이중 반사선이 있는 투명한 유리 표면을 적용해줘.
```

```text
$soft-corners 설정 카드의 모서리를 다듬고, $liquid-glass 음성 바가 파란 꽃으로 펼쳐졌다가 복귀하게 해줘. 동작 줄이기 설정도 반영해줘.
```

## Liquid Glass 실행과 검증

[온라인 데모](https://owjxyz.github.io/design-skills/)에서 **재생**을 누르거나 장면 버튼과 시간 슬라이더로 원하는 순간을 확인하세요. GitHub 아이콘은 라이트 모드에서 흑연색, 다크 모드에서 흰색으로 표시됩니다. 격자를 켜면 전송 버튼을 통과하는 배경이 보입니다. 이 효과는 빛과 투명도를 계산하며 배경 픽셀을 굴절시키지 않습니다.

[WebGL 픽셀 검사](https://owjxyz.github.io/design-skills/?check)를 열면 화면 아래에 결과가 표시됩니다. 로컬에서는 [demo.html](skills/liquid-glass/assets/demo.html)과 [liquid-glass.js](skills/liquid-glass/assets/liquid-glass.js)를 같은 폴더에 두고 HTML 파일을 여세요. 자세한 이식 방법과 보정값은 [구현 가이드](skills/liquid-glass/references/rendering.md)에 있습니다.

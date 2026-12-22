# Design Skills

웹 프로젝트에 부드러운 모서리와 유리 재질을 적용하는 두 가지 Codex 스킬입니다. 필요한 스킬만 설치하거나 함께 사용할 수 있습니다.

## 스킬 선택

| 스킬 | 적용 대상 | 구현 |
| --- | --- | --- |
| [`$soft-corners`](skills/soft-corners/SKILL.md) | 버튼, 카드, 프레임, 이미지 래퍼 | CSS `superellipse(1.8)`과 반경 보정. 미지원 환경에서 기존 반경 유지 |
| [`$liquid-glass`](skills/liquid-glass/SKILL.md) | 투명한 음성 바, 유색 유리, 탄성 변형 | WebGL 2로 반사광과 투명도를 계산하고 SVG 또는 기존 UI로 대체 표시 |

## 설치

Codex에서 다음과 같이 요청하세요.

```text
$skill-installer owjxyz/design-skills 저장소의 skills/soft-corners와 skills/liquid-glass를 설치해줘.
```

기존 Soft Corners 사용자는 설치된 스킬을 그대로 두고 Liquid Glass만 추가하면 됩니다.

```text
$skill-installer https://github.com/owjxyz/design-skills/tree/main/skills/liquid-glass 스킬을 설치해줘.
```

개별 설치 경로는 [soft-corners](skills/soft-corners)와 [liquid-glass](skills/liquid-glass)입니다. 이전 저장소 루트에 있던 Soft Corners는 이름과 내용을 유지한 채 하위 디렉터리로 이동했습니다. 설치 후 Codex를 재시작하세요.

## 사용 예시

```text
$soft-corners 버튼과 헤더 이미지에 주변 디자인과 어울리는 부드러운 모서리를 적용해줘.
```

```text
$liquid-glass 기존 검색 바의 크기와 키보드 동작을 유지하면서 얇은 이중 반사선이 있는 투명한 유리 표면을 적용해줘.
```

```text
$soft-corners 설정 카드의 모서리를 다듬고, $liquid-glass 음성 바가 파란 꽃으로 펼쳐졌다가 복귀하게 해줘. 동작 줄이기 설정도 반영해줘.
```

## Liquid Glass 실행과 검증

저장소를 내려받고 [demo.html](skills/liquid-glass/assets/demo.html)을 브라우저에서 여세요. 같은 폴더에 [liquid-glass.js](skills/liquid-glass/assets/liquid-glass.js)가 있어야 합니다. 빌드나 패키지 설치 없이 실행됩니다.

장면 버튼으로 유리의 변화를 비교하고 시간 슬라이더로 원하는 프레임을 확인할 수 있습니다. 격자를 켜면 음성 바를 통해 배경이 그대로 비치는 모습을 볼 수 있습니다. 이 효과는 빛과 투명도를 계산하며 배경 픽셀을 굴절시키지 않습니다.

주소 끝에 `?check`를 붙여 새로 열면 WebGL 픽셀 검사 결과가 표시됩니다. 자세한 이식 방법과 보정값은 [구현 가이드](skills/liquid-glass/references/rendering.md)에 있습니다.

<!-- @ds-generated 656ece7fb2d774cf — `pnpm ds:gen` 이 만든 파일입니다.
   ds.config.json + 실제 토큰에서 생성
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. -->
# 디자인 토큰 (MUST)

> 현재 해석: 학생 팔레트: 선언/승인 역할만 적용
>
> 이 파일은 `ds.config.json` 과 실제 토큰에서 생성됩니다. 손으로 쓴 규칙은 토큰 이름이 바뀌는 순간 거짓말이 되기 때문입니다.

## 계층

`Hexcode → Primitive → Semantic`. 컴포넌트는 **semantic 과 layout 만** 참조한다.

| 계층 | 쓰는 곳 | 예 |
|---|---|---|
| primitive | 쓰지 않는다 | `--color-blue-500: #0066FF` |
| semantic | **여기만 쓴다** | `--color-primary: var(--color-blue-500)` |
| layout | 간격·모서리·타이포·모션 | `--radius-md`, `--spacing` |

## 금지

- 색상·간격·모서리·폰트를 리터럴로 쓰지 않는다. `#fff`, `16px`, `8px` 전부 금지.
- primitive 를 컴포넌트에서 직접 참조하지 않는다 (`var(--color-blue-500)` ✗).
- 없는 토큰을 만들어 쓰지 않는다. 필요하면 Figma 에 추가하고 다시 읽는다.

## 쓸 수 있는 semantic 토큰 (이게 전부다)

```css
--color-bg   /* background-page */
--color-surface   /* shade-01 */
--color-surface-raised   /* shade-01 */
--color-border   /* border-default */
--color-border-strong   /* neutral-04 */
--color-text   /* text-primary */
--color-text-secondary   /* palette-text-secondary */
--color-text-disabled   /* shade-01 */
--color-primary   /* brand-primary */
--color-primary-hover   /* primary-01 */
--color-primary-active   /* accent-02 */
--color-on-primary   /* shade-01 */
--color-danger   /* feedback-error */
--color-success   /* feedback-success */
--color-warning   /* error-02 */
--color-info   /* link */
--color-border-subtle   /* background-muted */
--color-text-muted   /* text-tertiary */
--color-footer-surface   /* neutral-01 */
```

## layout 토큰

```css
--radius-md: 8px;
--radius-lg: 12px;
--spacing: 4px;
--border-width-thin: 1px;
--shadow-elevation-03: 0px 6px 16px 0px #0000001F;
--spacing-navigation-header-width: 1440px;
--spacing-navigation-header-height: 81px;
--spacing-navigation-header-inset: 80px;
--spacing-navigation-logo-width: 102px;
--spacing-navigation-logo-height: 32px;
--spacing-navigation-compact-width: 352px;
--spacing-navigation-compact-height: 48px;
--spacing-navigation-account-width: 249px;
--spacing-navigation-account-gap: 24px;
--spacing-navigation-search-left: 28px;
--spacing-navigation-search-right: 8px;
--spacing-navigation-label-gap: 16px;
--spacing-navigation-expanded-width: 743px;
--spacing-navigation-expanded-height: 64px;
--spacing-navigation-expanded-inset: 6px;
--spacing-navigation-field-wide: 209px;
--spacing-navigation-field-narrow: 129px;
--spacing-navigation-field-inset: 24px;
--spacing-navigation-field-gap: 4px;
--spacing-navigation-expanded-divider: 25px;
--radius-navigation-pill: 500px;
--text-hero-heading: 32px;
--leading-reserve-label: 1.1875;
--gradient-reserve-hover: radial-gradient(ellipse 103.954769% 1413.541176% at -3.9548% 100%, #D43851 0%, #DD4057 52.8348%, #E4455C 100%);
--gradient-reserve-default: radial-gradient(ellipse 103.954769% 1413.541176% at -3.9548% 100%, #D33753 0%, #D13660 52.8348%, #C72D65 100%);
--duration-reserve-hover: 300ms;
--ease-reserve-dissolve: ease-out;
--shadow-navigation-search-lift: 0 4px 2px rgba(0,0,0,0.04);
--color-overlay: rgb(0 0 0 / 45%);
--radius-sm: 4px;
--radius-full: 9999px;
--border-width-thick: 2px;
--shadow-sm: 0 1px 2px rgba(0,0,0,.06);
--shadow-md: 0 4px 12px rgba(0,0,0,.08);
--shadow-lg: 0 12px 32px rgba(0,0,0,.12);
--duration-fast: 150ms;
--duration-normal: 250ms;
--ease-standard: cubic-bezier(0.2, 0, 0, 1);
--font-sans: system-ui, -apple-system, 'Segoe UI', sans-serif;
--text-body-2: 14px;
--text-body-1: 16px;
--text-title: 20px;
--font-weight-regular: 400;
--font-weight-medium: 500;
--font-weight-bold: 700;
--leading-tight: 1.25;
--leading-normal: 1.5;
--text-type-body-copy-13pt-semibold: 13px;
--font-weight-type-body-copy-13pt-semibold: 600;
--font-type-body-copy-13pt-semibold: "Inter", var(--font-sans);
--tracking-type-body-copy-13pt-semibold: 0px;
--text-type-body-copy-13pt-regular: 13px;
--font-weight-type-body-copy-13pt-regular: 400;
--font-type-body-copy-13pt-regular: "Inter", var(--font-sans);
--tracking-type-body-copy-13pt-regular: 0px;
--text-type-body-copy-14pt-semibold: 14px;
--font-weight-type-body-copy-14pt-semibold: 600;
--font-type-body-copy-14pt-semibold: "Inter", var(--font-sans);
--tracking-type-body-copy-14pt-semibold: 0px;
--text-type-body-copy-12pt-regular: 12px;
--font-weight-type-body-copy-12pt-regular: 400;
--font-type-body-copy-12pt-regular: "Inter", var(--font-sans);
--tracking-type-body-copy-12pt-regular: 0px;
--text-type-body-copy-18pt-semibold: 18px;
--font-weight-type-body-copy-18pt-semibold: 600;
--font-type-body-copy-18pt-semibold: "Inter", var(--font-sans);
--tracking-type-body-copy-18pt-semibold: 0px;
--text-type-mirco-text-10pt-semibold: 10px;
--font-weight-type-mirco-text-10pt-semibold: 600;
--font-type-mirco-text-10pt-semibold: "Inter", var(--font-sans);
--tracking-type-mirco-text-10pt-semibold: 0px;
--text-type-body-copy-12pt-semibold-underlined: 12px;
--font-weight-type-body-copy-12pt-semibold-underlined: 600;
--font-type-body-copy-12pt-semibold-underlined: "Inter", var(--font-sans);
--tracking-type-body-copy-12pt-semibold-underlined: 0px;
--text-type-body-copy-12pt-semibold: 12px;
--font-weight-type-body-copy-12pt-semibold: 600;
--font-type-body-copy-12pt-semibold: "Inter", var(--font-sans);
--tracking-type-body-copy-12pt-semibold: 0px;
--text-type-body-copy-14pt-regular: 14px;
--font-weight-type-body-copy-14pt-regular: 400;
--font-type-body-copy-14pt-regular: "Inter", var(--font-sans);
--tracking-type-body-copy-14pt-regular: 0px;
--text-type-body-copy-16pt-regular: 16px;
--font-weight-type-body-copy-16pt-regular: 400;
--font-type-body-copy-16pt-regular: "Inter", var(--font-sans);
--tracking-type-body-copy-16pt-regular: 0px;
--text-type-body-copy-16pt-semibold: 16px;
--font-weight-type-body-copy-16pt-semibold: 600;
--font-type-body-copy-16pt-semibold: "Inter", var(--font-sans);
--tracking-type-body-copy-16pt-semibold: 0px;
--text-type-body-copy-16pt-regular-underlined: 16px;
--font-weight-type-body-copy-16pt-regular-underlined: 400;
--font-type-body-copy-16pt-regular-underlined: "Inter", var(--font-sans);
--tracking-type-body-copy-16pt-regular-underlined: 0px;
--text-type-body-copy-18pt-regular: 18px;
--font-weight-type-body-copy-18pt-regular: 400;
--font-type-body-copy-18pt-regular: "Inter", var(--font-sans);
--tracking-type-body-copy-18pt-regular: 0px;
--text-type-body-copy-18pt-medium: 18px;
--font-weight-type-body-copy-18pt-medium: 510;
--font-type-body-copy-18pt-medium: "SF Pro", var(--font-sans);
--tracking-type-body-copy-18pt-medium: 0px;
--text-type-header-22pt-regular: 22px;
--font-weight-type-header-22pt-regular: 400;
--font-type-header-22pt-regular: "Inter", var(--font-sans);
--tracking-type-header-22pt-regular: 0px;
--text-type-header-22pt-semibold: 22px;
--font-weight-type-header-22pt-semibold: 600;
--font-type-header-22pt-semibold: "Inter", var(--font-sans);
--tracking-type-header-22pt-semibold: 0px;
```

## 주의 — 추론된 토큰

아래 19개는 사람이 선언한 값이 아니라 추론·합성된 것이다. 쓰기 전에 사용자에게 확인할 것.

- `--color-overlay` — synthesized / 기본 layout 보충
- `--radius-sm` — synthesized / 기본 layout 보충
- `--radius-full` — synthesized / 기본 layout 보충
- `--border-width-thick` — synthesized / 기본 layout 보충
- `--shadow-sm` — synthesized / 기본 layout 보충
- `--shadow-md` — synthesized / 기본 layout 보충
- `--shadow-lg` — synthesized / 기본 layout 보충
- `--duration-fast` — synthesized / 기본 layout 보충
- `--duration-normal` — synthesized / 기본 layout 보충
- `--ease-standard` — synthesized / 기본 layout 보충
- `--font-sans` — synthesized / 기본 layout 보충
- `--text-body-2` — synthesized / 기본 layout 보충
- `--text-body-1` — synthesized / 기본 layout 보충
- `--text-title` — synthesized / 기본 layout 보충
- `--font-weight-regular` — synthesized / 기본 layout 보충
- `--font-weight-medium` — synthesized / 기본 layout 보충
- `--font-weight-bold` — synthesized / 기본 layout 보충
- `--leading-tight` — synthesized / 기본 layout 보충
- `--leading-normal` — synthesized / 기본 layout 보충

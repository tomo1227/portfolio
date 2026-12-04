# APMで導入しているスキル一覧

このリポジトリでは、[apm.yml](./apm.yml) に登録したスキルを Copilot から利用できます。

VS Code のチャットで `/` を入力すると、利用可能なスキルやコマンド候補を確認できます。

## 呼び出し方

- **自動適用**: プロンプトの目的に合うスキルを Copilot が選びます。明示する必要はありません。
- **スラッシュコマンド**: `/commit` や `/impeccable ...` のように明示的に呼び出します。
- **複数指定**: 複数のスキルを同時に指定することもできますが、基本は目的を具体的に伝えるだけで十分です。

## スキル一覧

| スキル | 主な用途 | 呼び出し方 |
| --- | --- | --- |
| `apm-usage` | APMの導入、更新、設定、依存関係、MCP、パッケージ作成、トラブルシューティング | 「APMで依存関係を追加して」のように目的を依頼 |
| `git-commit` | 変更の確認、ステージング、Conventional Commits形式のコミット作成 | `/commit` |
| `react-best-practices` | React/Next.jsの設計、バンドル、データ取得、再レンダー、レンダリング性能の改善 | 「React/Next.jsのパフォーマンスを改善して」のように依頼 |
| `frontend-design` | 独自性のあるフロントエンドデザイン、タイポグラフィ、配色、レイアウトの設計 | 「フロントエンドデザインの観点で〜」と依頼 |
| `ui-ux-pro-max` | UI構造、アクセシビリティ、レスポンシブ、UX、カラーパレット、スタック別実装ガイド | 自動適用。新規ページではデザインシステムを生成 |
| `impeccable` | デザインの構築、批評、監査、磨き込み、レイアウト、タイポグラフィ、動き、アクセシビリティ | `/impeccable <コマンド> [対象]` |
| `taste-skill` | 一般的なテンプレート感を避けた、実写・独自性・レイアウト重視のフロントエンドデザイン | 「テンプレート感をなくして磨いて」のように依頼 |
| `gsap-core` | `gsap.to/from/fromTo`、イージング、duration、stagger、レスポンシブ、reduced-motion | 自動適用、または目的を具体的に依頼 |
| `gsap-timeline` | 複数アニメーションの順序、並行、ネスト、再生制御、keyframe的な演出 | 「タイムラインで順番に動かして」と依頼 |
| `gsap-scrolltrigger` | スクロール連動、スクラブ、ピン留め、parallax、スクロール時トリガー | 「スクロール連動アニメーションで」と依頼 |
| `gsap-plugins` | ScrollTo、Flip、Draggable、SplitText、MorphSVGなどのプラグイン利用 | プラグイン名または目的を指定して依頼 |
| `gsap-utils` | clamp、mapRange、normalize、random、snap、配列ヘルパーなど | 必要なユーティリティを指定して依頼 |
| `gsap-react` | Reactでの`useGSAP`、refs、`gsap.context()`、アンマウント時のクリーンアップ | React/Next.jsでGSAPを使う場合に依頼 |
| `gsap-performance` | レイアウトスラッシング回避、transform優先、バッチ処理、60fpsの実現 | 「GSAPのパフォーマンスを改善して」と依頼 |
| `3d-web-experience` | Three.js、React Three Fiber、Spline、WebGL、3Dポートフォリオ、製品コンフィギュレーター | 「Three.jsで〜」と依頼 |

## 代表的な `/` コマンド

### Gitコミット

```text
/commit
```

変更内容を確認し、論理的な単位ごとにConventional Commits形式でコミットします。
ユーザーが明示しない限り、pushや履歴変更は行いません。

### デザインの構築・改善

```text
/impeccable shape トップページ
/impeccable polish project/src/app/page.tsx
/impeccable critique project/src/app/page.tsx
/impeccable audit
/impeccable layout
/impeccable adapt
/impeccable animate
/impeccable clarify
/impeccable typeset
/impeccable live
```

主なコマンド:

- `shape`: 実装前のUX/UI計画
- `init`: プロダクト情報を`PRODUCT.md`へ保存
- `document`: 現在のデザインから`DESIGN.md`を生成
- `critique`: ヒューリスティックレビュー
- `audit`: アクセシビリティ、レスポンシブ、性能などの技術評価
- `polish`: 最終仕上げ
- `bolder`: 控えめすぎるデザインを強くする
- `quieter`: 見た目や動きを落ち着かせる
- `layout`: レイアウト、余白、視線誘導を改善
- `typeset`: タイポグラフィを改善
- `animate`: 意味のあるアニメーションを追加
- `clarify`: UI文言やエラー表現を改善
- `adapt`: モバイルや画面サイズへ適応
- `live`: ブラウザ上で複数案を比較・反復

すべてのサブコマンドは [impeccable/SKILL.md](./apm_modules/pbakaus/impeccable/plugin/skills/impeccable/SKILL.md) にあります。

## `/`なしで依頼する例

```text
トップページを独自性のあるポートフォリオデザインに再設計して。
モバイルとアクセシビリティも確認して。
```

```text
Next.jsのこのページをReactとNext.jsのパフォーマンス規約に従って改善して。
不要な再レンダー、バンドル、データ取得を確認して。
```

```text
ヒーローセクションにスクロール連動アニメーションを追加して。
transformとopacity中心で、reduced-motionにも対応して。
```

```text
このセクションをReact Three Fiberの3Dシーンにして。
読み込み状態とモバイル端末のフォールバックも実装して。
```

```text
3Dポートフォリオページ全体を、ui-ux-pro-maxとfrontend-designで設計して。
その後、3d-web-experienceとgsap-performanceで実装を確認して。
```

## スキルの組み合わせ例

| 作業 | 推奨スキル |
| --- | --- |
| 新しいランディングページ | `frontend-design` + `ui-ux-pro-max` + `taste-skill` |
| デザインを徹底的に仕上げる | `impeccable` |
| Next.jsの実装最適化 | `react-best-practices` |
| 複雑なGSAP演出 | `gsap-core` + `gsap-timeline` + `gsap-react` |
| スクロール演出 | `gsap-core` + `gsap-scrolltrigger` + `gsap-performance` |
| GSAPプラグイン利用 | `gsap-plugins` と用途別のGSAPスキル |
| 3Dポートフォリオ | `3d-web-experience` + `ui-ux-pro-max` + `gsap-performance` |
| Gitコミット | `git-commit` |
| APM管理 | `apm-usage` |

## ポートフォリオでの推奨フロー

1. 新規デザインやリデザインを依頼する。
2. 必要に応じて `/impeccable shape` または `/impeccable critique` で方向性を確認する。
3. 実装する。
4. `/impeccable audit` と `/impeccable polish` で仕上げる。
5. GSAPを使う場合は `gsap-performance` の観点で確認する。
6. 確認できた変更だけを `/commit` でコミットする。

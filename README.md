# b13o ワークショップ学習 - イベント掲載アプリ -

connpass のようなイベントの掲載・申し込みができるアプリ<br />
React Router によるクライアントサイドルーティングを実践し、SPA の実装を学ぶ。<br />

React の学習コミュニティ [Blueberry Mojito (b13o)](https://b13o.com/) のハンズオン勉強会で学習した課題 [イベント掲載アプリ](https://react-road.b13o.com/challenges/event-listing-app)です。<br />
<br />
課題の実装に加え、学習の一環として一部独自の変更も加えています。<br />

> [!NOTE]
> このリポジトリは、個人的な学習およびデモンストレーションの目的のみに使用されます。<br />
> This repository is for personal learning and demonstration purposes only.

<br />

## Demo

- アプリのデプロイ版はこちらから確認できます：  
👉 [https://b13o-event-listing-app.vercel.app](https://b13o-event-listing-app.vercel.app)

<br />

## 技術スタック
- React 19
- React Router v7
- Vite
- TypeScript
- Tailwind CSS

<br />

## 実装機能 / Features

- イベント一覧ページ
  - イベントのタイトル・日付・場所を表示
  - 一覧からイベント詳細ページへのリンク

- イベント詳細ページ
  - タイトル・日付・説明文を表示
  - 「参加する」ボタン

- イベント申し込みページ
  - イベント申し込みのメールフォームを表示（ダミー簡易実装）

- 申し込み完了ページ
  - 申し込み完了メッセージを表示

- ルーティング
  - React Router v7 によるクライアントサイドルーティング
  - SPA の構成を実践

- スタイル
  - レスポンシブ対応（※ 独自に追加）

<br />

## 学習ポイント / Learning Focus

- React Router v7 を用いたルーティング設計
- コンポーネント分割と UI の構築
- SPA 開発の基本的な流れ
- Vercel へのデプロイ

<br />

## 今後の展望 / Future Work

- **ルーティング**
  - React Router v7 から TanStack Router への移行を検討

- **データ保存**
  - 現状は JSON データを利用
  - 将来的に Neon や MongoDB Atlas などのデータベースに移行

- **バックエンド**
  - Vercel Functions による API 実装を予定
  - まずは REST API、その後 GraphQL も検討

<br />

## 関連プロジェクト / Related Project

このアプリをきっかけに、学習の一環としてフルスタック機能を取り入れた拡張版を個人で実装しました。  
👉 [demo-react-event-calendar](https://github.com/oumelab/demo-react-event-calendar)


## Related Project (English)

Inspired by this assignment, I also created a **full-stack extended version** for further learning:  
👉 [demo-react-event-calendar](https://github.com/oumelab/demo-react-event-calendar)


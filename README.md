# Pokedex 🎮

ポケモン図鑑アプリ - モダンなReact技術スタックの学習プロジェクト

## 🌐 Demo

**https://basio-ysinc.github.io/pokedex/**

## 📸 Screenshots

![Pokedex Screenshot](./docs/screenshot.png)

## ✨ Features

- 🔍 ポケモン一覧表示（ページネーション付き）
- 📖 ポケモン詳細ページ（ステータス、タイプ、特性など）
- ❤️ お気に入り機能（ローカルストレージに永続化）
- 📱 レスポンシブデザイン

## 🛠️ Tech Stack

| カテゴリ | 技術 |
|---------|------|
| フレームワーク | React 19 + TypeScript |
| ビルドツール | Vite |
| サーバー状態管理 | TanStack Query v5 |
| クライアント状態管理 | Zustand |
| ルーティング | React Router v7 |
| スタイリング | Tailwind CSS v4 + shadcn/ui |
| API | [PokéAPI](https://pokeapi.co/) |

## 🏗️ Architecture

Feature-based アーキテクチャを採用：

```
src/
├── app/              # アプリケーション層（ルート、プロバイダー）
│   └── pages/        # ページコンポーネント
├── features/         # 機能モジュール
│   ├── pokemon/      # ポケモン関連
│   │   ├── api/      # API呼び出し
│   │   ├── components/
│   │   ├── hooks/    # カスタムフック
│   │   └── types/
│   └── favorites/    # お気に入り関連
│       ├── components/
│       ├── hooks/
│       ├── store/    # Zustand store
│       └── types/
├── shared/           # 共通コンポーネント・ユーティリティ
└── components/       # shadcn/ui コンポーネント
```

## 🎯 Learning Goals

このプロジェクトで習得した技術：

- **TanStack Query**: サーバー状態管理、キャッシュ戦略、楽観的更新
- **Zustand**: シンプルで軽量なクライアント状態管理
- **React Router v7**: 最新のルーティングパターン
- **TypeScript**: 厳格な型付けによる開発体験向上
- **Tailwind CSS + shadcn/ui**: 効率的なUIコンポーネント開発

## 🚀 Getting Started

```bash
# インストール
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview
```

## 📝 License

MIT

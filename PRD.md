# CLAUDE.md - ポケモン図鑑アプリ プロジェクト指示書

## プロジェクト概要

React学習用のポケモン図鑑アプリを作成する。
バックエンドエンジニアがReactのモダンなパターンを学ぶことが目的。

## 技術スタック

- **ビルドツール**: Vite
- **フレームワーク**: React 18+
- **言語**: TypeScript（strict mode）
- **状態管理**:
  - サーバー状態: TanStack Query v5
  - クライアント状態: Zustand
- **スタイリング**:
  - Tailwind CSS v3
  - shadcn/ui（UIコンポーネント）
  - Radix UI（アクセシビリティ基盤）
- **API**: PokeAPI (https://pokeapi.co/api/v2/)

## shadcn/ui について

shadcn/uiは従来のUIライブラリとは異なるアプローチを取る：

- **npmパッケージではない**: コンポーネントをコピーして自分のプロジェクトに所有
- **Tailwind + Radix UI**: スタイリングとアクセシビリティの組み合わせ
- **カスタマイズ自由**: コードを直接編集できる

### 使用するコンポーネント（MVP）

- Button - 各種ボタン
- Card - ポケモンカード表示
- Badge - タイプ表示タグ
- Skeleton - ローディング表示
- Pagination - ページネーション

## アーキテクチャ方針

### 設計思想

- **Feature-based構造**: 機能ごとにディレクトリを分割
- **カスタムフックによるロジック凝集**: データ取得・状態操作はhooksに集約
- **コンポーネントはUIに専念**: ロジックを持たない純粋なUIコンポーネント
- **型安全**: Zodによるランタイムバリデーション + TypeScript型生成

### レイヤー構成（バックエンド対応表）

```
API層 (api/)        → Repository相当
Hooks層 (hooks/)    → Service/UseCase相当
Components層        → View/Controller相当
Types層 (types/)    → Entity/DTO相当
```

## ディレクトリ構造

```
src/
├── app/
│   ├── App.tsx
│   ├── routes.tsx
│   └── providers.tsx        # QueryClient, Store providers
│
├── components/
│   └── ui/                  # shadcn/ui コンポーネント（自動生成）
│       ├── button.tsx
│       ├── card.tsx
│       ├── badge.tsx
│       ├── skeleton.tsx
│       └── pagination.tsx
│
├── features/
│   ├── pokemon/
│   │   ├── api/
│   │   │   └── pokemon.api.ts       # PokeAPI呼び出し
│   │   ├── hooks/
│   │   │   ├── usePokemonList.ts    # 一覧取得
│   │   │   ├── usePokemonDetail.ts  # 詳細取得
│   │   │   └── useSearchPokemon.ts  # 検索
│   │   ├── components/
│   │   │   ├── PokemonCard.tsx
│   │   │   ├── PokemonList.tsx
│   │   │   ├── PokemonDetail.tsx
│   │   │   └── PokemonTypeTag.tsx
│   │   ├── types/
│   │   │   └── pokemon.types.ts
│   │   └── index.ts                 # 公開API
│   │
│   └── favorites/
│       ├── hooks/
│       │   └── useFavorites.ts
│       ├── store/
│       │   └── favorites.store.ts   # Zustand store
│       ├── components/
│       │   ├── FavoriteButton.tsx
│       │   └── FavoritesList.tsx
│       ├── types/
│       │   └── favorites.types.ts
│       └── index.ts
│
├── shared/
│   ├── components/
│   │   ├── Layout.tsx
│   │   └── ErrorMessage.tsx
│   ├── hooks/
│   │   └── useDebounce.ts
│   └── lib/
│       └── utils.ts                 # cn() ヘルパー（shadcn/ui用）
│
└── main.tsx
```

## 機能要件

### MVP（最小機能）

1. **ポケモン一覧表示**
   - ページネーション（20件ずつ）
   - カード形式で画像・名前・タイプ表示
2. **ポケモン詳細表示**
   - 基本情報（名前、タイプ、高さ、重さ）
   - ステータス（HP, Attack, Defense, etc.）
   - 画像表示

3. **お気に入り機能**
   - お気に入り追加/削除
   - お気に入り一覧表示
   - LocalStorageに永続化

### 追加機能（時間があれば）

- 名前検索
- タイプフィルター
- 日本語名対応

## コーディング規約

### TypeScript

```typescript
// 型定義は明示的に（anyは禁止）
type Pokemon = {
  id: number;
  name: string;
  types: PokemonType[];
  sprites: PokemonSprites;
};

// 関数の戻り値型は明示
function usePokemonList(): UsePokemonListReturn {
  // ...
}
```

### React

```typescript
// コンポーネントはFC型を使用
type Props = {
  pokemon: Pokemon;
  onFavorite?: (id: number) => void;
};

export const PokemonCard: FC<Props> = ({ pokemon, onFavorite }) => {
  // JSXのみ、ロジックはhooksに委譲
};
```

### Hooks

```typescript
// カスタムフックは use~ で始める
// 1つのhookは1つの責務
export function usePokemonDetail(id: number) {
  return useQuery({
    queryKey: ["pokemon", id],
    queryFn: () => fetchPokemonDetail(id),
  });
}
```

### Zustand Store

```typescript
// 型定義を先に
type FavoritesState = {
  favorites: number[];
  addFavorite: (id: number) => void;
  removeFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
};

// persist middlewareでLocalStorage永続化
export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      // implementation
    }),
    { name: "pokemon-favorites" }
  )
);
```

## PokeAPI 使用エンドポイント

```
# ポケモン一覧（ページネーション）
GET https://pokeapi.co/api/v2/pokemon?limit=20&offset=0

# ポケモン詳細
GET https://pokeapi.co/api/v2/pokemon/{id or name}

# タイプ情報
GET https://pokeapi.co/api/v2/type/{id or name}
```

## 実装順序

1. プロジェクトセットアップ（Vite, TypeScript, Tailwind）
2. 基本構造作成（ディレクトリ、providers）
3. API層実装（pokemon.api.ts, 型定義）
4. ポケモン一覧機能（hooks → components）
5. ポケモン詳細機能
6. お気に入り機能（Zustand store → hooks → components）
7. ルーティング統合
8. スタイリング調整

## 注意事項

- PokeAPIはレートリミットがあるため、TanStack Queryのキャッシュを活用
- 画像は sprites.front_default を使用
- エラーハンドリングは各hooks層で実装
- ローディング状態のUI表示を忘れずに

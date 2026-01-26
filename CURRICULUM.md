# Pokedex アプリ開発カリキュラム

このカリキュラムでは、React + TypeScript を使用したポケモン図鑑アプリの開発を通じて、モダンなフロントエンド開発を学びます。

## 技術スタック

- **Vite + React 18 + TypeScript** (strict mode)
- **TanStack Query v5** - サーバー状態管理
- **Zustand** - クライアント状態管理
- **React Router v6** - ルーティング
- **Tailwind CSS + shadcn/ui** - スタイリング

## 前提条件

以下はセットアップ済みです：

- Viteプロジェクト（react-ts テンプレート）
- 必要なパッケージ（@tanstack/react-query, zustand, react-router-dom, lucide-react）
- Tailwind CSS v4（@tailwindcss/vite）
- ディレクトリ構造
- パスエイリアス（@/_ → ./src/_）

---

## Step 0: shadcn/ui のセットアップ

### 学習目標

- shadcn/uiの仕組みを理解する
- CLIでコンポーネントを追加する方法
- cn()ヘルパー関数の役割

### shadcn/uiとは

shadcn/uiは、コピー＆ペーストで使えるUIコンポーネント集です。npmパッケージではなく、ソースコードを直接プロジェクトに追加します。これにより、自由にカスタマイズできます。

### 0-1. shadcn/uiの初期化

```bash
npx shadcn@latest init
```

質問に以下のように回答（またはデフォルトを使用）：

- Style: Default または New York
- Base color: Slate（お好みで）
- CSS variables: Yes

これにより以下が生成されます：

- `components.json` - shadcn/uiの設定ファイル
- `src/lib/utils.ts` - cn()ヘルパー関数
- `src/index.css` にCSS変数が追加される

### 0-2. cn()ヘルパー関数について

`src/lib/utils.ts` に生成される `cn()` は、条件付きクラス名を安全に結合する関数です：

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

使用例：

```tsx
<div className={cn(
  "base-class",
  isActive && "active-class",
  variant === "primary" && "bg-blue-500"
)}>
```

**注意**: shadcn/uiが生成する `src/lib/utils.ts` を `src/shared/lib/utils.ts` に移動し、`components.json` のaliasを更新してください：

```json
{
  "aliases": {
    "utils": "@/shared/lib/utils",
    "lib": "@/shared/lib"
  }
}
```

### 0-3. 必要なコンポーネントを追加

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add badge
npx shadcn@latest add skeleton
npx shadcn@latest add pagination
npx shadcn@latest add progress
```

または一括で：

```bash
npx shadcn@latest add button card badge skeleton pagination progress
```

これで `src/components/ui/` に各コンポーネントが追加されます。

### 0-4. コンポーネントの使い方

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Button
<Button variant="outline" size="sm">Click me</Button>

// Card
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>

// Badge
<Badge variant="secondary">Label</Badge>
```

### 確認ポイント

- [ ] `components.json` が作成された
- [ ] `src/shared/lib/utils.ts` に cn() がある
- [ ] `src/components/ui/` に各コンポーネントがある
- [ ] `npm run build` が成功する

---

## Step 1: 型定義とAPI層の実装

### 学習目標

- TypeScriptの型定義
- fetch APIの使用
- エラーハンドリング

### 作成ファイル

#### `src/features/pokemon/types/pokemon.types.ts`

PokeAPIのレスポンスに合わせた型定義を作成します。

```typescript
// PokeAPI List Response
export type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
};

export type PokemonListItem = {
  name: string;
  url: string;
};

// Pokemon Detail Response
export type PokemonDetail = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: PokemonSprites;
  types: PokemonTypeSlot[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
};

// 以下、必要な型を追加...
// - PokemonSprites（front_default, other.official-artwork等）
// - PokemonTypeSlot
// - PokemonType
// - PokemonStat
// - PokemonAbility
```

#### `src/features/pokemon/api/pokemon.api.ts`

```typescript
const BASE_URL = "https://pokeapi.co/api/v2";

// カスタムエラークラス
export class PokemonApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "PokemonApiError";
    this.status = status;
  }
}

// 汎用fetch関数
async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new PokemonApiError(
      `Failed to fetch: ${response.statusText}`,
      response.status
    );
  }
  return response.json() as Promise<T>;
}

// 一覧取得
export async function fetchPokemonList(
  limit: number = 20,
  offset: number = 0
): Promise<PokemonListResponse> {
  // 実装
}

// 詳細取得
export async function fetchPokemonDetail(
  idOrName: number | string
): Promise<PokemonDetail> {
  // 実装
}

// URLからID抽出ヘルパー
export function extractPokemonIdFromUrl(url: string): number {
  // 実装
}
```

### PokeAPI エンドポイント

- 一覧: `GET https://pokeapi.co/api/v2/pokemon?limit=20&offset=0`
- 詳細: `GET https://pokeapi.co/api/v2/pokemon/{id}`

---

## Step 2: TanStack Query フックの実装

### 学習目標

- useQueryの基本的な使い方
- queryKeyの設計
- staleTime, enabledオプション
- useQueriesで並列フェッチ

### 作成ファイル

#### `src/features/pokemon/hooks/usePokemonList.ts`

```typescript
import { useQuery } from "@tanstack/react-query";

const ITEMS_PER_PAGE = 20;

export function usePokemonList(page: number = 1) {
  const offset = (page - 1) * ITEMS_PER_PAGE;

  return useQuery({
    queryKey: ["pokemon", "list", page],
    queryFn: () => fetchPokemonList(ITEMS_PER_PAGE, offset),
    staleTime: 1000 * 60 * 5, // 5分キャッシュ
  });
}
```

#### `src/features/pokemon/hooks/usePokemonDetail.ts`

```typescript
export function usePokemonDetail(id: PokemonId | undefined) {
  return useQuery({
    queryKey: ["pokemon", "detail", id],
    queryFn: () => fetchPokemonDetail(id!),
    enabled: id !== undefined, // idがないときはfetchしない
    staleTime: 1000 * 60 * 5,
  });
}
```

#### `src/features/pokemon/hooks/usePokemonListWithDetails.ts`

```typescript
import { useQueries } from '@tanstack/react-query'

// useQueriesを使って一覧の各ポケモンの詳細を並列取得
export function usePokemonListWithDetails(page: number = 1) {
  const listQuery = usePokemonList(page)

  // listQueryの結果からIDを抽出し、useQueriesで詳細を取得
  const detailQueries = useQueries({
    queries: /* 実装 */
  })

  // isLoading, isError, pokemon配列, totalPages等を返す
}
```

---

## Step 3: Zustand ストアの実装

### 学習目標

- Zustandの基本的な使い方
- persist middlewareでLocalStorage永続化
- セレクターによる再レンダリング最適化

### 作成ファイル

#### `src/features/favorites/types/favorites.types.ts`

```typescript
export type FavoritePokemon = {
  id: number;
  name: string;
  imageUrl: string | null;
};

export type FavoritesState = {
  favorites: FavoritePokemon[];
  addFavorite: (pokemon: FavoritePokemon) => void;
  removeFavorite: (id: number) => void;
  toggleFavorite: (pokemon: FavoritePokemon) => void;
  isFavorite: (id: number) => boolean;
};
```

#### `src/features/favorites/store/favorites.store.ts`

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (pokemon) =>
        set((state) => {
          // 重複チェック
          if (state.favorites.some((p) => p.id === pokemon.id)) {
            return state;
          }
          return { favorites: [...state.favorites, pokemon] };
        }),

      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((p) => p.id !== id),
        })),

      toggleFavorite: (pokemon) => {
        const { isFavorite, addFavorite, removeFavorite } = get();
        if (isFavorite(pokemon.id)) {
          removeFavorite(pokemon.id);
        } else {
          addFavorite(pokemon);
        }
      },

      isFavorite: (id) => get().favorites.some((p) => p.id === id),
    }),
    { name: "pokemon-favorites" } // LocalStorageのキー
  )
);
```

#### `src/features/favorites/hooks/useFavorites.ts`

```typescript
// storeをラップした使いやすいhook

export function useFavorites() {
  // favoritesCount含めて返す
}

// 特定ポケモンの状態（再レンダリング最適化）
export function useFavoriteStatus(pokemonId: number) {
  const isFavorite = useFavoritesStore((state) =>
    state.favorites.some((p) => p.id === pokemonId)
  );
  // ...
}
```

---

## Step 4: UIコンポーネントの実装

### 学習目標

- shadcn/uiコンポーネントの活用
- Tailwind CSSでのスタイリング
- cn()ヘルパーで条件付きクラス
- レスポンシブデザイン

### 作成ファイル

#### `src/features/pokemon/components/PokemonTypeTag.tsx`

タイプ別に色分けされたバッジ

```typescript
import { Badge } from "@/components/ui/badge";
import { cn } from "@/shared/lib/utils";

const typeColors: Record<string, string> = {
  fire: "bg-orange-500 hover:bg-orange-600",
  water: "bg-blue-500 hover:bg-blue-600",
  grass: "bg-green-500 hover:bg-green-600",
  electric: "bg-yellow-400 hover:bg-yellow-500",
  // 全18タイプ分定義
};

export function PokemonTypeTag({ type }: { type: string }) {
  // 実装
}
```

#### `src/features/pokemon/components/PokemonCard.tsx`

- Cardコンポーネントベース
- 画像、ID、名前、タイプ表示
- お気に入りボタン
- hover時の浮き上がりエフェクト
- PokemonCardSkeleton（ローディング用）

#### `src/features/pokemon/components/PokemonList.tsx`

```tsx
// レスポンシブグリッド
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {/* カード */}
</div>
```

- ローディング時はSkeleton表示
- エラー表示
- ページネーション（Pagination コンポーネント使用）

#### `src/features/favorites/components/FavoriteButton.tsx`

```typescript
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/shared/lib/utils'

// ハートアイコンのトグルボタン
<Button variant="ghost" size="icon">
  <Heart className={cn(
    "h-5 w-5",
    isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground"
  )} />
</Button>
```

---

## Step 5: 詳細ページの実装

### 学習目標

- React Routerのパラメータ取得（useParams）
- 複数カードのレイアウト
- Progressコンポーネントの活用

### 作成ファイル

#### `src/features/pokemon/components/PokemonDetail.tsx`

- 大きな画像表示（official-artwork）
- 基本情報（名前、タイプ、高さ、重さ、特性）
- ステータスバー（色分けProgress）
  - HP: 赤, Attack: オレンジ, Defense: 黄色 など
- お気に入りボタン（FavoriteButton使用）
- Backボタン（ArrowLeftアイコン + navigate(-1)）
- ローディングSkeleton

ステータス表示のヒント：

```tsx
// Progressコンポーネントにカスタムクラスを追加するには
// progress.tsxを編集してindicatorClassNameをサポートさせる
<Progress
  value={(stat.base_stat / 255) * 100}
  indicatorClassName="bg-red-500"
/>
```

---

## Step 6: ルーティングとレイアウト

### 学習目標

- React Router v6のセットアップ
- 共通レイアウト（Outlet）
- ナビゲーション

### 作成ファイル

#### `src/shared/components/Layout.tsx`

```tsx
import { Link, Outlet, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        {/* ロゴ + ナビリンク */}
      </header>
      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
```

#### `src/app/routes.tsx`

```typescript
import { createBrowserRouter } from 'react-router-dom'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'pokemon/:id', element: <DetailPage /> },
      { path: 'favorites', element: <FavoritesPage /> },
    ],
  },
])
```

#### ページコンポーネント

- `src/app/pages/HomePage.tsx` - PokemonList使用、URLクエリでページ管理
- `src/app/pages/DetailPage.tsx` - PokemonDetail使用
- `src/app/pages/FavoritesPage.tsx` - FavoritesList使用

---

## Step 7: お気に入り一覧の実装

### 作成ファイル

#### `src/features/favorites/components/FavoritesList.tsx`

- お気に入りポケモンのグリッド表示
- 空状態のUI
  - Heartアイコン
  - "No favorites yet" メッセージ
  - "Browse Pokemon" ボタン

---

## 完成チェックリスト

- [ ] shadcn/uiが正しくセットアップされている
- [ ] ポケモン一覧が表示される
- [ ] ページネーションが動作する
- [ ] ポケモンをクリックで詳細ページへ遷移
- [ ] 詳細ページでステータスが表示される
- [ ] お気に入りの追加/削除ができる
- [ ] お気に入りがLocalStorageに保存される
- [ ] お気に入り一覧ページが動作する
- [ ] レスポンシブ対応している

---

## 開発の進め方

```bash
# 開発サーバー起動
npm run dev

# ビルド確認（型エラーチェック）
npm run build
```

各Stepごとにビルドが通ることを確認しながら進めてください。

---

## 参考リンク

- [PokeAPI Documentation](https://pokeapi.co/docs/v2)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [React Router Documentation](https://reactrouter.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

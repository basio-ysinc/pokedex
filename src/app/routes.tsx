import { createBrowserRouter } from "react-router-dom";

// TODO: Step 6 でルーティングを実装
// - Layout コンポーネントを作成
// - HomePage, DetailPage, FavoritesPage を作成

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-4">Pokedex</h1>
          <p className="text-muted-foreground">
            CURRICULUM.md を参照して実装を進めてください
          </p>
        </div>
      </div>
    ),
  },
]);

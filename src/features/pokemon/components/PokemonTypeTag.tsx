import { Badge } from "@/components/ui/badge";
import { cn } from "@/shared/lib/utils";

const typeColors: Record<string, string> = {
  normal: "bg-gray-400 hover:bg-gray-500",
  fire: "bg-red-500 hover:bg-red-600",
  water: "bg-blue-500 hover:bg-blue-600",
  electric: "bg-yellow-400 hover:bg-yellow-500",
  grass: "bg-green-500 hover:bg-green-600",
  ice: "bg-cyan-400 hover:bg-cyan-500",
  fighting: "bg-red-700 hover:bg-red-800",
  poison: "bg-purple-500 hover:bg-purple-600",
  ground: "bg-yellow-600 hover:bg-yellow-700",
  flying: "bg-indigo-400 hover:bg-indigo-500",
  psychic: "bg-pink-500 hover:bg-pink-600",
  bug: "bg-lime-500 hover:bg-lime-600",
  rock: "bg-stone-500 hover:bg-stone-600",
  ghost: "bg-violet-500 hover:bg-violet-600",
  dragon: "bg-indigo-700 hover:bg-indigo-800",
  dark: "bg-gray-800 hover:bg-gray-900",
  steel: "bg-gray-500 hover:bg-gray-600",
  fairy: "bg-pink-300 hover:bg-pink-400",
};

type PokemonTypeTagProps = {
  type: string;
  className?: string;
};

export function PokemonTypeTag({ type, className }: PokemonTypeTagProps) {
  const colorClass = typeColors[type] ?? "bg-gray-400 hover:bg-gray-500";

  return (
    <Badge
      className={cn(
        "text-white border-none capitalize text-xs",
        colorClass,
        className
      )}
    >
      {type}
    </Badge>
  );
}

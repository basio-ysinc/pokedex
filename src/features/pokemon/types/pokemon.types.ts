export type PokemonListResponse = {
    count: number
    next: string | null
    previous: string | null
    results: PokemonListItem[]
}

export type PokemonListItem = {
    name: string
    url: string
}

// Pokemon Detail Response
export type PokemonDetail = {
    id: number
    name: string
    height: number
    weight: number
    sprites: PokemonSprites
    types: PokemonTypeSlot[]
    stats: PokemonStat[]
    abilities: PokemonAbility[]
}

export type PokemonSprites = {
    front_default: string | null
    back_default: string | null
    front_shiny: string | null
    back_shiny: string | null
    other?: {
        'official-artwork': {
            front_default: string | null
            front_shiny: string | null
        }
    }
}

export type PokemonTypeSlot = {
    slot: number
    type: PokemonType
}

export type PokemonType = {
    name: string
    url: string
}

export type PokemonStat = {
    base_stat: number
    effort: number
    stat: PokemonStatDetail
}

export type PokemonStatDetail = {
    name: string
    url: string
}

export type PokemonAbility = {
    ability: PokemonAbilityDetail
    is_hidden: boolean
    slot: number
}

export type PokemonAbilityDetail = {
    name: string
    url: string
}

// Helper type for extracting Pokemon ID from URL
export type PokemonId = number | string
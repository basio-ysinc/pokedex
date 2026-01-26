import type { PokemonDetail, PokemonId, PokemonListResponse } from "../types/pokemon.types"

const BASE_URL = 'https://pokeapi.co/api/v2'

// カスタムエラークラス
export class PokemonApiError extends Error {
    status?: number
    constructor(message:string, status?: number){
        super(message)
        this.name = 'PokemonApiError'
        this.status = status
    }
}

// 汎用fetch関数
async function fetchJson<T>(url: string): Promise<T> {
    const response = await fetch(url)
    if(!response.ok){
        throw new PokemonApiError(
            `Failed to fetch: ${response.statusText}`,
            response.status
        )
    }
    return response.json() as Promise<T>
}

// 一覧取得
export async function fetchPokemonList(
    limit: number = 20,
    offset: number = 0
) : Promise<PokemonListResponse> {
    const url = `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
    return fetchJson<PokemonListResponse>(url)
}

// 詳細取得
export async function fetchPokemonDetail(
    idOrName: PokemonId
): Promise<PokemonDetail> {
    const url = `${BASE_URL}/pokemon/${idOrName}`
    return fetchJson<PokemonDetail>(url)
}

// URLからID抽出ヘルパー
export function extractPokemonIdFromUrl(url: string): number {
    const matches = url.match(/\/pokemon\/(\d+)\/?$/)
    if(!matches){
        throw new PokemonApiError(`Invalid Pokemon URL: ${url}`)
    }
    return parseInt(matches[1], 10)
}
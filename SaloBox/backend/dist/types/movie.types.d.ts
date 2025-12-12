export interface Movie {
    id: number;
    title: string;
    overview: string;
    posterPath?: string;
    backdropPath?: string;
    releaseDate: string;
    voteAverage: number;
    voteCount: number;
    popularity: number;
    genreIds: number[];
    originalLanguage: string;
}
export interface MovieDetails extends Movie {
    runtime: number;
    genres: Genre[];
    budget: number;
    revenue: number;
    tagline: string;
    status: string;
    spokenLanguages: SpokenLanguage[];
    productionCompanies: ProductionCompany[];
}
export interface Genre {
    id: number;
    name: string;
}
export interface SpokenLanguage {
    iso_639_1: string;
    name: string;
}
export interface ProductionCompany {
    id: number;
    name: string;
    logoPath?: string;
    originCountry: string;
}
export interface TMDBResponse<T> {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}
//# sourceMappingURL=movie.types.d.ts.map
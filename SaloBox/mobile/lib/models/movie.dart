class Movie {
  final int id;
  final String title;
  final String overview;
  final String? posterPath;
  final String? backdropPath;
  final String releaseDate;
  final double voteAverage;
  final int voteCount;
  final double popularity;
  final List<int> genreIds;
  final String originalLanguage;

  Movie({
    required this.id,
    required this.title,
    required this.overview,
    this.posterPath,
    this.backdropPath,
    required this.releaseDate,
    required this.voteAverage,
    required this.voteCount,
    required this.popularity,
    required this.genreIds,
    required this.originalLanguage,
  });

  factory Movie.fromJson(Map<String, dynamic> json) {
    return Movie(
      id: json['id'] as int,
      title: json['title'] as String,
      overview: json['overview'] as String? ?? '',
      posterPath: json['poster_path'] as String?,
      backdropPath: json['backdrop_path'] as String?,
      releaseDate: json['release_date'] as String? ?? '',
      voteAverage: (json['vote_average'] as num?)?.toDouble() ?? 0.0,
      voteCount: json['vote_count'] as int? ?? 0,
      popularity: (json['popularity'] as num?)?.toDouble() ?? 0.0,
      genreIds: (json['genre_ids'] as List<dynamic>?)?.cast<int>() ?? [],
      originalLanguage: json['original_language'] as String? ?? '',
    );
  }

  String getPosterUrl(String size) {
    if (posterPath == null) return '';
    return 'https://image.tmdb.org/t/p/$size$posterPath';
  }

  String getBackdropUrl(String size) {
    if (backdropPath == null) return '';
    return 'https://image.tmdb.org/t/p/$size$backdropPath';
  }
}

class MovieDetails extends Movie {
  final int runtime;
  final List<Genre> genres;
  final int budget;
  final int revenue;
  final String tagline;
  final String status;
  final String? imdbId;
  final List<Cast> cast;
  final List<Crew> crew;

  MovieDetails({
    required super.id,
    required super.title,
    required super.overview,
    super.posterPath,
    super.backdropPath,
    required super.releaseDate,
    required super.voteAverage,
    required super.voteCount,
    required super.popularity,
    required super.genreIds,
    required super.originalLanguage,
    required this.runtime,
    required this.genres,
    required this.budget,
    required this.revenue,
    required this.tagline,
    required this.status,
    this.imdbId,
    this.cast = const [],
    this.crew = const [],
  });

  factory MovieDetails.fromJson(Map<String, dynamic> json) {
    return MovieDetails(
      id: json['id'] as int,
      title: json['title'] as String,
      overview: json['overview'] as String? ?? '',
      posterPath: json['poster_path'] as String?,
      backdropPath: json['backdrop_path'] as String?,
      releaseDate: json['release_date'] as String? ?? '',
      voteAverage: (json['vote_average'] as num?)?.toDouble() ?? 0.0,
      voteCount: json['vote_count'] as int? ?? 0,
      popularity: (json['popularity'] as num?)?.toDouble() ?? 0.0,
      genreIds: (json['genre_ids'] as List<dynamic>?)?.cast<int>() ?? [],
      originalLanguage: json['original_language'] as String? ?? '',
      runtime: json['runtime'] as int? ?? 0,
      genres: (json['genres'] as List<dynamic>?)
              ?.map((g) => Genre.fromJson(g as Map<String, dynamic>))
              .toList() ??
          [],
      budget: json['budget'] as int? ?? 0,
      revenue: json['revenue'] as int? ?? 0,
      tagline: json['tagline'] as String? ?? '',
      status: json['status'] as String? ?? '',
      imdbId: json['imdbId'] as String?,
      cast: (json['cast'] as List<dynamic>?)
              ?.map((c) => Cast.fromJson(c as Map<String, dynamic>))
              .toList() ??
          [],
      crew: (json['crew'] as List<dynamic>?)
              ?.map((c) => Crew.fromJson(c as Map<String, dynamic>))
              .toList() ??
          [],
    );
  }
}

class Cast {
  final int id;
  final String name;
  final String character;
  final String? profilePath;

  Cast({
    required this.id,
    required this.name,
    required this.character,
    this.profilePath,
  });

  factory Cast.fromJson(Map<String, dynamic> json) {
    return Cast(
      id: json['id'] as int,
      name: json['name'] as String,
      character: json['character'] as String? ?? '',
      profilePath: json['profilePath'] as String?,
    );
  }

  String getProfileUrl(String size) {
    if (profilePath == null) return '';
    return 'https://image.tmdb.org/t/p/$size$profilePath';
  }
}

class Crew {
  final int id;
  final String name;
  final String job;
  final String department;
  final String? profilePath;

  Crew({
    required this.id,
    required this.name,
    required this.job,
    required this.department,
    this.profilePath,
  });

  factory Crew.fromJson(Map<String, dynamic> json) {
    return Crew(
      id: json['id'] as int,
      name: json['name'] as String,
      job: json['job'] as String? ?? '',
      department: json['department'] as String? ?? '',
      profilePath: json['profilePath'] as String?,
    );
  }

  String getProfileUrl(String size) {
    if (profilePath == null) return '';
    return 'https://image.tmdb.org/t/p/$size$profilePath';
  }
}

class Genre {
  final int id;
  final String name;

  Genre({
    required this.id,
    required this.name,
  });

  factory Genre.fromJson(Map<String, dynamic> json) {
    return Genre(
      id: json['id'] as int,
      name: json['name'] as String,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
    };
  }
}

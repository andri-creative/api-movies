-- Optimasi filter tanggal (KPI & Chart)
CREATE INDEX IF NOT EXISTS idx_movies_created_at ON movies(created_at);
-- Optimasi join movie → genre
CREATE INDEX IF NOT EXISTS idx_movie_genres_movie_id ON movie_genres(movie_id);
-- Optimasi join genre → movie
CREATE INDEX IF NOT EXISTS idx_movie_genres_genre_id ON movie_genres(genre_id);
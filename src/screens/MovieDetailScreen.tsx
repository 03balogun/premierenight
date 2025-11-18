import React, { useMemo } from 'react';
import { ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import styled from 'styled-components/native';
import { useGenres, useMovieDetails } from '../hooks/useMovies';
import { useWatchlistStore } from '../store/watchlistStore';
import { getBackdropUrl, getPosterUrl } from '../utils/imageHelper';
import { MovieDetailScreenProps } from '../navigation/rootNavigatorTypes.ts';
import type { Genre } from '../models/Movie';

const MovieDetailScreen: React.FC<MovieDetailScreenProps> = ({ route }) => {
  const { movie, id } = route.params;
  const { data: genresData } = useGenres();

  // Fetch movie details by id if movie is not passed
  const movieIdToFetch = !movie && id !== undefined ? id : undefined;

  const {
    data: movieDetail,
    isLoading,
    error,
  } = useMovieDetails(movieIdToFetch);

  const { addToWatchlist, removeFromWatchlist, watchlist } =
    useWatchlistStore();

  const movieData = useMemo(() => {
    return movie || movieDetail || null;
  }, [movie, movieDetail]);

  const isInWatchlist = useMemo(
    () => (movieData ? watchlist.some(m => m.id === movieData.id) : false),
    [watchlist, movieData],
  );

  const movieGenres = useMemo<Genre[]>(() => {
    if (!movieData) return [];

    // MovieDetail has genres array directly, Movie has genre_ids
    if ('genres' in movieData && Array.isArray(movieData.genres)) {
      return movieData.genres as Genre[];
    }

    if ('genre_ids' in movieData && genresData?.genres) {
      return genresData.genres.filter((g: Genre) =>
        movieData.genre_ids.includes(g.id),
      );
    }

    return [];
  }, [movieData, genresData]);

  const handleWatchlistToggle = () => {
    if (!movieData) return;

    if (isInWatchlist) {
      removeFromWatchlist(movieData.id);
    } else {
      // Convert MovieDetail to Movie format for watchlist
      let genreIds: number[];
      if ('genres' in movieData && Array.isArray(movieData.genres)) {
        genreIds = (movieData.genres as Genre[]).map((g: Genre) => g.id);
      } else if ('genre_ids' in movieData) {
        genreIds = movieData.genre_ids;
      } else {
        genreIds = [];
      }

      const movieForWatchlist = {
        id: movieData.id,
        title: movieData.title,
        original_title: movieData.original_title,
        overview: movieData.overview,
        poster_path: movieData.poster_path,
        backdrop_path: movieData.backdrop_path,
        release_date: movieData.release_date,
        genre_ids: genreIds,
        vote_average: movieData.vote_average,
        vote_count: movieData.vote_count,
        popularity: movieData.popularity,
        adult: movieData.adult,
        video: movieData.video,
        original_language: movieData.original_language,
      };
      addToWatchlist(movieForWatchlist);
    }
  };

  const backdropUrl = movieData ? getBackdropUrl(movieData.backdrop_path) : null;
  const posterUrl = movieData ? getPosterUrl(movieData.poster_path) : null;

  // Show loading state
  if (isLoading) {
    return (
      <Container>
        <CenteredView>
          <ActivityIndicator size="large" color="#e50914" />
          <LoadingText>Loading movie details...</LoadingText>
        </CenteredView>
      </Container>
    );
  }

  // Show error state
  if (error) {
    return (
      <Container>
        <CenteredView>
          <ErrorText>Failed to load movie details</ErrorText>
          <ErrorSubtext>Please try again later</ErrorSubtext>
        </CenteredView>
      </Container>
    );
  }

  // Show empty state if no movie data
  if (!movieData) {
    return (
      <Container>
        <CenteredView>
          <ErrorText>Movie not found</ErrorText>
        </CenteredView>
      </Container>
    );
  }

  return (
    <Container>
      <ScrollView showsVerticalScrollIndicator={false}>
        {backdropUrl && (
          <BackdropImage source={{ uri: backdropUrl }} resizeMode="cover" />
        )}

        <ContentContainer>
          <HeaderContainer hasPoster={!!movieData.backdrop_path}>
            {posterUrl && (
              <PosterImage source={{ uri: posterUrl }} resizeMode="cover" />
            )}
            <InfoContainer>
              <MovieTitle>{movieData.title}</MovieTitle>
              <ReleaseDate>{movieData.release_date}</ReleaseDate>
              <Rating>⭐ {movieData.vote_average.toFixed(1)}/10</Rating>
              <VoteCount>({movieData.vote_count} votes)</VoteCount>
            </InfoContainer>
          </HeaderContainer>

          {movieGenres.length > 0 && (
            <GenresContainer>
              {movieGenres.map(genre => (
                <GenreChip key={genre.id}>
                  <GenreText>{genre.name}</GenreText>
                </GenreChip>
              ))}
            </GenresContainer>
          )}

          <WatchlistButton onPress={handleWatchlistToggle}>
            <ButtonText>
              {isInWatchlist ? '✓ Remove from Watchlist' : '+ Add to Watchlist'}
            </ButtonText>
          </WatchlistButton>

          <SectionTitle>Overview</SectionTitle>
          <OverviewText>
            {movieData.overview || 'No overview available.'}
          </OverviewText>
        </ContentContainer>
      </ScrollView>
    </Container>
  );
};

const Container = styled.View`
  flex: 1;
  background-color: #1a1a1a;
`;

const BackdropImage = styled.Image`
  width: 100%;
  height: 220px;
`;

const ContentContainer = styled.View`
  padding: 16px;
`;

const HeaderContainer = styled.View<{
  hasPoster: boolean;
}>`
  flex-direction: row;
  margin-top: ${({ hasPoster }) => (hasPoster ? -50 : 0)}px;
`;

const PosterImage = styled.Image`
  width: 120px;
  height: 180px;
  border-radius: 8px;
  background-color: #2a2a2a;
`;

const InfoContainer = styled.View`
  flex: 1;
  margin-left: 16px;
  justify-content: flex-end;
  padding-bottom: 8px;
`;

const MovieTitle = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 8px;
`;

const ReleaseDate = styled.Text`
  font-size: 14px;
  color: #aaa;
  margin-bottom: 4px;
`;

const Rating = styled.Text`
  font-size: 16px;
  color: #ffd700;
  font-weight: 600;
`;

const VoteCount = styled.Text`
  font-size: 12px;
  color: #888;
`;

const GenresContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  margin-top: 16px;
  margin-bottom: 8px;
`;

const GenreChip = styled.View`
  background-color: #2a2a2a;
  padding: 8px 12px;
  border-radius: 16px;
  margin-right: 8px;
  margin-bottom: 8px;
`;

const GenreText = styled.Text`
  color: #fff;
  font-size: 12px;
  font-weight: 500;
`;

const WatchlistButton = styled(TouchableOpacity)`
  background-color: #e50914;
  padding: 14px;
  border-radius: 8px;
  align-items: center;
  margin-top: 16px;
  margin-bottom: 16px;
`;

const ButtonText = styled.Text`
  color: #ffffff;
  font-size: 16px;
  font-weight: bold;
`;

const SectionTitle = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: #ffffff;
  margin-top: 8px;
  margin-bottom: 12px;
`;

const OverviewText = styled.Text`
  font-size: 15px;
  color: #cccccc;
  line-height: 22px;
`;

const CenteredView = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

const LoadingText = styled.Text`
  color: #ffffff;
  font-size: 16px;
  margin-top: 16px;
`;

const ErrorText = styled.Text`
  color: #e50914;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
`;

const ErrorSubtext = styled.Text`
  color: #aaa;
  font-size: 14px;
  margin-top: 8px;
  text-align: center;
`;

export default MovieDetailScreen;

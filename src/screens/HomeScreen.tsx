import React, { useState } from 'react';
import { ScrollView, ActivityIndicator } from 'react-native';
import styled from 'styled-components/native';
import {
  useNowPlayingMovies,
  usePopularMovies,
  useTopRatedMovies,
  useSearchMovies,
} from '../hooks/useMovies';
import type { Movie } from '../models/Movie';
import MovieCarousel from '../components/MovieCarousel';
import SearchBar from '../components/SearchBar';
import { FlashList } from '@shopify/flash-list';
import MovieCard from '../components/MovieCard';
import { HomeScreenProps } from '../navigation/rootNavigatorTypes';

const searchResultsContentStyle = { padding: 16 };

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const { data: nowPlayingData, isLoading: isLoadingNowPlaying } =
    useNowPlayingMovies();

  const { data: popularData, isLoading: isLoadingPopular } = usePopularMovies();

  const { data: topRatedData, isLoading: isLoadingTopRated } =
    useTopRatedMovies();

  const { data: searchData, isLoading: isSearching } =
    useSearchMovies(searchQuery);

  const handleMoviePress = async (movie: Movie) => {
    navigation.navigate('MOVIE_DETAIL', { id: movie.id, movie });
  };

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
  };

  // Show search results if there's a search query
  if (searchQuery.trim().length > 0) {
    return (
      <Container>
        <SearchBar
          value={searchQuery}
          onChangeText={handleSearchChange}
          placeholder="Search movies by title..."
        />
        {isSearching ? (
          <LoadingContainer>
            <ActivityIndicator size="large" color="#fff" />
          </LoadingContainer>
        ) : (
          <SearchResultsContainer>
            {searchData?.results && searchData.results.length > 0 ? (
              <FlashList
                data={searchData.results}
                renderItem={({ item }) => (
                  <MovieContainer>
                    <MovieCard movie={item} onPress={handleMoviePress} />
                  </MovieContainer>
                )}
                keyExtractor={item => item.id.toString()}
                numColumns={2}
                contentContainerStyle={searchResultsContentStyle}
              />
            ) : (
              <EmptyText>No movies found</EmptyText>
            )}
          </SearchResultsContainer>
        )}
      </Container>
    );
  }

  return (
    <Container>
      <SearchBar
        value={searchQuery}
        onChangeText={handleSearchChange}
        placeholder="Search movies by title..."
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <ContentContainer>
          <MovieCarousel
            title="Now Playing"
            movies={nowPlayingData?.results || []}
            onMoviePress={handleMoviePress}
            isLoading={isLoadingNowPlaying}
          />
          <MovieCarousel
            title="Popular"
            movies={popularData?.results || []}
            onMoviePress={handleMoviePress}
            isLoading={isLoadingPopular}
          />
          <MovieCarousel
            title="Top Rated"
            movies={topRatedData?.results || []}
            onMoviePress={handleMoviePress}
            isLoading={isLoadingTopRated}
          />
        </ContentContainer>
      </ScrollView>
    </Container>
  );
};

const Container = styled.View`
  flex: 1;
  background-color: #1a1a1a;
`;

const ContentContainer = styled.View`
  padding-top: 16px;
  padding-bottom: 32px;
`;

const SearchResultsContainer = styled.View`
  flex: 1;
`;

const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

const EmptyText = styled.Text`
  color: #888;
  font-size: 16px;
  text-align: center;
  margin-top: 32px;
`;

const MovieContainer = styled.View`
  margin: 8px;
`;

export default HomeScreen;

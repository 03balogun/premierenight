import React from 'react';
import { FlashList } from '@shopify/flash-list';
import styled from 'styled-components/native';
import type { Movie } from '../models/Movie';
import MovieCard from './MovieCard';

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
  onMoviePress: (movie: Movie) => void;
  isLoading?: boolean;
}

const listContentStyle = { paddingHorizontal: 16 };

const MovieCarousel: React.FC<MovieCarouselProps> = ({
  title,
  movies,
  onMoviePress,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <Container>
        <Title>{title}</Title>
        <Description>Loading...</Description>
      </Container>
    );
  }

  // When there are no movies, don't render the section
  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <Container>
      <Title>{title}</Title>
      <ListContainer>
        <FlashList
          horizontal
          data={movies}
          renderItem={({ item }) => (
            <MovieCard movie={item} onPress={onMoviePress} />
          )}
          keyExtractor={item => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={listContentStyle}
        />
      </ListContainer>
    </Container>
  );
};

const Container = styled.View`
  margin-bottom: 24px;
`;

const Title = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 12px;
  padding-left: 16px;
  padding-right: 16px;
`;

const ListContainer = styled.View`
  height: 260px;
`;

const Description = styled.Text`
  color: #888;
  font-size: 16px;
  padding-left: 16px;
  padding-right: 16px;
`;

export default MovieCarousel;

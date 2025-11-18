import React from 'react';
import { TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';
import type { Movie } from '../models/Movie';
import { getPosterUrl } from '../utils/imageHelper';

interface MovieCardProps {
  movie: Movie;
  onPress: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onPress }) => {
  const posterUrl = getPosterUrl(movie.poster_path);

  return (
    <CardContainer onPress={() => onPress(movie)}>
      {posterUrl ? (
        <PosterImage source={{ uri: posterUrl }} resizeMode="cover" />
      ) : (
        <PlaceholderContainer>
          <PlaceholderText>No Image</PlaceholderText>
        </PlaceholderContainer>
      )}
      <TitleContainer>
        <MovieTitle numberOfLines={2}>{movie.title}</MovieTitle>
      </TitleContainer>
    </CardContainer>
  );
};

const CardContainer = styled(TouchableOpacity)`
  width: 140px;
  margin-right: 12px;
`;

const PosterImage = styled.Image`
  width: 140px;
  height: 210px;
  border-radius: 8px;
  background-color: #2a2a2a;
`;

const PlaceholderContainer = styled.View`
  width: 140px;
  height: 210px;
  border-radius: 8px;
  background-color: #2a2a2a;
  justify-content: center;
  align-items: center;
`;

const PlaceholderText = styled.Text`
  color: #666;
  font-size: 14px;
`;

const TitleContainer = styled.View`
  margin-top: 8px;
  padding-left: 4px;
  padding-right: 4px;
`;

const MovieTitle = styled.Text`
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
  text-align: center;
`;

export default MovieCard;

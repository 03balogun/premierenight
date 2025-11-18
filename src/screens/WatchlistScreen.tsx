import React from 'react';
import { TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import styled from 'styled-components/native';
import { useWatchlistStore } from '../store/watchlistStore';
import type { Movie } from '../models/Movie';
import { getPosterUrl } from '../utils/imageHelper';
import { WaitlistScreenProps } from '../navigation/rootNavigatorTypes.ts';

const watchlistContentStyle = { padding: 16 };

const WatchlistScreen: React.FC<WaitlistScreenProps> = ({ navigation }) => {
  const { watchlist, removeFromWatchlist } = useWatchlistStore();

  const handleMoviePress = (movie: Movie) => {
    navigation.navigate('MOVIE_DETAIL', { id: movie.id });
  };

  const handleRemove = (movieId: number) => {
    removeFromWatchlist(movieId);
  };

  if (watchlist.length === 0) {
    return (
      <Container>
        <EmptyContainer>
          <EmptyText>Your watchlist is empty</EmptyText>
          <EmptySubtext>
            Add movies to start building your collection
          </EmptySubtext>
        </EmptyContainer>
      </Container>
    );
  }

  return (
    <Container>
      <FlashList
        data={watchlist}
        renderItem={({ item }) => (
          <WatchlistItem
            movie={item}
            onPress={() => handleMoviePress(item)}
            onRemove={() => handleRemove(item.id)}
          />
        )}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={watchlistContentStyle}
      />
    </Container>
  );
};

interface WatchlistItemProps {
  movie: Movie;
  onPress: () => void;
  onRemove: () => void;
}

const WatchlistItem: React.FC<WatchlistItemProps> = ({
  movie,
  onPress,
  onRemove,
}) => {
  const posterUrl = getPosterUrl(movie.poster_path);

  return (
    <ItemContainer>
      <ItemTouchable onPress={onPress}>
        {posterUrl ? (
          <PosterImage source={{ uri: posterUrl }} resizeMode="cover" />
        ) : (
          <PlaceholderPoster>
            <PlaceholderText>No Image</PlaceholderText>
          </PlaceholderPoster>
        )}
        <InfoContainer>
          <Title numberOfLines={2}>{movie.title}</Title>
          <ReleaseDate>{movie.release_date}</ReleaseDate>
          <Rating>⭐ {movie.vote_average.toFixed(1)}/10</Rating>
        </InfoContainer>
      </ItemTouchable>
      <RemoveButton onPress={onRemove}>
        <RemoveText>Remove</RemoveText>
      </RemoveButton>
    </ItemContainer>
  );
};

const Container = styled.View`
  flex: 1;
  background-color: #1a1a1a;
`;

const EmptyContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 32px;
`;

const EmptyText = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 8px;
`;

const EmptySubtext = styled.Text`
  font-size: 14px;
  color: #888;
  text-align: center;
`;

const ItemContainer = styled.View`
  flex-direction: row;
  background-color: #2a2a2a;
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
`;

const ItemTouchable = styled(TouchableOpacity)`
  flex: 1;
  flex-direction: row;
`;

const PosterImage = styled.Image`
  width: 80px;
  height: 120px;
  background-color: #1a1a1a;
`;

const PlaceholderPoster = styled.View`
  width: 80px;
  height: 120px;
  background-color: #1a1a1a;
  justify-content: center;
  align-items: center;
`;

const PlaceholderText = styled.Text`
  color: #666;
  font-size: 11px;
  text-align: center;
`;

const InfoContainer = styled.View`
  flex: 1;
  padding: 12px;
  justify-content: center;
`;

const Title = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 6px;
`;

const ReleaseDate = styled.Text`
  font-size: 13px;
  color: #aaa;
  margin-bottom: 4px;
`;

const Rating = styled.Text`
  font-size: 14px;
  color: #ffd700;
  font-weight: 600;
`;

const RemoveButton = styled(TouchableOpacity)`
  justify-content: center;
  padding: 16px;
  background-color: #e50914;
`;

const RemoveText = styled.Text`
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
`;

export default WatchlistScreen;

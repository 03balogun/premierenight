import React from 'react';
import styled from 'styled-components/native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search movies...',
}) => {
  return (
    <SearchContainer>
      <SearchInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#888"
        returnKeyType="search"
      />
    </SearchContainer>
  );
};

const SearchContainer = styled.View`
  padding-horizontal: 16px;
  padding-vertical: 12px;
  background-color: #1a1a1a;
`;

const SearchInput = styled.TextInput`
  background-color: #2a2a2a;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 16px;
  color: #ffffff;
`;

export default SearchBar;

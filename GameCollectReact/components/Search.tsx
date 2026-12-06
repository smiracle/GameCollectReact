import React, {useState, useCallback} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {IGameItemProps} from '../interfaces/IGameItemProps';
import {IGame} from '../interfaces/IGame';
import {GlobalStyles} from './GlobalStyles';
import {allGameJsonData} from '../App';

const consoleMapping: {[key: string]: string} = {
  SNES: 'super-nintendo',
  NES: 'nes',
  N64: 'nintendo-64',
  CG: 'gamecube',
  WII: 'wii',
  WIU: 'wii-u',
  S: 'nintendo-switch',
  GB: 'gameboy',
  GBA: 'gameboy-advance',
  DS: 'nintendo-ds',
  VB: 'virtual-boy',
  PS: 'playstation',
  PS2: 'playstation-2',
  PS3: 'playstation-3',
  PS4: 'playstation-4',
  G: 'sega-genesis',
  S32: 'sega-32x',
  SS: 'sega-saturn',
  DC: 'sega-dreamcast',
  SGG: 'sega-game-gear',
  XBOX: 'xbox',
  X360: 'xbox-360',
  XONE: 'xbox-one',
};

const GameItem = ({item, onPress}: IGameItemProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={GlobalStyles.searchListItem}>
      <View style={GlobalStyles.searchTitleAndConsoleContainer}>
        <Text style={GlobalStyles.searchTitle}>{item.game}</Text>
        <Text style={GlobalStyles.text}>{item.console}</Text>
      </View>
      <View style={GlobalStyles.searchValueContainer}>
        <Text style={GlobalStyles.text}>${item.loose_val}</Text>
        <Text style={GlobalStyles.text}>${item.complete_val}</Text>
        <Text style={GlobalStyles.text}>${item.new_val}</Text>
      </View>
    </TouchableOpacity>
  );
};

const MemoizedGameItem = React.memo(GameItem);

const resultItemLimit = 100;
const pageSize = 20;

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(
    allGameJsonData
      .sort((a, b) => parseFloat(b.loose_val) - parseFloat(a.loose_val))
      .slice(0, resultItemLimit),
  );
  const [selectedConsoles, setSelectedConsoles] = useState(new Set<string>());
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  const toggleConsoleFilter = (consoleAbbr: string) => {
    const consoleFull = consoleMapping[consoleAbbr];
    const updatedConsoles = new Set(selectedConsoles);
    if (updatedConsoles.has(consoleFull)) {
      updatedConsoles.delete(consoleFull);
    } else {
      updatedConsoles.add(consoleFull);
    }
    setSelectedConsoles(updatedConsoles);
    filterData(searchQuery, updatedConsoles, 0);
  };

  const filterData = useCallback(
    (text: string, consoles: Set<string>, page: number) => {
      setLoading(true);
      const startIndex = page * pageSize;
      const endIndex = startIndex + pageSize;

      const newData = allGameJsonData
        .filter(
          item =>
            item.game.toLowerCase().includes(text.toLowerCase()) &&
            (consoles.size === 0 || consoles.has(item.console)),
        )
        .sort((a, b) => parseFloat(b.loose_val) - parseFloat(a.loose_val))
        .slice(startIndex, endIndex);

      if (page === 0) {
        setFilteredData(newData);
      } else {
        setFilteredData(prevData => [...prevData, ...newData]);
      }
      setLoading(false);
    },
    [],
  );

  const handleSearch = (text: string) => {
    setPage(0);
    setSearchQuery(text);
    filterData(text, selectedConsoles, 0);
  };

  const loadMore = () => {
    if (!loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      filterData(searchQuery, selectedConsoles, nextPage);
    }
  };

  const renderItem = ({item}: {item: IGame}) => (
    <GameItem
      item={item}
      onPress={() => {
        // Todo: Handle item press, navigate to detail screen
      }}
    />
  );

  return (
    <SafeAreaView>
      <TextInput
        style={GlobalStyles.searchBar}
        placeholder="Search for a game"
        value={searchQuery}
        onChangeText={handleSearch}
      />
      <View style={GlobalStyles.searchConsoleButtonContainer}>
        {Object.entries(consoleMapping).map(([abbr, full]) => (
          <TouchableOpacity
            key={abbr}
            style={[
              GlobalStyles.consoleButton,
              selectedConsoles.has(full) && GlobalStyles.consoleButtonSelected,
            ]}
            onPress={() => toggleConsoleFilter(abbr)}>
            <Text style={GlobalStyles.text}>{abbr}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{
          paddingBottom: 5,
          paddingTop: 5,
          backgroundColor: '#333',
        }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
      />
      {loading && (
        <View style={GlobalStyles.loadingContainer}>
          {' '}
          <Text style={GlobalStyles.text}>Loading...</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default Search;

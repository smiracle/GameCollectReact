import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Button, Switch} from 'react-native';
import {GlobalStyles} from './GlobalStyles';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from './NavigationTypes';
import {consoles} from '../App';

interface RandomSettingsProps {
  navigation: StackNavigationProp<RootStackParamList, 'RandomSettings'>;
}

const RandomSettings: React.FC<RandomSettingsProps> = ({navigation}) => {
  const [selectedConsoles, setSelectedConsoles] = useState<Set<string>>(
    new Set(),
  );

  const [filterByImage, setFilterByImage] = useState(false);

  const toggleConsoleFilter = (console: string) => {
    const updatedConsoles = new Set(selectedConsoles);
    if (updatedConsoles.has(console)) {
      updatedConsoles.delete(console);
    } else {
      updatedConsoles.add(console);
    }
    setSelectedConsoles(updatedConsoles);
  };

  const applySettings = () => {
    navigation.navigate('Random', {
      selectedConsoles: Array.from(selectedConsoles),
      filterByImage,
    });
  };

  return (
    <View style={GlobalStyles.container}>
      <Text style={GlobalStyles.header}>Select Filters for Random Game</Text>
      <View style={GlobalStyles.settingsButtonContainer}>
        {consoles.map(console => (
          <TouchableOpacity
            key={console}
            style={
              selectedConsoles.has(console)
                ? [
                    GlobalStyles.consoleButton,
                    GlobalStyles.consoleButtonSelected,
                  ]
                : GlobalStyles.consoleButton
            }
            onPress={() => toggleConsoleFilter(console)}>
            <Text style={GlobalStyles.text}>{console}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={GlobalStyles.settingsButtonContainer}>
        <Text style={GlobalStyles.text}>Only show games with images</Text>
        <Switch value={filterByImage} onValueChange={setFilterByImage} />
      </View>
      <Button title="Apply Settings" onPress={applySettings} />
    </View>
  );
};

export default RandomSettings;

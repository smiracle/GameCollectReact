import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Button} from 'react-native';
import {GlobalStyles} from './GlobalStyles';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from './NavigationTypes';
import {allGameJsonData, consoles} from '../App';

type QuizSettingsProps = {
  navigation: StackNavigationProp<RootStackParamList, 'QuizSettings'>;
};

const QuizSettings: React.FC<QuizSettingsProps> = ({navigation}) => {
  const [selectedConsoles, setSelectedConsoles] = useState(new Set<string>());

  const toggleConsoleFilter = (console: string) => {
    const updatedConsoles = new Set(selectedConsoles);
    if (updatedConsoles.has(console)) {
      updatedConsoles.delete(console);
    } else {
      updatedConsoles.add(console);
    }
    setSelectedConsoles(updatedConsoles);
  };

  const startQuiz = () => {
    const filteredGames = allGameJsonData.filter(
      game => selectedConsoles.size === 0 || selectedConsoles.has(game.console),
    );

    navigation.navigate('Quiz', {filteredGames});
  };

  return (
    <View style={GlobalStyles.container}>
      <Text style={GlobalStyles.header}>Filter games for quiz by console</Text>
      <View style={GlobalStyles.settingsButtonContainer}>
        {consoles.map(console => (
          <TouchableOpacity
            key={console}
            style={[
              GlobalStyles.consoleButton,
              selectedConsoles.has(console) &&
                GlobalStyles.consoleButtonSelected,
            ]}
            onPress={() => toggleConsoleFilter(console)}>
            <Text style={GlobalStyles.text}>{console}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={GlobalStyles.settingsButtonContainer}>
        <Button title="Start Quiz" onPress={startQuiz} />
      </View>
    </View>
  );
};

export default QuizSettings;

export interface IGameItemProps {
  item: {
    game: string;
    console: string;
    loose_val: string;
    complete_val: string;
    new_val: string;
  };
  onPress: () => void;
}

import { Pressable, StyleSheet, Text } from 'react-native';

type ButtonProps = {
  title: string;
  onPress: () => void;
};

export function Button({ title, onPress }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.root, pressed && styles.pressed]}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    minWidth: 200, // dp
    paddingVertical: 12, // dp
    paddingHorizontal: 24, // dp
    borderRadius: 8, // dp
    alignItems: 'center',
    backgroundColor: '#1e6091',
  },
  pressed: {
    opacity: 0.7,
  },
  title: {
    fontSize: 18,
    color: '#ffffff',
  },
});

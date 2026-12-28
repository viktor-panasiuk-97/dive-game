import { StyleSheet, Text, TextInput, View } from 'react-native';

type QuantityInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function QuantityInput({ label, value, onChange }: QuantityInputProps) {
  return (
    <View style={styles.root}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        keyboardType="number-pad"
        maxLength={3}
        selectTextOnFocus
        disableFullscreenUI
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // dp
    marginTop: 8, // dp
  },
  label: {
    fontSize: 13,
    color: '#ffffff',
  },
  input: {
    width: 64, // dp
    paddingVertical: 4, // dp
    borderWidth: 1, // dp
    borderColor: '#1e6091',
    borderRadius: 6, // dp
    backgroundColor: '#ffffff',
    color: '#000000',
    fontSize: 16,
    textAlign: 'center',
  },
});

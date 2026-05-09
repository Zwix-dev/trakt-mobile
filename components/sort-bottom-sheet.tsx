import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';

const SORT_OPTIONS = [
  { label: 'A → Z', value: 'asc' },
  { label: 'Z → A', value: 'desc' },
  { label: 'Ouvert maintenant', value: 'opened' },
  { label: 'Le plus proche', value: 'distance' },
];

export type SortBottomSheetRef = {
  open: () => void;
};

const SortBottomSheet = forwardRef<SortBottomSheetRef, { onApply: (v: string) => void }>(
  ({ onApply }, ref) => {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [selected, setSelected] = useState('asc');

    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef.current?.expand(),
    }));

    const close = () => bottomSheetRef.current?.close();

    const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        pressBehavior="close"
      />
    ),
    []
  );

    return (
      <BottomSheet backgroundStyle={{ backgroundColor: '#1a1a1e' }} handleIndicatorStyle={{ backgroundColor: '#555' }}  ref={bottomSheetRef} index={-1} snapPoints={['40%']} backdropComponent={renderBackdrop} enablePanDownToClose={true} >
        <BottomSheetView style={styles.container}>
          <Text className="text-white">Trier</Text>

          {SORT_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={styles.row}
              onPress={() => setSelected(option.value)}
            >
              <Text className="text-white">{option.label}</Text>
              <View style={[styles.radio, selected === option.value && styles.radioSelected]}>
                {selected === option.value && <View className="bg-red-600 rounded-full w-5 h-5 p-2 border border-white" />}
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            className='bg-red-600 rounded-2xl mt-6 py-4 flex-row justify-center items-center gap-2 mb-4'
            onPress={() => { onApply(selected); close(); }}
          >
            <Text className="text-white">Appliquer</Text>
          </TouchableOpacity>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

SortBottomSheet.displayName = 'SortBottomSheet';

export default SortBottomSheet;

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingBottom: 30, gap: 4 },
  title: { fontSize: 18, fontWeight: '600', textAlign: 'center', marginBottom: 12 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#f0f0f0',
  },
  label: { fontSize: 15 },
  radio: {
    width: 22, height: 22, borderRadius: 11,
    borderWidth: 2, borderColor: '#ccc',
    alignItems: 'center', justifyContent: 'center',
  },
  radioSelected: { borderColor: '#1a1a2e' },
  radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#1a1a2e' },
  applyBtn: {
    backgroundColor: '#1a1a2e', borderRadius: 12,
    paddingVertical: 16, alignItems: 'center', marginTop: 16,
  },
  applyText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
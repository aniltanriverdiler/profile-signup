import { View } from 'react-native';
import React, { forwardRef, useMemo } from 'react';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import MapView, { Marker } from 'react-native-maps';

const MapSheet = forwardRef<
  BottomSheet,
  {
    value: { long: number; lat: number };
    onChange: (Coordinate: { long: number; lat: number }) => void;
  }
>((props, ref) => {
  // Bottom Sheet height
  const snapPoints = useMemo(() => ['50%', '75%'], []);

  return (
    <BottomSheet index={-1} snapPoints={snapPoints} enablePanDownToClose={true} ref={ref}>
      <BottomSheetView style={{ flex: 1 }}>
        <View className="h-[600px] w-full">
          <MapView
            initialRegion={{
              latitude: 37.78825,
              longitude: -122.4324,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
            onPress={(e) => {
              const coordinates = e.nativeEvent.coordinate;
              props.onChange({ lat: coordinates.latitude, long: coordinates.longitude });
            }}
            style={{
              flex: 1,
            }}>
            {/* Show Marker if coordinates are not 0 */}
            {props.value.lat !== 0 && props.value.long !== 0 && (
              <Marker
                coordinate={{
                  latitude: props.value.lat,
                  longitude: props.value.long,
                }}
              />
            )}
          </MapView>
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
});

export default MapSheet;

 import React from 'react';
import { View } from 'react-native';
import MyNewComponent from '../../components/newcomponents'; // Adjust path as needed
import Priceprediction from '../../components/pricepredic';
export default function ExploreScreen() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Priceprediction />
      {/* Other content */}
    </View>
  );
}
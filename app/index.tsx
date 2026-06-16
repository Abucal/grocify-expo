import { Link } from "expo-router";
import { Text, View } from "react-native";
import {Image} from 'expo-image';

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Image source={require('@/assets/images/icon.png')}
      style={{width: 200, height: 200}}
      />
    </View>
  );
}

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView>
    <View style={{ flexDirection: "row" }}>
      <Image
        style={{
          width: 100,
          height: 100,
          borderRadius: 50,
          margin: 50
        }}
        source={{uri: "https://i.pinimg.com/736x/a1/28/22/a128221727bf0be669c14595006b3213.jpg"
        }} />

      <View>
        <Text style={{fontSize:20, fontWeight:700, marginTop:30, color: "#1c56f9" }}>Reaper love cat</Text>

        <View style={{ flexDirection: "row", gap: 16 }}>
          <View style={{ alignItems: "center" }}>
            <Text>89</Text>
            <Text>Post</Text>
          </View>

          <View style={{ alignItems: "center" }}>
            <Text>11k</Text>
            <Text>Followers</Text>
          </View>

          <View style={{ alignItems: "center" }}>
            <Text>2</Text>
            <Text>Following</Text>
          </View>

          <View style={{ alignItems:"flex-start"}}>
            <Text></Text>
            <Text></Text>
          </View>

        </View>

      </View>
      
</View>
      <ScrollView horizontal={true} contentContainerStyle={{
        gap: 15
      }} showsHorizontalScrollIndicator={false}>
        <View>
          <Image source={require('./assets/download (1).jpeg')} style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 3, borderColor: "lightgray" }} />
          <Text>Hightlight 1</Text>
        </View>

        <View>
          <Image source={require('./assets/download.jpeg')} style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 4, borderColor: "lightgray" }} />
          <Text>Hightlight 1</Text>
        </View>

        <View>
          <Image source={require('./assets/download (2).jpeg')} style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 4, borderColor: "lightgray" }} />
          <Text>Hightlight 1</Text>
        </View>

        <View>
          <Image source={require('./assets/images.jpeg')} style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 4, borderColor: "lightgray" }} />
          <Text>Hightlight 1</Text>
        </View>

        <View>
          <Image source={require('./assets/Lore.png')} style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 4, borderColor: "lightgray" }} />
          <Text>Hightlight 1</Text>
        </View>

      </ScrollView>

      <View style={{ flexDirection:"row", flexWrap:"wrap", gap:5, marginTop:20 }}>
        <Image style={{ width: "32%", height: 200 }} source={require('./assets/images (1).jpeg')} />
        <Image style={{ width: "32%", height: 200 }} source={require('./assets/images (2).jpeg')} />
        <Image style={{ width: "32%", height: 200 }} source={require('./assets/images (3).jpeg')} />
        <Image style={{ width: "32%", height: 200 }} source={require('./assets/images (4).jpeg')} />
        <Image style={{ width: "32%", height: 200 }} source={require('./assets/images (5).jpeg')} />
        <Image style={{ width: "32%", height: 200 }} source={require('./assets/images (6).jpeg')} />
        <Image style={{ width: "32%", height: 200 }} source={require('./assets/images (7).jpeg')} />
        <Image style={{ width: "32%", height: 200 }} source={require('./assets/images (8).jpeg')} />
        <Image style={{ width: "32%", height: 200 }} source={require('./assets/images (9).jpeg')} />
      </View>

    </ScrollView>
    
  );
}

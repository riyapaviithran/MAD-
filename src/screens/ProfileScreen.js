import React from 'react';
import { View, Text, Image } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={{ flex:1, alignItems:'center', marginTop:50 }}>
      <Image
        source={{ uri: 'https://picsum.photos/200' }}
        style={{ width:100, height:100, borderRadius:50 }}
      />
      <Text style={{ fontSize:20, marginTop:10 }}>Riya</Text>
      <Text>Posts: 10 | Followers: 200</Text>
    </View>
  );
}
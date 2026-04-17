import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';

const posts = [
  { id: '1', user: 'Riya', image: 'https://picsum.photos/300' },
  { id: '2', user: 'John', image: 'https://picsum.photos/301' }
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex:1 }}>
      <FlatList
        data={posts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ margin:10 }}>
            <Text>{item.user}</Text>
            <Image source={{ uri: item.image }} style={{ height:200 }} />
          </View>
        )}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate('Post')}
        style={{ position:'absolute', bottom:20, right:20 }}>
        <Text style={{ fontSize:30 }}>➕</Text>
      </TouchableOpacity>
    </View>
  );
}
<TouchableOpacity onPress={() => navigation.navigate('Profile')}>
  <Text>Go to Profile</Text>
</TouchableOpacity>
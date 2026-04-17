import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';

export default function PostScreen({ navigation }) {
  const [caption, setCaption] = useState('');

  return (
    <View style={{ flex:1, padding:20 }}>
      <TextInput
        placeholder="Write a caption..."
        value={caption}
        onChangeText={setCaption}
        style={{ borderWidth:1, padding:10, marginBottom:20 }}
      />

      <Button
        title="Post"
        onPress={() => {
          Alert.alert('Posted!');
          navigation.goBack();
        }}
      />
    </View>
  );
}
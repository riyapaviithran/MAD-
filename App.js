import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, FlatList, Image, ScrollView
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [likes, setLikes] = useState({});

  const toggleLike = (id) => {
    setLikes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const posts = [
    { id: '1', user: 'Riya', image: 'https://picsum.photos/400' },
    { id: '2', user: 'John', image: 'https://picsum.photos/401' }
  ];

  const stories = [
    { id: '1', user: 'You', image: 'https://picsum.photos/100' },
    { id: '2', user: 'Anna', image: 'https://picsum.photos/101' },
    { id: '3', user: 'Sam', image: 'https://picsum.photos/102' }
  ];

  // 🔐 LOGIN SCREEN
  if (screen === 'login') {
    return (
      <View style={styles.container}>
        <Text style={styles.logo}>InstaLite</Text>

        <TextInput placeholder="Email" style={styles.input} />
        <TextInput placeholder="Password" style={styles.input} secureTextEntry />

        <TouchableOpacity style={styles.button} onPress={() => setScreen('home')}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 👤 PROFILE SCREEN
  if (screen === 'profile') {
    return (
      <View style={styles.container}>
        <Image
          source={{ uri: 'https://picsum.photos/200' }}
          style={styles.profileImg}
        />
        <Text style={styles.username}>Riya</Text>
        <Text>Posts: 10 | Followers: 200</Text>

        <TouchableOpacity onPress={() => setScreen('home')}>
          <Text style={{ marginTop:20 }}>⬅ Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 📸 POST SCREEN
  if (screen === 'post') {
    return (
      <View style={styles.container}>
        <TextInput
          placeholder="Write a caption..."
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={() => setScreen('home')}>
          <Text style={styles.btnText}>Post</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 🏠 HOME SCREEN (MAIN UI)
  return (
    <View style={styles.homeContainer}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>InstaLite</Text>
        <TouchableOpacity onPress={() => setScreen('profile')}>
          <Text style={{ fontSize: 22 }}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Stories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.stories}>
        {stories.map(item => (
          <View key={item.id} style={styles.story}>
            <Image source={{ uri: item.image }} style={styles.storyImg} />
            <Text>{item.user}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Posts */}
      <FlatList
        data={posts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.post}>
            <Text style={styles.username}>{item.user}</Text>

            <Image source={{ uri: item.image }} style={styles.postImg} />

            <View style={styles.actions}>
              <TouchableOpacity onPress={() => toggleLike(item.id)}>
                <Text style={styles.icon}>
                  {likes[item.id] ? '❤️' : '🤍'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.icon}>💬</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Add Button */}
      <TouchableOpacity style={styles.addBtn} onPress={() => setScreen('post')}>
        <Text style={{ fontSize: 30, color: '#fff' }}>+</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:'center',
    padding:20,
    backgroundColor:'#fff'
  },

  homeContainer: {
    flex:1,
    backgroundColor:'#fff'
  },

  logo: {
    fontSize:28,
    fontWeight:'bold',
    textAlign:'center',
    marginBottom:20
  },

  input: {
    borderWidth:1,
    padding:12,
    borderRadius:10,
    marginBottom:15
  },

  button: {
    backgroundColor:'black',
    padding:15,
    borderRadius:10
  },

  btnText: {
    color:'#fff',
    textAlign:'center'
  },

  header: {
    flexDirection:'row',
    justifyContent:'space-between',
    padding:15
  },

  stories: {
    paddingLeft:10
  },

  story: {
    alignItems:'center',
    marginRight:15
  },

  storyImg: {
    width:60,
    height:60,
    borderRadius:30
  },

  post: {
    marginBottom:20
  },

  username: {
    margin:10,
    fontWeight:'bold'
  },

  postImg: {
    width:'100%',
    height:300
  },

  actions: {
    flexDirection:'row',
    padding:10
  },

  icon: {
    fontSize:24,
    marginRight:15
  },

  addBtn: {
    position:'absolute',
    bottom:20,
    right:20,
    backgroundColor:'black',
    width:60,
    height:60,
    borderRadius:30,
    justifyContent:'center',
    alignItems:'center'
  },

  profileImg: {
    width:120,
    height:120,
    borderRadius:60,
    alignSelf:'center'
  }
});
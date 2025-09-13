import React, {useState, useEffect} from 'react'
import {Text, View, ScrollView, FlatList, Item, StyleSheet} from 'react-native'
import Pending from './Pending'
import Completed from './Completed'

const Home = () => {
    const [data, setData] = useState([])
  
    useEffect (()=>{
      fetch("https://jsonplaceholder.typicode.com/todos?completed=false")
        .then((response) => response.json())
        .then((data) => setData(data));
    },[])
  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <View style = {styles.container}>
          <Text>{item.id}</Text>
          <Text>{item.title}</Text>
          <Text>{item.completed ? 'Completed' : 'Not Completed'}</Text>
        </View>
      )}
    />
  )
}

const styles = StyleSheet.create({
  container : {
    marginBottom : 10
  }
})

export default Home
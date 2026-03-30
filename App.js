import React, { useState } from 'react';
import { StyleSheet, View, FlatList, SafeAreaView } from 'react-native';
import { CheckBox, Input, Button, Text } from '@rneui/themed';

export default function App() {
  const [myTasks, setMyTasks] = useState([
    { key: '1', completed: false, description: 'Do my homework' },
    { key: '2', completed: true, description: 'Walk the dog' },
    { key: '3', completed: false, description: 'Wash the dishes' },
  ]);

  const [textValue, setTextValue] = useState('');

  const handleCheck = (itemKey) => {
    let updatedTasks = myTasks.map((task) => {
      if (task.key === itemKey) {
        return { 
          key: task.key, 
          completed: !task.completed, 
          description: task.description 
        };
      } else {
        return task;
      }
    });
    setMyTasks(updatedTasks);
  };

  const handleAdd = () => {
    let randomKey = Math.random().toString(); 
    
    let newTask = {
      key: randomKey,
      completed: false,
      description: textValue,
    };
    
    setMyTasks([...myTasks, newTask]);

    setTextValue(''); 
  };

  const renderItem = ({ item }) => {
    
    let taskStyle = {};
    if (item.completed === true) {
      taskStyle = { textDecorationLine: 'line-through', textDecorationStyle: 'solid' };
    }

    return (
      <CheckBox
        title={<Text style={taskStyle}>{item.description}</Text>}
        checked={item.completed}
        onPress={() => handleCheck(item.key)}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text h4>My Task List</Text>
      
      <FlatList
        data={myTasks}
        renderItem={renderItem}
      />

      <View>
        <Input
          placeholder="Type a new task here"
          value={textValue}
          onChangeText={(text) => setTextValue(text)} 
          onSubmitEditing={handleAdd} 
        />
        <Button 
          title="Add" 
          onPress={handleAdd} 
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40, 
    padding: 10,
  },
});
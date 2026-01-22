// CalculatorScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity,Switch,TextInput  } from 'react-native';

const CalculatorScreen = () => {
  const [input, setInput] = useState('');
  const [isGst, setIsGst] = useState(false);
  const [isDogeVisible, setDogeVisible] = useState(true);
  const [gstButtonColor, setGstButtonColor] = useState('#ccc');


  const toggleDogeVisibility = () => {
    setDogeVisible(!isDogeVisible);
  };
  const handlePress = (value) => {
    setInput((prevInput) => prevInput + value);
  };

  const handlePercentage = () => {
    try {
      const result = (eval(input) * 0.01).toString();
      setInput(result);
    } catch (error) {
      setInput('Error');
    }
  };

  const handleCalculate = () => {
    try {
        if(isGst){
            const splitArray = input.split(/([+\-*\/])/).filter(str => str !== '');
            const gst=splitArray[0] * (splitArray[2]/100);
            const total= splitArray[0]+splitArray[1]+gst;
            const result = (eval(total)).toString();
            setInput(result);
        }else{
            setInput(eval(input).toString());
        }
    } catch (error) {
      setInput('Error');
    }
  };

  const handleClear = () => {
    setInput('');
  };

  const handlePressGST = () => {
    if(isGst){
        setIsGst(false)
        setGstButtonColor('#ccc');

    }else{
        setIsGst(true)
        setGstButtonColor('#ff9f0a');

    }

  };

  return (
    <View style={styles.container}>
 <TextInput
        style={styles.input}
        value={input}
        showSoftInputOnFocus={false}
        onChangeText={(text) => setInput(text)}
        keyboardType="visible-password"
      />
      <View style={styles.row}>
        <TouchableOpacity onPress={handleClear} style={styles.buttonClear}>
          <Text style={styles.buttonTextClear}>AC</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePressGST(this)} style={[styles.buttonGst, { backgroundColor: gstButtonColor }]}>
          <Text style={styles.buttonTextClear}>GST</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePercentage('%')} style={styles.buttonClear}>
          <Text style={styles.buttonTextClear}>%</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('/')} style={styles.buttonOperator}>
          <Text style={styles.buttonText}>/</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity onPress={() => handlePress('7')} style={styles.button}>
          <Text style={styles.buttonText}>7</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('8')} style={styles.button}>
          <Text style={styles.buttonText}>8</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('9')} style={styles.button}>
          <Text style={styles.buttonText}>9</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('*')} style={styles.buttonOperator}>
          <Text style={styles.buttonText}>*</Text>
        </TouchableOpacity>

      </View>
      <View style={styles.row}>
        <TouchableOpacity onPress={() => handlePress('4')} style={styles.button}>
          <Text style={styles.buttonText}>4</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('5')} style={styles.button}>
          <Text style={styles.buttonText}>5</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('6')} style={styles.button}>
          <Text style={styles.buttonText}>6</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('-')} style={styles.buttonOperator}>
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>

      </View>
      <View style={styles.row}>
        <TouchableOpacity onPress={() => handlePress('1')} style={styles.button}>
          <Text style={styles.buttonText}>1</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('2')} style={styles.button}>
          <Text style={styles.buttonText}>2</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('3')} style={styles.button}>
          <Text style={styles.buttonText}>3</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handlePress('+')} style={styles.buttonOperator}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>


      </View>
      <View style={styles.row}>
        <TouchableOpacity onPress={() => handlePress('0')} style={styles.buttonZero}>
          <Text style={styles.buttonText}>0</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => handlePress('.')} style={styles.button}>
          <Text style={styles.buttonText}>.</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleCalculate} style={styles.buttonOperator}>
          <Text style={styles.buttonText}>=</Text>
        </TouchableOpacity>

      </View>

      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'flex-end',
    //padding: 10,
    
  },
  buttonTogle:{
    backgroundColor:"#ff9f0a",
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
 },
 buttonTogleText:{
    fontSize:20,
    textAlign:'center',
    color:'#fff'
 },
  input: {
    fontSize: 40,
    marginBottom: 20,
    marginTop: 80,
    color:'#ffffff',
    textAlign:'right'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    //padding: 10
  },
  button: {
    flex: 1,
    backgroundColor: '#333333',
    //color:'#000000',
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    borderRadius: 50,
    margin:5
  },
  buttonText: {
    fontSize: 30,
    color: '#ffffff',
  },
  buttonTextClear: {
    fontSize: 30,
    color: '#000',
  },
  buttonZero: {
    flex: 2,
    backgroundColor: '#333333',
    color:'#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    borderRadius: 50,
    margin:5
  },
  buttonOperator: {
    flex: 1,
    backgroundColor: '#ff9f0a',
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    borderRadius:50,
    margin:5
  },
  buttonClear: {
    flex: 1,
    backgroundColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    borderRadius: 50,
    margin:5,
    color:'#fff'
  },
  buttonGst: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    borderRadius: 50,
    margin:5,
    color:'#fff'
  },
  label: {
    marginLeft: 5,
    backgroundColor:'#ff9f0a',
    color:'#000000',
  },
  switch: {},

});

export default CalculatorScreen;

import React from 'react';
import { TextInput } from 'react-native';

import { styles } from './BatTextInputStyles';

interface BatTextInputPropst{
  pass:string;
}

export function BatTextInput(props:BatTextInputPropst) {
  return (
        <TextInput 
        style={styles.imputer}
        placeholder='pass'
        value={props.pass}
        />
  );
}
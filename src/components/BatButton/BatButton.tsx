import React, { useState } from "react";
import { Text, Pressable } from "react-native";
import { BatTextInput } from "../BatTextInput.tsx/BatTextInput";
import { styles } from "./BatButtonStyles";
import geratePass from "../../services/passwordServices";
import * as Clipboard from 'expo-clipboard';

export function BatButton() {
    const [pass, setPass] = useState('')

    function handleGenerateButton(){
        let generateToken = geratePass();
        setPass(generateToken)
    };

    function handleCopieButton(){
        Clipboard.setStringAsync(pass)
    }

  return (
    <>
      <BatTextInput pass={pass} />

      <Pressable
        style={styles.button}
        onPress={handleGenerateButton}
      >
        <Text style={styles.text}> GENERATE </Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={handleCopieButton}
      >
        <Text style={styles.text}>⚡️ COPY</Text>
      </Pressable>
    </>
  );
}

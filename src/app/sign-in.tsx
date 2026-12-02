import { useState } from "react";
import { TextInput, View } from "react-native";

const SignInScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 16,
      }}
    >
      <TextInput
        style={{
          width: "100%",
          height: 40,
          borderWidth: 2,
          borderColor: "#000",
          color: "#000",
          marginBottom: 20,
        }}
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={{
          width: "100%",
          height: 40,
          borderWidth: 2,
          borderColor: "#000",
          color: "#000",
        }}
        value={password}
        onChangeText={setPassword}
      />
    </View>
  );
};

export default SignInScreen;

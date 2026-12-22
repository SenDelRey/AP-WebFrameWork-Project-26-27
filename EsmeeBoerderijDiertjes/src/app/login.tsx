
import { AuthContext } from "@/Context/AuthContext";
import { useContext, useState } from "react";
import { Text, View, StyleSheet, Image, TextInput, Pressable, ImageBackground } from "react-native";

const LoginImage = () => {
  return (
    <Image
      source={require("@/assets/images/loginPicture.png")}
      style={styles.loginImage}
      resizeMode="cover"
    />
  );
}

const Login = () => {
  const { signIn, signUp } = useContext(AuthContext);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSignIn = async () => {
    setBusy(true);
    setError(await signIn(email, password));
    setBusy(false);
  };

  const onSignUp = async () => {
    setBusy(true);
    setError(await signUp(email, password));
    setBusy(false);
  };

  return (
    <ImageBackground
      source={require("@/assets/images/backgroundOne.png")}
      style={styles.screen}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <LoginImage />
        <Text style={styles.title}>Esmée's Boerderij Diertjes</Text>

        <View style={styles.formWrapper}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mailadres</Text>
            <TextInput
              style={styles.input}
              placeholder="naam@voorbeeld.be"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={(t) => setEmail(t)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Wachtwoord</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="********"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={(t) => setPassword(t)}
              />
              <Pressable onPress={() => setShowPassword((prev) => !prev)}>
                <Text style={styles.showText}>{showPassword ? "hide" : "show"}</Text>
              </Pressable>
            </View>

            <Pressable style={styles.forgotPasswordBttn}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </Pressable>
          </View>
        </View>

        <Pressable style={styles.loginBttn} onPress={onSignIn} disabled={busy}>
          <Text style={styles.loginBttnText}>Login</Text>
        </Pressable>

        <View style={styles.registerRow}>
          <Text>Nog geen account?</Text>
          <Pressable onPress={onSignUp} disabled={busy}>
            <Text style={styles.registerText}>Registreren</Text>
          </Pressable>
        </View>
        {error && <Text style={styles.error}>{error}</Text>}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F8F6",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 24,
    gap: 16,
  },
  loginImage: {
    width: 150,
    height: 150,
    borderRadius: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
  },
  formWrapper: {
    width: "100%",
    maxWidth: 320,
    gap: 14,
  },
  inputGroup: {
    width: "100%",
    alignItems: "flex-start",
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  input: {
    width: "100%",
    height: 44,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 12,
    textAlign: "left",
    backgroundColor: "#FFF",
  },
  passwordContainer: {
    width: "100%",
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "#FFF",
  },
  passwordInput: {
    flex: 1,
    height: "100%",
    textAlign: "left",
    paddingRight: 8,
  },
  showText: {
    color: "#6B7280",
    fontSize: 13,
    fontWeight: "500",
  },
  forgotPasswordBttn: {
    alignSelf: "flex-end",
    marginTop: 2,
  },
  forgotPasswordText: {
    fontSize: 13,
    color: "#4B5563",
    textDecorationLine: "underline",
  },
  loginBttn: {
    backgroundColor: "black",
    width: "100%",
    maxWidth: 320,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  loginBttnText: {
    color: "white",
    fontWeight: "600",
    textAlign: "center",
  },
  registerRow: {
    flexDirection: "row",
    gap: 5,
    marginTop: 4,
  },
  registerText: {
    fontWeight: "600",
    textDecorationLine: "underline",
  },
  error: {
    color: "red",
  },
});

export default Login;
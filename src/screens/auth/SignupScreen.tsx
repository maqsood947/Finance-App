import { StyleSheet, Text, View, KeyboardAvoidingView, TextInput, Pressable, Platform } from 'react-native'
import React, { useContext, useState } from 'react'

import Snackbar from 'react-native-snackbar'
import { AppwriteContext } from '../../contexts/AppwriteContext'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../Navigation/AuthStack';
import colors from '../../constants/colors';
import { Controller, useForm } from 'react-hook-form';
import Images from '../../constants/Images';
import { Image } from 'react-native';
import AppButton from '../../components/AppButton';

type SignupScreenProps = NativeStackScreenProps<AuthStackParamList, 'SignupScreen'>

type SignUpFormInputs = {
  name: string;
  repeatPassword: string;
  email: string;
  password: string;
};




const Signup = ({ navigation }: SignupScreenProps) => {
  const { appwrite, setIsLoggedIn } = useContext(AppwriteContext)

  const [error, setError] = useState<string>('')
  const [showPassword, setShowPassword] = useState(false);
  // const [name, setName] = useState<string>('')
  // const [email, setEmail] = useState<string>('')
  // const [password, setPassword] = useState<string>('')
  // const [repeatPassword, setRepeatPassword] = useState<string>('')



  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<SignUpFormInputs>();

  const onSubmit = (data: SignUpFormInputs) => {
    const { email, password, name } = data;

    const user = { email, password, name };

    appwrite
      .createAccount(user)
      .then((response: any) => {
        if (response) {
          setIsLoggedIn(true);
          Snackbar.show({
            text: 'Signup success',
            duration: Snackbar.LENGTH_SHORT,
          });
        }
      })
      .catch((e) => {
        console.log('Signup error:', e);
        setError(e.message);
      });
  };
  return (
    <View style={styles.container} >
      <Text style={styles.title}>
        Create Account      </Text>
      <View style={styles.formContainer}>
        <Controller
          control={control}
          name="name"
          rules={{
            required: 'Name is required',
            pattern: {
              value: /^[a-zA-Z\s]+$/,
              message: 'Name must contain only letters',
            }
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                placeholder="John Doe"
                style={styles.input}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                keyboardType="default"
                autoCapitalize="none"
              />
              {errors.email && <Text style={styles.error}>{errors.name?.message}</Text>}
            </>
          )}
        />

        {/* Email */}
        <Controller
          control={control}
          name="email"
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Invalid email address',
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <Text style={styles.inputLabel}>Username Or Email</Text>
              <TextInput
                placeholder="Email"
                style={styles.input}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}
            </>
          )}
        />

        {/* Password */}
        <Controller
          control={control}
          name="password"
          rules={{
            required: 'Password is required',
            minLength: {
              value: 6,
              message: 'Password must be at least 6 characters',
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <>


              <View style={styles.passwordContainer}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.passwordInput}>

                  <TextInput
                    placeholder="Password"
                    style={styles.input}
                    secureTextEntry={!showPassword}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                  <Pressable onPress={() => setShowPassword((prev) => !prev)}>
                    <Image
                      source={showPassword ? Images.eyeOff : Images.eye}
                      style={styles.eyeIcon}
                    />
                  </Pressable>
                </View>
              </View>
              {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}
            </>
          )}
        />
        {/* Repeat password */}
        <Controller
          control={control}
          name="repeatPassword"
          rules={{
            required: 'Repeat Password is required',
            validate: (value) =>
              value === getValues('password') || 'Passwords do not match',
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <>


              <View style={styles.passwordContainer}>
                <Text style={styles.inputLabel}>Confirm Password</Text>
                <View style={styles.passwordInput}>

                  <TextInput
                    placeholder="Confirm Password"
                    style={styles.input}
                    secureTextEntry={!showPassword}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                  <Pressable onPress={() => setShowPassword((prev) => !prev)}>
                    <Image
                      source={showPassword ? Images.eyeOff : Images.eye}
                      style={styles.eyeIcon}
                    />
                  </Pressable>
                </View>
              </View>
              {errors.repeatPassword && <Text style={styles.error}>{errors.repeatPassword.message}</Text>}
            </>
          )}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <View style={styles.btnContainer}>

          <AppButton btnText='Sign Up' onPress={handleSubmit(onSubmit)} />

          <Pressable
            onPress={() => navigation.navigate('LoginScreen')}
            style={styles.loginContainer}>
            <Text style={styles.haveAccountLabel}>
              Already have an account?{'  '}
              <Text style={styles.loginLabel}>Login</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background.primaryGreen,
    paddingTop: 90
  },
  formContainer: {
    paddingTop: 50,
    paddingHorizontal: 20,
    height: '100%',
    backgroundColor: colors.background.primaryWhite,
    width: '100%',
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },
  title: {
    color: colors.text.textPrimary,
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  error: {
    color: 'red',
    marginTop: 1,
    marginLeft: 10
  },

  input: {
    width: '100%',
    padding: 12,
    borderRadius: 25,
    backgroundColor: '#D5F7E9',
    marginBottom: 10,
  },

  errorText: {
    color: 'red',
    alignSelf: 'center',
    marginTop: 10,
  },
  btn: {
    backgroundColor: '#ffffff',
    padding: 10,
    height: 45,

    alignSelf: 'center',
    borderRadius: 5,
    width: '80%',
    marginTop: 10,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 3,
  },
  btnText: {
    color: '#484848',
    alignSelf: 'center',
    fontWeight: 'bold',
    fontSize: 18,
  },
  loginContainer: {
    // marginTop: 10,
  },
  haveAccountLabel: {
    color: '#484848',
    alignSelf: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
  loginLabel: {
    color: '#1d9bf0',
  },
  inputLabel: {
    color: colors.text.textPrimary,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    marginLeft: 10
  },
  passwordContainer: {
    marginTop: 20,

  },
  passwordInput: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    position: 'relative',
  },
  eyeIcon: {
    position: 'absolute',
    height: 10,
    width: 20,
    right: 20,
    top: 18,
  },
  btnContainer: {

    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: 15,
  },
});

export default Signup
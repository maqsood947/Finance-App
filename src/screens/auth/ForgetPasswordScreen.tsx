import { Image, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import colors from '../../constants/colors'
import { Controller, useForm } from 'react-hook-form';
import AppButton from '../../components/AppButton';
import { Pressable } from 'react-native';
import Images from '../../constants/Images';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../Navigation/AuthStack';
import Ionicons from 'react-native-vector-icons/Ionicons';

type ForgetPasswordScreenProps = NativeStackScreenProps<
    AuthStackParamList,
    'ForgetPasswordScreen'
>;

type ForgetPasswordFormInputs = {
    email: string;
};

const ForgetPasswordScreen = ({ navigation }: ForgetPasswordScreenProps) => {


    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgetPasswordFormInputs>();

    const onSubmit = (data: ForgetPasswordFormInputs) => {
        console.log('Login Data:', data);
    }

    return (
        <View style={styles.container} >
            <Text style={styles.title}>
                Forgot Password
            </Text>
            <View style={styles.formContainer}>
                <Text style={styles.formTitle}>
                    Reset Password?
                </Text>
                <Text style={styles.description}>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga placeat quam earum voluptatibus explicabo temporibus?
                </Text>

                <View style={styles.inputContainer}>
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
                                <Text style={styles.inputLabel}>Enter Email Address</Text>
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
                </View>
                <View style={styles.btnContainer}>

                    <AppButton btnText='Next Step' onPress={handleSubmit(onSubmit)} />
                    <Pressable onPress={() => navigation.navigate('LoginScreen')} style={styles.backBtn}>
                        
                                  <Ionicons 
                                    name={"arrow-back-outline"} 
                                    size={22} 
                                    color={colors.text.textPrimary}
                                    style={{marginBottom:3}} 
                        
                                  />
                        <Text style={styles.backText}>back to Login</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}

export default ForgetPasswordScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background.primaryGreen,
        paddingTop: 90
    },
    formContainer: {
        paddingTop: 30,
        paddingHorizontal: 30,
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

    formTitle: {
        color: colors.text.textPrimary,
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    description: {
        color: colors.text.textPrimary,
        fontSize: 18,
    },
    input: {
        width: '100%',
        padding: 12,
        borderRadius: 25,
        backgroundColor: '#D5F7E9',
        marginBottom: 10,
    },

    error: {
        color: 'red',
        marginTop: 1,
        marginLeft: 10
    },
    inputLabel: {
        color: colors.text.textPrimary,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
        marginLeft: 10
    },
    socials: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        marginTop: 5,
        gap: 15,
    },
    socialsIcon: {
        height: 35,
        width: 35,
        resizeMode: 'contain',
    },

    signUp: {
        backgroundColor: '#D5F7E9',
        alignItems: 'center',
        justifyContent: 'center',
    },

    signUpContainer: {
    },
    btnContainer: {

        marginTop: 20,
        alignItems: 'center',
        justifyContent: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: 15,
    },
    inputContainer: {
        marginTop: 30
    },
    backBtn:{
        display: 'flex',
        flexDirection: 'row',
     marginTop: 10,
     gap: 10

    },
    backText:{
        color: colors.text.textPrimary,
        fontSize: 16,
        fontWeight: 'bold', 
    }
})
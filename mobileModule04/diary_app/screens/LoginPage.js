import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '@clerk/clerk-expo';

const LoginPage = ({ navigation }) => {
    const { isSignedIn, isLoaded } = useAuth();

    const handleLoginPress = () => {
        if (!isLoaded) return;

        if (isSignedIn) {
            navigation.navigate('MainTabs');
        } else {
            navigation.navigate('Auth');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Diary App</Text>
            <TouchableOpacity style={styles.loginButton} onPress={handleLoginPress}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#d1cdb3',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 15,
        marginBottom: 40,
        color: '#4b0082',
        fontFamily: 'serif',
    },
    loginButton: {
        backgroundColor: '#2e8b57',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 18,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        fontFamily: 'serif',
    },
});


export default LoginPage;
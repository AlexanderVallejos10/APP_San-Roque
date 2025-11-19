import {View, Text, Button, Alert} from 'react-native'
import {Link, router} from "expo-router";
import CustomInput from "@/componentes/EntradaPersonalizada";
import CustomButton from "@/componentes/BotonPersonalizado";
import {useState} from "react";
import {signIn} from "@/lib/appwrite";
import * as Sentry from '@sentry/react-native'

const SignIn = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({ email: '', password: '' });

    const submit = async () => {
        const { email, password } = form;

        if(!email || !password) return Alert.alert('Error', 'Por favor ingresa un correo y contraseña válidos.');

        setIsSubmitting(true)

        try {
            await signIn({ email, password });

            router.replace('/');
        } catch(error: any) {
            Alert.alert('Error', error.message);
            Sentry.captureEvent(error);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <View className="gap-10 bg-white rounded-lg p-5 mt-5">
            <CustomInput
                placeholder="Ingresa tu correo"
                value={form.email}
                onChangeText={(text) => setForm((prev) => ({ ...prev, email: text }))}
                label="Correo"
                keyboardType="email-address"
            />
            <CustomInput
                placeholder="Ingresa tu contraseña"
                value={form.password}
                onChangeText={(text) => setForm((prev) => ({ ...prev, password: text }))}
                label="Contraseña"
                secureTextEntry={true}
            />

            <CustomButton
                title="Iniciar sesión"
                isLoading={isSubmitting}
                onPress={submit}
            />

            <View className="flex justify-center mt-5 flex-row gap-2">
                <Text className="base-regular text-gray-100">
                    ¿No tienes cuenta?
                </Text>
                <Link href="/sign-up" className="base-bold text-primary">
                    Regístrate
                </Link>
            </View>
        </View>
    )
}

export default SignIn

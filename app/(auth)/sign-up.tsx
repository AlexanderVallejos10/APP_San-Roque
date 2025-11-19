import {View, Text, Button, Alert} from 'react-native'
import {Link, router} from "expo-router";
import CustomInput from "@/componentes/EntradaPersonalizada";
import CustomButton from "@/componentes/BotonPersonalizado";
import {useState} from "react";
import {createUser} from "@/lib/appwrite";

const SignUp = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', password: '' });

    const submit = async () => {
        const { name, email, password } = form;

        if(!name || !email || !password) return Alert.alert('Error', 'Por favor ingresa nombre, correo y contraseña válidos.');

        setIsSubmitting(true)

        try {
            await createUser({ email,  password,  name });

            router.replace('/');
        } catch(error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <View className="gap-10 bg-white rounded-lg p-5 mt-5">
            <CustomInput
                placeholder="Ingresa tu nombre completo"
                value={form.name}
                onChangeText={(text) => setForm((prev) => ({ ...prev, name: text }))}
                label="Nombre completo"
            />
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
                title="Registrarse"
                isLoading={isSubmitting}
                onPress={submit}
            />

            <View className="flex justify-center mt-5 flex-row gap-2">
                <Text className="base-regular text-gray-100">
                    ¿Ya tienes una cuenta?
                </Text>
                <Link href="/sign-in" className="base-bold text-primary">
                    Inicia sesión
                </Link>
            </View>
        </View>
    )
}

export default SignUp

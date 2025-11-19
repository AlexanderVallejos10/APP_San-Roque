import {View, Text, FlatList} from 'react-native'
import {SafeAreaView} from "react-native-safe-area-context";
import {useCartStore} from "@/tienda/carrito.tienda";
import CustomHeader from "@/componentes/EncabezadoPersonalizado";
import cn from "clsx";
import CustomButton from "@/componentes/BotonPersonalizado";
import CartItem from "@/componentes/ItemCarrito";

// Local props definition to avoid missing-global-type issues
interface PaymentInfoStripeProps {
    label: string;
    value: string;
    labelStyle?: string;
    valueStyle?: string;
}

const PaymentInfoStripe = ({ label,  value,  labelStyle,  valueStyle, }: PaymentInfoStripeProps) => (
    <View className="flex-between flex-row my-1">
        <Text className={cn("paragraph-medium text-gray-200", labelStyle)}>
            {label}
        </Text>
        <Text className={cn("paragraph-bold text-dark-100", valueStyle)}>
            {value}
        </Text>
    </View>
);
const HeaderComponent = () => <CustomHeader title="Tu Carrito" />;
const EmptyComponent = () => <Text>Carrito vacío</Text>;

const FooterComponent = () => {
    const { getTotalItems, getTotalPrice } = useCartStore();
    const totalItems = getTotalItems();
    const totalPrice = getTotalPrice();

    if (totalItems <= 0) return null;

    return (
        <View className="gap-5">
            <View className="mt-6 border border-gray-200 p-5 rounded-2xl">
                <Text className="h3-bold text-dark-100 mb-5">Resumen de Pago</Text>

                <PaymentInfoStripe label={`Total de artículos (${totalItems})`} value={`$${totalPrice.toFixed(2)}`} />
                <PaymentInfoStripe label={`Costo de entrega`} value={`$5.00`} />
                <PaymentInfoStripe label={`Descuento`} value={`- $0.50`} valueStyle="!text-success" />
                <View className="border-t border-gray-300 my-2" />
                <PaymentInfoStripe
                    label={`Total`}
                    value={`$${(totalPrice + 5 - 0.5).toFixed(2)}`}
                    labelStyle="base-bold !text-dark-100"
                    valueStyle="base-bold !text-dark-100 !text-right"
                />
            </View>

            <CustomButton title="Ordenar ahora" />
        </View>
    );
};

const Cart = () => {
    const { items } = useCartStore();

    return (
        <SafeAreaView className="bg-white h-full">
            <FlatList
                data={items}
                renderItem={({ item }) => <CartItem item={item} />}
                keyExtractor={(item) => item.id}
                contentContainerClassName="pb-28 px-5 pt-5"
                ListHeaderComponent={HeaderComponent}
                ListEmptyComponent={EmptyComponent}
                ListFooterComponent={FooterComponent}
            />
        </SafeAreaView>
    )
}

export default Cart

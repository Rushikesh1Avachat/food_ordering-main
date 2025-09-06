import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function RateLimitPage() {
    return (
        <View className="flex-1 items-center justify-center bg-white p-6">
            <Text className="text-xl font-bold text-red-500 mb-4">Too Many Requests</Text>
            <Text className="text-center text-gray-600 mb-6">
                You’ve hit the rate limit. Please try again in a few minutes.
            </Text>

            <TouchableOpacity
                className="bg-primary px-6 py-3 rounded-2xl"
                onPress={() => router.replace("/")}
            >
                <Text className="text-white font-semibold">Go Home</Text>
            </TouchableOpacity>
        </View>
    );
}

import { View, Text, FlatList, TouchableOpacity, Platform } from "react-native";
import { Category } from "@/type";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import cn from "clsx";

// ✅ unified type for FlatList items
interface FilterItem {
    $id: string;
    name: string;
}

const Filter = ({ categories }: { categories: Category[] }) => {
    const searchParams = useLocalSearchParams<{ category?: string }>();
    const [active, setActive] = useState(searchParams.category || "all");

    const handlePress = (id: string) => {
        setActive(id);

        if (id === "all") router.setParams({ category: undefined });
        else router.setParams({ category: id });
    };

    // ✅ map categories to unified type
    const filterData: FilterItem[] = [
        { $id: "all", name: "All" },
        ...categories.map((c) => ({ $id: c.$id, name: c.name })),
    ];

    return (
        <FlatList
            data={filterData}
            keyExtractor={(item) => item.$id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="gap-x-2 pb-3"
            renderItem={({ item }) => (
                <TouchableOpacity
                    className={cn(
                        "filter",
                        active === item.$id ? "bg-amber-500" : "bg-white"
                    )}
                    style={
                        Platform.OS === "android"
                            ? { elevation: 5, shadowColor: "#878787" }
                            : {}
                    }
                    onPress={() => handlePress(item.$id)}
                >
                    <Text
                        className={cn(
                            "body-medium",
                            active === item.$id ? "text-white" : "text-gray-200"
                        )}
                    >
                        {item.name}
                    </Text>
                </TouchableOpacity>
            )}
        />
    );
};

export default Filter;





import { SafeAreaView } from "react-native-safe-area-context";
import {
  FlatList,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
  ImageSourcePropType,
} from "react-native";
import cn from "clsx";

import { images, offers } from "@/constants";
import CartButton from "@/components/CartButton";



export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList<Offer>
        data={offers}
        contentContainerStyle={{ paddingBottom: 112, paddingHorizontal: 20 }}
        renderItem={({ item, index }) => {
          const isEven = index % 2 === 0;

          return (
            <Pressable
              className={cn(
                "offer-card",
                isEven ? "flex-row-reverse" : "flex-row"
              )}
              style={{ backgroundColor: item.color }}
              android_ripple={{ color: "#ffffff22" }}
            >
              <>
                <View className="h-full w-1/2">
                  <Image
                    source={item.image}
                    className="size-full"
                    resizeMode="contain"
                  />
                </View>

                <View
                  className={cn(
                    "offer-card__info",
                    isEven ? "pl-10" : "pr-10"
                  )}
                >
                  <Text className="h1-bold text-white leading-tight">
                    {item.title}
                  </Text>

                  <Image
                    source={images.arrowRight}
                    className="size-10"
                    resizeMode="contain"
                    tintColor="#ffffff"
                  />
                </View>
              </>
            </Pressable>
          );
        }}
        ListHeaderComponent={() => (
          <View className="flex-row justify-between items-center w-full my-5">
            <View>
              <Text className="small-bold text-primary">DELIVER TO</Text>
              <TouchableOpacity className="flex-row items-center gap-x-1 mt-0.5">
                <Text className="paragraph-bold text-dark-100">
                  Croatia
                </Text>
                <Image
                  source={images.arrowDown}
                  className="size-3"
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
            <CartButton />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

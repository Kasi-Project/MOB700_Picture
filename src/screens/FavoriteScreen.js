import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from "react-native";
import PhotoCard from "../components/PhotoCard";
import { colors } from "../theme";
import { PHOTO } from "../data";
    export default function FavoriteScreen ({onToggle , favorite}) {

    const favPhotos = PHOTO.filter((p) => favorite.includes(p.id))

    if (favPhotos.length === 0) {
        return (
                <View style={styles.emtyp}>
                    <Text style={styles.emptyText}>ยังไม่มีรูปที่ถูกใจ</Text>
                    <Text style={styles.emptyHint}>กดหัวใจในแท็ป Gallery ก่อน</Text>
                </View>
        )
    }
    return (
        <View>
            <FlatList
                data={favPhotos}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => {
                    return (
                        <PhotoCard
                            photo={item}
                            onToggle={onToggle}
                            isFav={favorite.includes(item.id)} 
                        />
                    )
                }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    list: { padding: 14 },
    row: { justifyContent: 'space-between' },
    empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
    emptyText: { color: colors.text, fontSize: 18, fontWeight: '700', textAlign: 'center' },
    emptyHint: { color: colors.muted, fontSize: 15, marginTop: 6, textAlign: 'center'}
})


import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity } from 'react-native';
import { PHOTO } from '../data';//เอาที่ตั้งชื่อมา
import { colors } from '../theme';//เอาที่ตั้งชื่อมา
import PhotoCard from '../components/PhotoCard';

export default function GalleryScreen({ onToggle, favorite }) {
    return (
        <View>
            <ExpoStatusBar style='light' />
            <FlatList
                data={PHOTO}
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

                        // <View style={styles.card}>
                        //     <Image style={styles.image} source={{ uri: item.uri }} />
                        //     <View style={styles.footer}>
                        //         <Text style={styles.title}>{item.title}</Text>
                        //         <TouchableOpacity >
                        //             <Text style={styles.heart}> {'\u2665'} </Text>
                        //         </TouchableOpacity>
                        //     </View>
                        // </View> ย้่ายไปใน PhotoCard
                    )
                }}
            />
        </View>
    );
} const styles = StyleSheet.create({
    list: {
        padding: 14
    },
    row: {
        justifyContent: 'space-between'
    },
    card: {
        width: '48%',
        marginBottom: 14,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12, overflow: 'hidden'
    },
    image: {
        width: '100%',
        aspectRatio: 1
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingVertical: 8
    },
    title: {
        flex: 1,
        color: colors.text,
        fontSize: 14,
        marginRight: 8
    },
    heart: {
        fontSize: 24,
        color: colors.muted
    },
    heartOn: {
        color: colors.heart
    }
});


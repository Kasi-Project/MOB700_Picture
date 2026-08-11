import { StyleSheet, View, Image, TouchableOpacity, Text } from 'react-native'
import { colors } from '../theme';

const PhotoCard = ({ photo, onToggle, isFav }) => {

    return (
        <View style={styles.card}>
            <Image style={styles.image} source={{ uri: photo.uri }} />
            <View style={styles.footer}>
                <Text style={styles.title}>{photo.title}</Text>
                <TouchableOpacity onPress={() => onToggle(photo.id)}>
                    <Text
                        style={[
                            styles.heart,
                            isFav && styles.heartOn
                        ]}
                    >
                        {isFav ? '\u2665' : '\u2661'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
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

export default PhotoCard
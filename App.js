  import { StatusBar as ExpoStatusBar  } from 'expo-status-bar';
  import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity} from 'react-native';
  import { PHOTO } from './src/data';
  import { colors, TOP_INSET} from './src/theme';
  import GalleryScreen from './src/screens/GalleryScreen';
  import FavoriteScreen from './src/screens/FavoriteScreen';
  import PhotoCard from './src/components/PhotoCard';
  import { useState } from 'react';
  
  export default function App() {

  const [tab, setTab] = useState('gallery');
  const [favorite, setFavorite] = useState([]);

  const toggleFavorite = (id) => {
    setFavorite((prev) =>                   //แปลว่า
      prev.includes(id)                   
        ? prev.filter((x) => x !== id)     //ถ้ามี id อยู่แล้ว ลบออก
        : [...prev, id]);                  //ถ้ายังไม่มี เพิ่มเข้าไป
    console.log(favorite);                 //filter คือ เลือกสิ่งที่ต้องการเก็บไว้
  }
const TabButton = ({ label, pressing, active }) => {
  return (
    <TouchableOpacity style={styles.tab} onPress={pressing}>
      <Text style={[styles.tabText, active && styles.tabActive]}>{label}</Text>
    </TouchableOpacity>
  );
}
    return (
      <View style={styles.root}>
        <ExpoStatusBar style='light' />
        <View style={[styles.header,{paddingTop: TOP_INSET+10}]}>
          <Text style={styles.title}>{tab==='gallery'?'แกเลอรี่':'รูปที่ถูกใจ'}</Text>
        </View>
        <View style={styles.body}>
          {tab ==='gallery'?
          <GalleryScreen onToggle={toggleFavorite} favorite={favorite}/>:
        <FavoriteScreen onToggle={toggleFavorite} favorite={favorite}/> }
        </View>
        <View style ={styles.tabbar}>
          <TabButton 
            label='gallery'
            pressing={()=>setTab('gallery')}
            active={tab === 'gallery'}/>
          <TabButton
            label={`Favorite(${favorite.length})`} 
            pressing={()=>setTab('favorite')}
            active={tab==='favorite'}/>

        </View>
      </View>
    );
  }

  
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface
  },
  title: {
    color: colors.cyan,
    fontSize: 22,
    fontWeight: '700'
  },
  body: {
    flex: 1
  },
  tabbar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center'
  },
  tabText: {
    color: colors.muted,
    fontSize: 16,
    fontWeight: '600'
  },
  tabActive: {
    color: colors.cyan
  }
});
import { Platform,StatusBar } from "react-native";
export const colors = {
    surface: '#b4d5a6',
    bg : 'rgb(241, 232, 232)',
    border : '#000000',
    text: '#070606',
    muted: '#e2a1a9',
    cyan: '#000000',
    beart: '#f77ba1',
}

export const TOP_INSET = Platform.OS ==='android' ? StatusBar.currentHeight || 0 : 44;      

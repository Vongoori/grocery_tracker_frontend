import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export const useImagePicker = () => {
  
  const pickImage = async (onSelect) => {
    // Request library permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'We need access to your gallery to upload images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
    //   allowsEditing: true, // Crops to square/ratio
      aspect: [16, 9],
      quality: 1, // Highest quality
    });

    if (!result.canceled) {
      onSelect(result.assets[0].uri);
    }
  };

   const takePhoto = async (onSelect) => {
    // Request camera permissions
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'We need camera access to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
    //   allowsEditing: true,
      aspect: [18, 9],
      quality: 1,
    });

    if (!result.canceled) {
      onSelect(result.assets[0].uri);
    }
  };

  return { pickImage, takePhoto };
};
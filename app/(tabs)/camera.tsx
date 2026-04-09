import React, { useEffect, useState } from 'react';
import { View, Text, Button, Image, StyleSheet, Pressable, Alert, Platform, ActionSheetIOS } from 'react-native';
import {useImagePicker} from '../../components/useImagePicker';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import {
  uploadReceiptApi,
  getReceiptStatus,
} from "../../api/receiptApi";

export default function Camera() {
    const [imageUri, setImageUri] = useState(null);
    const { pickImage, takePhoto } = useImagePicker();
    const[status, setStatus] = useState(null);
    const[receiptId, setReceiptId] = useState(0);
    const handleImageSelection = async (uri) => {
        setImageUri(uri);
       const resp =  await uploadReceiptApi(uri);
        setStatus(resp.status);
        setReceiptId(resp.receiptId);
        console.log("Status:", resp.status);
    };

    useEffect(() => {
    if (receiptId === 0) return;

        const interval = setInterval(async () => {
            const resp = await getReceiptStatus(receiptId);
            setStatus(resp.status);

            if (resp.status === "completed") {
            clearInterval(interval);
            }
        }, 3000); // poll every 3 sec

    return () => clearInterval(interval);
    }, [receiptId]);

    return (
        <>
        <View style={styles.container}>
            <Text style={styles.title}>Add Receipt</Text>
            <Text style={styles.text}>upload and track receipt data</Text>
            <View style={styles.content}>
                <View style={styles.rc_count}>
                    <Icon name='file-outline' color='white' size={32} />
                    <View>
                        <Text>Receipts Tracked</Text>
                        <Text>receipts uploaded</Text>
                    </View>
                    <Text>0</Text>
                </View>
                <View style={styles.upload_card}>
                    <Pressable style={styles.button} onPress={() => takePhoto(handleImageSelection)}>
                        <Icon name='camera' color='white' size={32} />
                        <Text>Take Photo</Text>
                    </Pressable>
                    <Pressable style={styles.button} onPress={() => pickImage(handleImageSelection)}>
                        <Icon name='image' color='white' size={32} />
                        <Text>Photos</Text>
                    </Pressable>
                </View>
                
            </View>
              
        </View>
        {imageUri &&<View style={styles.container_prev}>
             <Image source={{ uri: imageUri }} style={styles.preview} />
             {status && <Text>Status: {status}</Text>}
        </View>}
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fbfbfb',
        padding: 20,
        flex: 1,
        flexDirection: 'column',
        // justifyContent: 'center',
    },
    container_prev: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    preview: { width: 200, height: 200, borderRadius: 10, marginBottom: 20 },
    content: {
        flex: 1,
        justifyContent: 'space-between',
    },
    upload_card: {
        // flexDirection: 'row',
        marginTop: 15,
        marginBottom: 15,
        backgroundColor: '#cececebf',
        height: 150,
        borderRadius: 16,
        // flex:1,
        justifyContent: 'space-around',
        // alignItems: 'center'
    },
    rc_count: {
        flexDirection: 'row',
        marginTop: 15,
        marginBottom: 15,
        backgroundColor: '#53b175bf',
        height: 100,
        borderRadius: 16,
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold'
    },
    text: {
        color: '#000000',
    },
    button: {
        // margin:20,
        // fontSize: 20,
        // textDecorationLine: 'underline',
        // color: '#53b175bf',
        borderRadius: 8,
        height: 50,
        // flex:1,
        margin: 10,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        backgroundColor: '#53b175bf'

    },
    overlay: {
        position: 'absolute',
        bottom: 50,
        left: 0,
        right: 0,
        alignItems: 'center',
    }
});
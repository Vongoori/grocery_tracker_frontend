import React from 'react';
import { StyleSheet, Text, View, Button, Modal } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

const BarcodeScanner = ({ visible, onClose, onScan }) => {
  const [permission, requestPermission] = useCameraPermissions();

  // If the modal isn't visible, don't render anything
  if (!visible) return null;

  // Handle Permission states
  if (!permission) return null; // Still loading

  if (!permission.granted) {
    return (
      <Modal animationType="slide" visible={visible}>
        <View style={styles.center}>
          <Text style={styles.text}>Camera permission is required to scan barcodes.</Text>
          <Button title="Grant Permission" onPress={requestPermission} />
          <Button title="Close" color="red" onPress={onClose} />
        </View>
      </Modal>
    );
  }

  const handleBarCodeScanned = ({ type, data }) => {
    // Pass the data back to the parent and close the scanner
    onScan(type, data);
    onClose();
  };

  return (
    <Modal animationType="slide" visible={visible} onRequestClose={onClose}>
      <View style={styles.container}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          onBarcodeScanned={handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["qr", "ean13", "code128"], // Add types as needed
          }}
        />
        
        {/* UI Overlay: Close button and scanning frame */}
        <View style={styles.overlay}>
          <View style={styles.scanArea} />
          <Button title="Cancel" color="white" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  text: { marginBottom: 20, textAlign: 'center' },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)'
  },
  scanArea: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: '#00FF00',
    backgroundColor: 'transparent',
    marginBottom: 40
  }
});

export default BarcodeScanner;
import { Text, View,Image, StyleSheet, FlatList, Pressable } from 'react-native';
import{useReceiptStore} from '../../store/receiptStore';
import React, { useEffect } from 'react';

export default function Receipt() {
  const receipts = useReceiptStore((state) => state.receipts);
  const fetchReceipts = useReceiptStore((state) => state.fetchReceipts);
  useEffect(() => {
    console.log("ReceiptScreen: Oceefect called");
    fetchReceipts();
  }, []);
  return (
    <View style={styles.container}>
      <FlatList style={styles.list}
        data={receipts}
        renderItem={({ item }) =>
          <Pressable
            onPress={() =>
              console.log("Item", { receiptId: item.id })
              // navigation.navigate("Item", { receiptId: item.id })
            }
          >
            <View key={item.id} style={styles.receipt}>
              <Image style={styles.imageHolder} source={{
                uri: 'http://localhost:5050/' + item.image_url,
              }} />
              <View style={styles.textarea}>
                <Text style={styles.title}>{item.store_name}</Text>
                <Text>Date {item.receipt_date.split("T")[0]}</Text>
                <Text style={styles.amount}>Amount £{item.total_amount}</Text>
                <Text >Status: £{item.status}</Text>
              </View>

            </View>
          </Pressable>}
        keyExtractor={item => item.id}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: '#eaeaea',
  },

  list: {
    paddingBottom: 24,
  },

  imageHolder: {
    padding: 6,
    borderRadius: 6,
    height: 80,
    width: 80
  },

  receipt: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    padding: 8,
    margin: 3,
    flexDirection: "row",
  },
  textarea: {
    padding: 6,
  },
  title: {
    fontWeight: 600,
    fontSize: 18,
  },
  amount: {
    fontWeight: 600,
    fontSize: 18,
  }
});

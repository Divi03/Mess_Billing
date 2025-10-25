// import { Item, useStore } from '@/utils/store';
// import MaterialIcons from '@expo/vector-icons/MaterialIcons';
// import React, { useState } from 'react';
// import { Alert, Button, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
// export default function ExploreScreen() {
//   const {
//     catalog,
//     addCatalogItem,
//     updateCatalogItem,
//     deleteCatalogItem,
//     clearAllMealsData,
//     clearAllData,
//   } = useStore();

//   const [newName, setNewName] = useState('');
//   const [newPrice, setNewPrice] = useState('');
//   const [editingItem, setEditingItem] = useState<Item | null>(null);

//   const onAddNewItem = async () => {
//     if (!newName.trim() || isNaN(Number(newPrice)) || Number(newPrice) <= 0) {
//       alert('Enter valid name and price');
//       return;
//     }
//     await addCatalogItem({
//       id: Date.now(),
//       name: newName.trim(),
//       price: Number(newPrice),
//     });
//     setNewName('');
//     setNewPrice('');
//   };

//   const onUpdateItem = async () => {
//     if (!editingItem) return;
//     if (!editingItem.name.trim() || editingItem.price <= 0) {
//       alert('Enter valid name and price');
//       return;
//     }
//     await updateCatalogItem(editingItem);
//     setEditingItem(null);
//   };

//   const onDeleteItem = async (id: number) => {
//     Alert.alert('Confirm Delete', 'Delete this catalog item?', [
//       { text: 'Cancel', style: 'cancel' },
//       {
//         text: 'Delete',
//         style: 'destructive',
//         onPress: () => deleteCatalogItem(id),
//       },
//     ]);
//   };

//   const renderItem = ({ item }: { item: Item }) => {
//     if (editingItem?.id === item.id) {
//       return (
//         <View style={{ marginVertical: 8 }}>
//           <TextInput
//             value={editingItem.name}
//             onChangeText={(name) => setEditingItem({ ...editingItem, name })}
//             placeholder="Name"
//             style={{ backgroundColor: '#333', color: 'white', padding: 8 }}
//           />
//           <TextInput
//             value={editingItem.price.toString()}
//             onChangeText={(price) =>
//               setEditingItem({ ...editingItem, price: Number(price) })
//             }
//             placeholder="Price"
//             keyboardType="numeric"
//             style={{ backgroundColor: '#333', color: 'white', padding: 8, marginTop: 4 }}
//           />
//           <Button title="Save" onPress={onUpdateItem} />
//           <Button title="Cancel" onPress={() => setEditingItem(null)} color="gray" />
//         </View>
//       );
//     }

//     return (
//       <TouchableOpacity
//         onPress={() => setEditingItem(item)}
//         style={{ padding: 12, backgroundColor: '#222', marginVertical: 4 }}
//       >
//         <Text style={{ color: 'white' }}>
//           {item.name} - ₹{item.price.toFixed(2)}
//         </Text>
//         <Button title="Delete" onPress={() => onDeleteItem(item.id)} color="red" />
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: '#121212', padding: 16 }}>
//       {/* <Text style={{ color: 'white', fontSize: 20, marginBottom: 12 }}>
//       <MaterialIcons name="restaurant-menu" size={24} color="white" />
//       Extra Items
//       </Text> */}
//       <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
//         <MaterialIcons name="restaurant-menu" size={24} color="white" style={{ marginRight: 8 }} />
//         <Text style={{ color: 'white', fontSize: 20 }}>
//           Extra Items
//         </Text>
//       </View>
//       <FlatList
//         data={catalog}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id.toString()}
//       />

//       <View style={{ marginTop: 16 }}>
//         <TextInput
//           placeholder="New Item Name"
//           placeholderTextColor="#888"
//           value={newName}
//           onChangeText={setNewName}
//           style={{ backgroundColor: '#333', color: 'white', padding: 8, marginBottom: 8 }}
//         />
//         <TextInput
//           placeholder="New Item Price"
//           placeholderTextColor="#888"
//           value={newPrice}
//           onChangeText={setNewPrice}
//           keyboardType="numeric"
//           style={{ backgroundColor: '#333', color: 'white', padding: 8, marginBottom: 8 }}
//         />
//         <Button title="Add New Item" onPress={onAddNewItem} color="#2e7d32" />
//       </View>

//       <View style={{ marginTop: 32 }}>
//         <Button
//           title="Clear All Meals Data"
//           color="#f39c12"
//           onPress={() => {
//             Alert.alert('Confirm', 'Clear all meals data?', [
//               { text: 'Cancel', style: 'cancel' },
//               {
//                 text: 'Yes',
//                 onPress: clearAllMealsData,
//                 style: 'destructive',
//               },
//             ]);
//           }}
//         />
//         <View style={{ height: 12 }} />
//         <Button
//           title="Clear All Data (Catalog + Meals)"
//           color="#e74c3c"
//           onPress={() => {
//             Alert.alert('Confirm', 'Clear ALL data including catalog?', [
//               { text: 'Cancel', style: 'cancel' },
//               {
//                 text: 'Yes',
//                 onPress: clearAllData,
//                 style: 'destructive',
//               },
//             ]);
//           }}
//         />
//       </View>
//     </View>
//   );
// }


import { useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { getFoodIcon } from '@/utils/getFoodIcon';
import { Item, useStore } from '@/utils/store';

const ADMIN_PIN = '1234';

export default function ExploreScreen() {
  const {
    catalog,
    addCatalogItem,
    updateCatalogItem,
    deleteCatalogItem,
    clearAllMealsData,
    clearAllData,
  } = useStore();

  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  // PIN modal state
  const [pinModalVisible, setPinModalVisible] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pendingAction, setPendingAction] = useState<null | 'clearMeals' | 'clearAll'>(null);

  // Add new catalog item
  const onAddNewItem = async () => {
    if (
      !newName.trim() ||
      isNaN(Number(newPrice)) ||
      Number(newPrice) <= 0
    ) {
      Alert.alert('Invalid', 'Enter valid name and price');
      return;
    }

    await addCatalogItem({
      id: Date.now(),
      name: newName.trim(),
      price: Number(newPrice),
    });

    setNewName('');
    setNewPrice('');
  };

  // Save edits to an existing item
  const onUpdateItem = async () => {
    if (!editingItem) return;

    if (!editingItem.name.trim() || editingItem.price <= 0) {
      Alert.alert('Invalid', 'Enter valid name and price');
      return;
    }

    await updateCatalogItem(editingItem);
    setEditingItem(null);
  };

  // Delete item with confirm
  const onDeleteItem = async (id: number) => {
    Alert.alert('Confirm Delete', 'Delete this catalog item?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteCatalogItem(id),
      },
    ]);
  };

  // Ask admin pin before destructive actions
  const askPinAndPerform = (action: 'clearMeals' | 'clearAll') => {
    setPendingAction(action);
    setPinInput('');
    setPinModalVisible(true);
  };

  const onConfirmPin = () => {
    if (pinInput === ADMIN_PIN) {
      setPinModalVisible(false);

      if (pendingAction === 'clearMeals') {
        clearAllMealsData();
      } else if (pendingAction === 'clearAll') {
        clearAllData();
      }

      setPendingAction(null);
      setPinInput('');
    } else {
      Alert.alert('Error', 'Incorrect PIN. Operation cannot be performed.');
      setPinInput('');
    }
  };

  // Renders each row of the catalog list
  const renderItem = ({ item }: { item: Item }) => {
    const icon = getFoodIcon(item.name);

    // Editing mode for THIS item
    if (editingItem?.id === item.id) {
      return (
        <View
          style={{
            padding: 12,
            backgroundColor: '#222',
            marginVertical: 4,
            borderRadius: 6,
          }}
        >
          <Text
            style={{
              color: '#2e7d32',
              fontWeight: '600',
              marginBottom: 6,
            }}
          >
            Editing {icon} {editingItem.name}
          </Text>

          <TextInput
            value={editingItem.name}
            onChangeText={(name) =>
              setEditingItem({ ...editingItem, name })
            }
            placeholder="Name"
            placeholderTextColor="#888"
            style={{
              backgroundColor: '#333',
              color: 'white',
              padding: 8,
              borderRadius: 4,
              marginBottom: 8,
            }}
          />

          <TextInput
            value={String(editingItem.price)}
            onChangeText={(price) =>
              setEditingItem({
                ...editingItem,
                price: Number(price),
              })
            }
            placeholder="Price"
            placeholderTextColor="#888"
            keyboardType="numeric"
            style={{
              backgroundColor: '#333',
              color: 'white',
              padding: 8,
              borderRadius: 4,
              marginBottom: 12,
            }}
          />

          <Button title="Save" onPress={onUpdateItem} color="#2e7d32" />
        </View>
      );
    }

    // Normal view row
    return (
      <TouchableOpacity
        onPress={() => setEditingItem(item)}
        style={{
          padding: 12,
          backgroundColor: '#222',
          marginVertical: 4,
          borderRadius: 6,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text style={{ color: 'white', fontSize: 16 }}>
          {icon} {item.name} - ₹{item.price.toFixed(2)}
        </Text>

        <Button
          title="Delete"
          onPress={() => onDeleteItem(item.id)}
          color="red"
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#121212', padding: 16 }}>
      {/* Heading */}
      <Text
        style={{
          color: 'white',
          fontSize: 20,
          fontWeight: '600',
          marginBottom: 12,
        }}
      >
        Extra Items
      </Text>

      {/* New item form */}
      <View
        style={{
          backgroundColor: '#222',
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <Text style={{ color: '#2e7d32', fontWeight: '600', marginBottom: 8 }}>
          Add New Item
        </Text>

        <TextInput
          value={newName}
          onChangeText={setNewName}
          placeholder="Item name (e.g. Tea, Veg Thali...)"
          placeholderTextColor="#888"
          style={{
            backgroundColor: '#333',
            color: 'white',
            padding: 8,
            borderRadius: 4,
            marginBottom: 8,
          }}
        />

        <TextInput
          value={newPrice}
          onChangeText={setNewPrice}
          placeholder="Price (₹)"
          placeholderTextColor="#888"
          keyboardType="numeric"
          style={{
            backgroundColor: '#333',
            color: 'white',
            padding: 8,
            borderRadius: 4,
            marginBottom: 12,
          }}
        />

        <Button title="Add" onPress={onAddNewItem} color="#2e7d32" />
      </View>

      {/* Catalog list */}
      <FlatList
        data={catalog}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />

      {/* Admin actions */}
      <View style={{ marginTop: 24, gap: 12 }}>
        <Button
          title="Clear ALL Meal Records (keep catalog)"
          color="#ffb300"
          onPress={() => askPinAndPerform('clearMeals')}
        />

        <Button
          title="Wipe Everything (catalog + meals)"
          color="#ff1744"
          onPress={() => askPinAndPerform('clearAll')}
        />
      </View>

      {/* PIN Modal */}
      <Modal
        visible={pinModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => {
          setPinModalVisible(false);
          setPinInput('');
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: '#000000aa',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <View
            style={{
              backgroundColor: '#333',
              padding: 20,
              borderRadius: 8,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                marginBottom: 12,
                color: 'white',
                textAlign: 'center',
              }}
            >
              Enter Admin PIN
            </Text>

            <TextInput
              value={pinInput}
              onChangeText={setPinInput}
              placeholder="****"
              placeholderTextColor="#888"
              secureTextEntry
              style={{
                backgroundColor: '#444',
                color: 'white',
                padding: 10,
                borderRadius: 6,
                marginBottom: 16,
                textAlign: 'center',
                letterSpacing: 4,
                fontSize: 18,
              }}
            />

            <Button
              title="Confirm"
              onPress={onConfirmPin}
              color="#2e7d32"
            />

            <View style={{ height: 12 }} />

            <Button
              title="Cancel"
              onPress={() => {
                setPinModalVisible(false);
                setPinInput('');
              }}
              color="gray"
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
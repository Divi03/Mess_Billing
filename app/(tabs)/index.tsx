import { useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Keyboard,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import Calendar from '@/components/Calendar';
import { getFoodIcon } from '@/utils/getFoodIcon';
import { DailyMealsData, Item, Meal, useStore } from '@/utils/store';

const MEALS: Meal[] = ['breakfast', 'lunch', 'snack', 'dinner'];

export default function HomeScreen() {
  const { catalog, dailyMealsData, addMealItem } = useStore();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedMeal, setSelectedMeal] = useState<Meal>('breakfast');
  const [selectedCatalogItemId, setSelectedCatalogItemId] = useState<number | null>(null);

  const [billModalVisible, setBillModalVisible] = useState(false);
  const [billModalData, setBillModalData] = useState<{
    date: string;
    meals: DailyMealsData[string] | null;
  }>({
    date: '',
    meals: null,
  });

  // Format date -> "YYYY-MM-DD"
  const formatDateKey = (date: Date) => {
    const y = date.getFullYear();
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const d = date.getDate().toString().padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const todayKey = formatDateKey(new Date());
  const dateKey = formatDateKey(currentDate);

  // Items already added for this meal on this date
  const mealItems: Item[] = selectedMeal
    ? dailyMealsData[dateKey]?.[selectedMeal] ?? []
    : [];

  // Monthly bill total (sum of all meals this month)
  const totalBillForMonth = useMemo(() => {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    let total = 0;

    for (const dateStr in dailyMealsData) {
      const date = new Date(dateStr);
      if (date >= monthStart && date <= monthEnd) {
        const meals = dailyMealsData[dateStr];
        for (const meal of MEALS) {
          const items = meals?.[meal] ?? [];
          total += items.reduce((sum, item) => sum + item.price, 0);
        }
      }
    }

    return total;
  }, [dailyMealsData]);

  // Add the selected catalog item to today's selected meal
  const addSelectedCatalogItemToMeal = async () => {
    if (!selectedMeal) return;

    if (selectedCatalogItemId === null) {
      Alert.alert('Select item', 'Please select an item from the catalog.');
      return;
    }

    const itemToAdd = catalog.find(
      (item) => item.id === selectedCatalogItemId
    );

    if (!itemToAdd) {
      Alert.alert('Invalid item', 'Selected item not found in catalog.');
      return;
    }

    try {
      await addMealItem(dateKey, selectedMeal, itemToAdd);
      setSelectedCatalogItemId(null); // reset selection
    } catch (e) {
      console.error('Failed to add meal item:', e);
      Alert.alert('Error', 'Failed to add item. Please try again.');
    }
  };

  // When user taps an older date in the calendar, open bill modal
  const handleShowBill = (date: Date) => {
    const pastDateKey = formatDateKey(date);
    const meals = dailyMealsData[pastDateKey] || null;

    if (!meals) {
      Alert.alert('No data', `No meal data for ${pastDateKey}`);
      return;
    }

    setBillModalData({ date: pastDateKey, meals });
    setBillModalVisible(true);
  };

  // Helper: total for a given meal's items
  const getMealTotal = (items: Item[]) =>
    items.reduce((sum, i) => sum + i.price, 0);

  // Catalog picker block (only shown if catalog has items)
  const CatalogPicker = () => {
    if (catalog.length === 0) return null;

    return (
      <View style={{ marginTop: 16 }}>
        <Text style={{ color: 'white', marginBottom: 8, fontWeight: '600' }}>
          Select item from catalog:
        </Text>

        {catalog.map((item) => {
          const icon = getFoodIcon(item.name);
          const isSelected = selectedCatalogItemId === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => setSelectedCatalogItemId(item.id)}
              style={{
                padding: 10,
                backgroundColor: isSelected ? '#2e7d32' : '#333',
                borderRadius: 6,
                marginBottom: 8,
              }}
            >
              <Text style={{ color: 'white', fontSize: 16 }}>
                {icon} {item.name} - ₹{item.price.toFixed(2)}
              </Text>
            </TouchableOpacity>
          );
        })}

        <Button
          title="Add to meal"
          onPress={addSelectedCatalogItemToMeal}
          color="#2e7d32"
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Total bill for current month */}
      <View style={styles.totalBillContainer}>
        <Text style={styles.totalBillText}>
          Total Bill This Month: ₹{totalBillForMonth.toFixed(2)}
        </Text>
      </View>

      {/* Calendar */}
      <Calendar
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
        onShowBill={handleShowBill}
      />

      {/* Meal tabs only for TODAY (breakfast / lunch / snack / dinner) */}
      {dateKey === todayKey && (
        <View style={styles.mealTabs}>
          {MEALS.map((meal) => (
            <TouchableOpacity
              key={meal}
              onPress={() => setSelectedMeal(meal)}
              style={[
                styles.mealTab,
                selectedMeal === meal && styles.mealTabSelected,
              ]}
            >
              <Text
                style={[
                  styles.mealTabText,
                  selectedMeal === meal && styles.mealTabTextSelected,
                ]}
              >
                {meal.charAt(0).toUpperCase() + meal.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Meal detail + Catalog Picker (today only, for selected meal) */}
      {selectedMeal && dateKey === todayKey && (
        <View style={styles.mealDetail}>
          <Text style={styles.mealTitle}>
            Add Items for{' '}
            {selectedMeal.charAt(0).toUpperCase() + selectedMeal.slice(1)}
          </Text>

          {/* Already added items */}
          {mealItems.length > 0 && (
            <View style={{ marginBottom: 12 }}>
              <Text style={{ color: '#2e7d32', fontWeight: '600' }}>
                Current Items:
              </Text>

              {mealItems.map((item: Item, index: number) => (
                <Text
                  key={`${item.id}-${index}`}
                  style={{ color: 'white', marginTop: 4 }}
                >
                  {getFoodIcon(item.name)} {item.name} - ₹
                  {item.price.toFixed(2)}
                </Text>
              ))}
            </View>
          )}

          {/* Catalog picker (choose + add) */}
          <CatalogPicker />
        </View>
      )}

      {/* Bill modal for past dates */}
      <Modal
        visible={billModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setBillModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.modalBackground}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>
                Bill for {billModalData.date}
              </Text>

              {billModalData.meals ? (
                <ScrollView>
                  {MEALS.map((meal) => {
                    const items = billModalData.meals?.[meal] ?? [];
                    if (items.length === 0) return null;

                    return (
                      <View key={meal} style={{ marginBottom: 12 }}>
                        <Text style={styles.modalMealTitle}>
                          {meal.charAt(0).toUpperCase() + meal.slice(1)} (
                          ₹ {getMealTotal(items).toFixed(2)})
                        </Text>

                        {items.map((item, idx) => (
                          <Text
                            key={`${item.id}-${idx}`}
                            style={styles.modalItemText}
                          >
                            {getFoodIcon(item.name)} {item.name} - ₹
                            {item.price.toFixed(2)}
                          </Text>
                        ))}
                      </View>
                    );
                  })}
                </ScrollView>
              ) : (
                <Text style={{ color: 'white' }}>No meals found.</Text>
              )}

              <View style={{ marginTop: 16 }}>
                <Button
                  title="Close"
                  onPress={() => setBillModalVisible(false)}
                  color="#2e7d32"
                />
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#121212',
    padding: 16,
    flex: 1,
  },
  totalBillContainer: {
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#2e7d32',
    marginBottom: 12,
  },
  totalBillText: {
    color: '#2e7d32',
    fontSize: 20,
    fontWeight: 'bold',
  },
  mealTabs: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  mealTab: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#222',
    marginHorizontal: 4,
    borderRadius: 6,
  },
  mealTabSelected: {
    backgroundColor: '#2e7d32',
  },
  mealTabText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
  },
  mealTabTextSelected: {
    color: 'white',
  },
  mealDetail: {
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 8,
  },
  mealTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginBottom: 8,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#333',
    padding: 20,
    borderRadius: 8,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: 'white',
    textAlign: 'center',
  },
  modalMealTitle: {
    fontWeight: '600',
    color: '#2e7d32',
    marginBottom: 4,
  },
  modalItemText: {
    color: 'white',
    marginLeft: 12,
    marginBottom: 4,
  },
});
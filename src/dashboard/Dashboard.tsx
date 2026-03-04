import React, { useLayoutEffect, useRef, useState } from 'react';
import { FlatList, RefreshControl, Image, Text, TouchableOpacity, View, StyleSheet, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UserType } from '../types/interfaces';
import getUsers from '../helpers/helpers';
import UserModal from '../components/ModalDetails';

const Dashboard = () => {
  const [users, setUsers] = useState<UserType[]>([])
  const [filteredUsers, setFilteredUsers] = useState<UserType[]>([])
  const [currentUser, setCurrentUser] = useState<UserType>({} as UserType)
  const [loading, setLoading] = useState<boolean>(false)
  const [visibleModal, setVisibleModal] = useState<boolean>(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  async function syncUsers() {
    const _users = await getUsers(setLoading)
    setUsers(() => _users)
    setFilteredUsers(() => _users)
  }

  useLayoutEffect(() => {
    syncUsers()
  }, [])

  function handleSearch(text: string) {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(() => {
      const nameQuery = text.toLowerCase().trim()

      const filterResult = users.filter(user =>
        user.name.first.toLowerCase().includes(nameQuery) ||
        user.name.last.toLowerCase().includes(nameQuery)
      )

      setFilteredUsers(filterResult)
    }, 300)
  }

  if (loading) {
    return (
      <ScrollView
        contentContainerStyle={{ flex: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => syncUsers()}
          />
        }
      >
        <Text style={styles.loadingAndEmpty}>Obteniendo usuarios</Text>
      </ScrollView>
    )
  }

  if (filteredUsers.length == 0)
    return (
      <ScrollView
        contentContainerStyle={{ flex: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => syncUsers()}
          />
        }
      >
        <Text style={styles.loadingAndEmpty}>No se encontraron registros</Text>
      </ScrollView >
    )

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={filteredUsers}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => syncUsers()}
          />
        }
        style={styles.flatlist}
        keyExtractor={item =>
          `${item.id.name}${item.id.value}${item.location.coordinates.latitude}${item.location.coordinates.longitude}`
        }
        ListHeaderComponent={
          <TextInput
            placeholder="Buscar usuario..."
            onChangeText={text => handleSearch(text)}
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userCard}
            onPress={() => {
              setCurrentUser(item)
              setVisibleModal(true)
            }}
          >
            <Image
              style={styles.userImage}
              source={{ uri: item.picture.thumbnail }}
            />
            <View style={styles.userData}>
              <Text>Nombre: {item.name.first} {item.name.last}</Text>
              <Text>Locación: {item.location.city} {item.location.country}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {Object.keys(currentUser).length != 0 && <UserModal
        user={currentUser}
        visible={visibleModal}
        setVisible={value => setVisibleModal(value)}
      />}
    </SafeAreaView>
  )
}

export default Dashboard

const styles = StyleSheet.create({
  userData: {
    justifyContent: 'space-around',
    marginLeft: '2%'
  },
  userImage: {
    width: 50,
    height: 50,
  },
  userCard: {
    borderWidth: 1,
    width: '100%',
    flexDirection: 'row',
    marginVertical: '1%',
    padding: '2%',
    borderRadius: 5
  },
  flatlist: {
    flex: 1,
    paddingHorizontal: '2%',
  },
  loadingAndEmpty: {
    flex: 1,
    alignSelf: 'center',
    verticalAlign: 'middle'
  }
})

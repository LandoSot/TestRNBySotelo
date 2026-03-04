import { Modal, View, Text, Image, TouchableOpacity, StyleSheet, } from 'react-native'
import { UserModalProps } from '../types/interfaces'

const UserModal = ({ user, visible, setVisible }: UserModalProps) => {
  return (
    <Modal
      visible={visible}
      transparent
      onRequestClose={() => setVisible(false)}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>

          <Image source={{ uri: user.picture.large }} style={styles.picture} />

          <Text style={styles.name}>
            {user.name.title} {user.name.first} {user.name.last}
          </Text>

          <View>
            <Text style={styles.detail}>Correo: {user.email}</Text>
            <Text style={styles.detail}>Teléfono: {user.phone}</Text>
            <Text style={styles.detail}>Locación: {user.location.city}, {user.location.country}</Text>
          </View>

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setVisible(false)}
          >
            <Text style={styles.closeText}>Cerrar</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: '10%',
    width: '85%',
    height: '45%',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  picture: {
    width: 150,
    height: 150,
    borderRadius: 60,
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  detail: {
    fontSize: 14,
    color: '#595959',
    textAlign: 'center',
  },
  closeButton: {
    marginTop: '5%',
    backgroundColor: '#303030',
    paddingHorizontal: '15%',
    paddingVertical: '5%',
    borderRadius: 10,
  },
  closeText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 15,
  },
})

export default UserModal
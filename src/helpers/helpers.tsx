import axios from 'axios';
import { SetBooleanState, UserType } from '../types/interfaces';

export async function getUsers(setLoading: SetBooleanState): Promise<UserType[]> {
  try {
    setLoading(true)
    const response = await axios.get('https://randomuser.me/api/?inc=location,name,picture,id,email,phone', {
      params: {
        results: 100,
      },
    });

    const users: UserType[] = response.data.results;
    console.log(`>> Se obtuvieron ${users.length} usuarios`);
    setLoading(false)

    return users;
    // return []
  } catch (error) {
    console.error('Error al obtener usuarios:', (error as Error).message);
    setLoading(false)
    return []
  }
};

export default getUsers;

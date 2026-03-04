import { Dispatch, SetStateAction } from 'react';

export type SetBooleanState = Dispatch<SetStateAction<boolean>>;

export interface UserModalProps {
  user: UserType
  visible: boolean
  setVisible: Dispatch<SetStateAction<boolean>>
}

export interface UserType {
  name: {
    first: string
    last: string
    title: string
  },
  location: {
    street: {
      number: number
      name: string
    },
    city: string
    state: string
    country: string
    postcode: string
    coordinates: {
      latitude: string
      longitude: string
    },
    timezone: {
      offset: string
      description: string
    }
  }
  picture: {
    large: string
    medium: string
    thumbnail: string
  },
  id: {
    name: string
    value: string
  },
  phone: string
  email: string
}
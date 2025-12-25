import { Control, FieldPath, RegisterOptions } from 'react-hook-form';

export type FormValues = {
  ProfilePhoto: string;
  fullName: string;
  Email: string;
  PhoneNumber: string;
  Password: string;
  Coordinates: {
    long: number;
    lat: number;
  };
};

export type FormFields = Omit<FormValues, 'pp' | 'coordinates'>;

export type FormControlType = Control<FormValues>;

export type FormControlStringTypes = Control<FormFields>;

export type FormControlNames = FieldPath<FormFields>;

export type ControlRules = RegisterOptions<FormFields>;

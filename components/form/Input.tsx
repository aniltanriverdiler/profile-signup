import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { Controller } from 'react-hook-form';
import { ControlRules, FormControlStringNames, FormControlType } from 'types/form';
import Feather from '@expo/vector-icons/Feather';
import * as ImagePicker from 'expo-image-picker';
import { MaskedTextInput } from 'react-native-mask-text';
import * as utils from 'utils';

// Image Input Section
export const ImageInput = (
  props: TextInput['props'] & {
    control: FormControlType;
    rules?: ControlRules;
    error?: string;
  }
) => {
  return (
    <>
      <Controller
        rules={props.rules}
        name={'ProfilePhoto'}
        control={props.control}
        render={({ field: { onChange, value } }) => {
          return (
            <TouchableOpacity
              onPress={async () => {
                const res = await ImagePicker.launchImageLibraryAsync({
                  allowsMultipleSelection: false,
                });
                const uri = res?.assets?.[0]?.uri;
                if (uri) {
                  onChange(uri);
                }
              }}
              className="relative mx-auto my-5 aspect-square w-[84px] items-center justify-center rounded-full bg-[#137BFE]">
              {value && (
                <Image
                  source={{ uri: value }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: 9999,
                  }}
                />
              )}
              {value && (
                <TouchableOpacity
                  onPress={async () => {
                    await utils.downloadFromUri(value);
                  }}
                  style={{
                    position: 'absolute',
                    right: -8,
                    bottom: -8,
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#137BFE',
                    zIndex: 10,
                  }}>
                  <Feather name="download" size={18} color="white" />
                </TouchableOpacity>
              )}
              {!value && <Feather name="image" size={32} color="white" />}
            </TouchableOpacity>
          );
        }}
      />
      {props.error && <Text className="font-bold text-red-300">{props.error}</Text>}
    </>
  );
};

// Text Input Section
export const Input = (
  props: TextInput['props'] & {
    control: FormControlType;
    name: FormControlStringNames;
    rules?: ControlRules;
    mask?: string;
    error?: string;
    isPassword?: boolean;
  }
) => {
  const [isSecure, setIsSecure] = useState(props.isPassword);

  return (
    <>
      <Controller
        rules={props.rules}
        name={props.name}
        control={props.control}
        render={({ field: { onChange, value } }) => {
          if (props.mask) {
            return (
              <MaskedTextInput
                placeholderTextColor={'#00000092'}
                {...props}
                mask={props.mask}
                onChangeText={(t, r) => {
                  onChange(t);
                }}
                value={value}
                style={{
                  marginBottom: 24,
                  backgroundColor: '#fff',
                  padding: 14,
                  color: '#000000',
                  borderWidth: 2,
                  borderRadius: 9999,
                  borderColor: '#d1d5db',
                }}
              />
            );
          }

          // If it is a password field, render it inside a View together with an icon
          if (props.isPassword) {
            return (
              <View className="mb-6 flex-row items-center rounded-full border-2 border-gray-300 bg-white px-4">
                <TextInput
                  placeholderTextColor={'#00000092'}
                  {...props}
                  onChangeText={onChange}
                  value={value}
                  secureTextEntry={isSecure}
                  className="flex-1 py-4 text-black"
                />
                <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
                  <Feather name={isSecure ? 'eye-off' : 'eye'} size={24} color="black" />
                </TouchableOpacity>
              </View>
            );
          }

          return (
            <TextInput
              placeholderTextColor={'#00000092'}
              {...props}
              onChangeText={onChange}
              value={value}
              className="mb-6 rounded-full border-2 border-gray-300 bg-white p-4 text-black"
            />
          );
        }}
      />
      {props.error && <Text className="font-bold text-red-300">{props.error}</Text>}
    </>
  );
};

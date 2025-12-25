import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import React, { useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { FormValues } from 'types/form';
import { Input, ImageInput } from 'components/form/Input';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import MapSheet from 'components/form/MapSheet';
import { LinearGradient } from 'expo-linear-gradient';

const SignUpScreen = () => {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      ProfilePhoto: '',
      fullName: '',
      Email: '',
      PhoneNumber: '',
      Password: '',
      Coordinates: {
        long: 0,
        lat: 0,
      },
    },
  });

  const bottomSheetRef = useRef<BottomSheet>(null);

  const { coordinates } = watch();

  const onSubmit = (data: FormValues) => {
    console.log(data);
    Alert.alert('Success', 'Account created successfully');
  };

  return (
    <LinearGradient
      colors={['#EAF2FF', '#F7FAFF', '#FFFFFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}>
      <SafeAreaView className="flex-1">
        <View className="flex-1 p-5">
          {/* Profile Photo Section */}
          <ImageInput
            control={control}
            error={errors?.ProfilePhoto?.message}
            rules={{ required: { value: true, message: 'Image should be chosen' } }}
          />

          {/* Sign Up Text */}
          <Text className="text-center text-[30px] font-semibold leading-[40px] tracking-[-0.5px]">
            Create an Account
          </Text>
          <View className="flex-row justify-center gap-1">
            <Text className="font-medium text-gray-500">Already have an account ?</Text>
            <Text className="font-medium text-[#137BFE]">Log in</Text>
          </View>

          {/* Full Name Input Section */}
          <Text className="mb-2 mt-5 font-medium text-gray-500">Full Name</Text>
          <Input
            error={errors?.fullName?.message}
            control={control}
            name={'fullName'}
            placeholder="Anil Tanriverdiler"
            rules={{ required: { value: true, message: 'Full name is required.' } }}
          />

          {/* Email Input Section */}
          <Text className="mb-2 font-medium text-gray-500">Email</Text>
          <Input
            error={errors?.Email?.message}
            control={control}
            name={'Email'}
            placeholder="aniltanriverdiler@gmail.com"
            rules={{ required: { value: true, message: 'Email is required.' } }}
          />

          {/* Phone Number Input Section */}
          <Text className="mb-2 font-medium text-gray-500">Phone Number</Text>
          <Input
            error={errors?.PhoneNumber?.message}
            control={control}
            name={'PhoneNumber'}
            placeholder="05XX XXX XX XX"
            mask="(0999) 999 99 99"
            rules={{ required: { value: true, message: 'Phone number is required.' } }}
          />

          {/* Password Input Section */}
          <Text className="mb-2 font-medium text-gray-500">Password</Text>
          <Input
            error={errors?.Password?.message}
            control={control}
            name={'Password'}
            placeholder=""
            isPassword={true}
            rules={{ required: { value: true, message: 'Password is required.' } }}
          />

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            className="rounded-full bg-[#157AFE] p-4">
            <Text className="text-center text-lg font-bold text-white">Create account</Text>
          </TouchableOpacity>

          {/* Submit Button Text Section */}
          <View className="mx-1 my-4 flex-row items-center gap-4">
            <View className="h-[1px] flex-1 bg-neutral-400"></View>
            <Text className="text-neutral-400">or continue with</Text>
            <View className="h-[1px] flex-1 bg-neutral-400"></View>
          </View>

          {/* Google and Apple Signup */}
          <View className="flex-row justify-between">
            {/* Google Signup Button */}
            <TouchableOpacity className="self-start rounded-full border-2 border-gray-300 px-12 py-4">
              <View className="flex-row gap-3">
                <Image
                  className="h-[20px] w-[20px]"
                  source={require('../assets/icons/google-icon.png')}
                />
                <Text className="font-bold">Google</Text>
              </View>
            </TouchableOpacity>

            {/* Apple Signup Button */}
            <TouchableOpacity className="self-start rounded-full border-2 border-gray-300 px-14 py-4">
              <View className="flex-row gap-3">
                <Image
                  className="h-[20px] w-[20px]"
                  source={require('../assets/icons/apple-logo-icon.png')}
                />
                <Text className="font-bold">Apple</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Show Map Button */}
          <TouchableOpacity
            onPress={() => {
              bottomSheetRef.current?.expand();
            }}
            className="mt-4 rounded-full bg-[#157AFE] p-3">
            <Text className="text-center text-lg font-bold text-white">Choose coordinates</Text>
          </TouchableOpacity>

          {/* Map Coordinates */}
          <Controller
            rules={{
              validate: ({ lat, long }) => {
                if (lat === 0 && long === 0) {
                  return 'Coordinates should be chosen';
                }
                return;
              },
            }}
            name="Coordinates"
            control={control}
            render={({ field: { onChange, value } }) => {
              return <MapSheet value={value} onChange={onChange} ref={bottomSheetRef} />;
            }}
          />
          {errors.Coordinates && (
            <Text className="font-bold text-red-300">{errors.Coordinates.message}</Text>
          )}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SignUpScreen;

import * as FileSystem from 'expo-file-system';

export const saveImageToAppDirectory = async (localUri: string) => {
  try {
    const appDir = FileSystem.documentDirectory + 'saved_images/';

    const dirInfo = await FileSystem.getInfoAsync(appDir);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(appDir, { intermediates: true });
    }

    const fileName = localUri.split('/').pop();
    const newUri = appDir + fileName;

    await FileSystem.copyAsync({
      from: localUri,
      to: newUri,
    });

    console.log('Download image successful', newUri);
    return newUri;
  } catch (error) {
    console.log('Download error:', error);
    return null;
  }
};

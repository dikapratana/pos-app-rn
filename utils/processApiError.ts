import { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { Alert, Platform, ToastAndroid } from 'react-native';

export function processApiError<T extends FieldValues>(
  error: any,
  setError: UseFormSetError<T>,
  showToast?: (msg: string) => void
) {
  let hasFieldError = false;

  // Kalau error validasi (422)
  if (error?.code === 422 && error?.data && typeof error.data === 'object') {
    Object.entries(error.data).forEach(([fieldName, message]) => {
      hasFieldError = true;
      setError(fieldName as Path<T>, {
        type: 'server',
        message: String(message),
      });
    });
  }

  // Kalau tidak ada field error tapi ada message global
  if (!hasFieldError) {
    const msg =
      error?.message ||
      'Terjadi kesalahan yang tidak diketahui. Silakan coba lagi.';

    // Tampilkan error global di form (optional)
    setError('_root' as Path<T>, {
      type: 'server',
      message: msg,
    });

    // Tampilkan toast atau alert
    if (showToast) {
      showToast(msg);
    } else {
      if (Platform.OS === 'android') {
        ToastAndroid.show(msg, ToastAndroid.SHORT);
      } else {
        Alert.alert('Error', msg);
      }
    }
  }
}

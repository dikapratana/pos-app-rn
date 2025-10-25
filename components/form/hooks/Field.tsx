import React from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Text, View } from 'react-native';

type FieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TComponentProps extends object = any
> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label?: string;
  rules?: object;
  component: React.ComponentType<TComponentProps>;
} & TComponentProps;

export function Field<
  TFieldValues extends FieldValues = FieldValues,
  TComponentProps extends object = any
>({
  control,
  name,
  label,
  rules,
  component: Component,
  ...componentProps
}: FieldProps<TFieldValues, TComponentProps>) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={{ marginBottom: 16 }}>
          {label && <Text style={{ marginBottom: 4 }}>{label}</Text>}

          <Component
            {...(componentProps as TComponentProps)}
            name={name}
            value={value as any}
            onChangeText={onChange}
            onBlur={onBlur}
            error={error?.message}
          />
        </View>
      )}
    />
  );
}

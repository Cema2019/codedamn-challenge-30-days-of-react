import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { sanitizeNumericInput } from '../utils/sanitizeNumericInput';

const tipSchema = z.object({
  bill: z
    .string()
    .min(1, 'Bill amount is required')
    .refine((v) => !isNaN(Number(v)) && Number(v) > 0, {
      message: 'Enter a valid amount',
    }),
  tip: z
    .string()
    .min(1, 'Tip percentage is required')
    .refine(
      (v) => {
        const n = Number(v);
        return !isNaN(n) && n >= 1 && n <= 100;
      },
      {
        message: 'Tip must be between 1 and 100',
      }
    ),
});

type TipFormValues = z.infer<typeof tipSchema>;

export default function TipCalculator() {
  const [total, setTotal] = useState<string>('');

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TipFormValues>({
    resolver: zodResolver(tipSchema),
    defaultValues: {
      bill: '',
      tip: '',
    },
  });

  const onSubmit = ({ bill, tip }: TipFormValues) => {
    const billNum = Number(bill);
    const tipNum = Number(tip);
    const totalAmount = billNum + (billNum * tipNum) / 100;
    setTotal(totalAmount.toFixed(2));
  };

  return (
    <Container
      sx={{
        minHeight: '90%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <Typography variant="h4">Tip Calculator</Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          width: '100%',
          maxWidth: 300,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        {/* Bill amount (decimal) */}
        <Controller
          name="bill"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Bill Amount"
              inputMode="decimal"
              error={!!errors.bill}
              helperText={errors.bill?.message}
              onChange={(e) =>
                field.onChange(sanitizeNumericInput(e.target.value, true))
              }
            />
          )}
        />

        {/* Tip percentage (integer) */}
        <Controller
          name="tip"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Tip Percentage"
              inputMode="numeric"
              error={!!errors.tip}
              helperText={errors.tip?.message}
              onChange={(e) =>
                field.onChange(sanitizeNumericInput(e.target.value, false))
              }
            />
          )}
        />

        <Button type="submit" variant="contained">
          Calculate
        </Button>
      </Box>

      {total && <Typography variant="h6">Total Amount: ${total}</Typography>}
    </Container>
  );
}

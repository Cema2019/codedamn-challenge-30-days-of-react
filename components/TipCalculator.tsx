import { useState } from 'react';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

/* ---------------- Schema ---------------- */

const tipSchema = z.object({
  bill: z
    .string()
    .min(1, 'Bill amount is required')
    .refine((v) => !Number.isNaN(Number(v)), {
      message: 'Bill must be a valid number',
    })
    .refine((v) => Number(v) > 0, {
      message: 'Amount must be greater than 0',
    }),

  tip: z
    .string()
    .min(1, 'Tip percentage is required')
    .refine((v) => !Number.isNaN(Number(v)), {
      message: 'Tip must be a valid number',
    })
    .refine((v) => Number(v) >= 0 && Number(v) <= 100, {
      message: 'Tip must be between 0 and 100',
    }),
});

type TipFormData = z.infer<typeof tipSchema>;

const allowOnlyDigits = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (
    !/[0-9]/.test(e.key) &&
    !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)
  ) {
    e.preventDefault();
  }
};

/* ---------------- Component ---------------- */

const App: React.FC = () => {
  const [total, setTotal] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TipFormData>({
    resolver: zodResolver(tipSchema),
  });

  const onSubmit = (data: TipFormData) => {
    const bill = Number(data.bill);
    const tip = Number(data.tip);

    const totalAmount = bill + (bill * tip) / 100;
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
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          width: '100%',
          maxWidth: 300,
        }}
      >
        <TextField
          label="Bill Amount"
          type="text"
          {...register('bill')}
          error={!!errors.bill}
          helperText={errors.bill?.message}
          onKeyDown={allowOnlyDigits}
          slotProps={{
            htmlInput: {
              inputMode: 'numeric',
              pattern: '[0-9]*',
            },
          }}
          fullWidth
        />

        <TextField
          label="Tip Percentage"
          type="text"
          {...register('tip')}
          error={!!errors.tip}
          helperText={errors.tip?.message}
          onKeyDown={allowOnlyDigits}
          slotProps={{
            htmlInput: {
              inputMode: 'numeric',
              pattern: '[0-9]*',
            },
          }}
          fullWidth
        />

        <Button type="submit" variant="contained" color="primary">
          Calculate
        </Button>
      </Box>

      {total && <Typography variant="h6">Total Amount: ${total}</Typography>}
    </Container>
  );
};

export default App;

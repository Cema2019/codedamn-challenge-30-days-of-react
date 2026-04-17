import { useState } from 'react';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const tipSchema = z.object({
  bill: z
    .number({ error: 'Bill is required' })
    .positive('Enter a valid amount'),
  tip: z
    .number({ error: 'Tip is required' })
    .int('Only whole numbers allowed')
    .min(1, 'Only from 1 - 100')
    .max(100, 'Only from 1 - 100'),
});

type TipFormValues = z.infer<typeof tipSchema>;

const blockInvalidNumberKeys = (e: React.KeyboardEvent) => {
  if (['e', 'E', '+', '-'].includes(e.key)) {
    e.preventDefault();
  }
};

export default function TipCalculator() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TipFormValues>({
    resolver: zodResolver(tipSchema),
  });

  const [total, setTotal] = useState<number | null>(null);

  const onSubmit = (data: TipFormValues) => {
    const totalAmount = data.bill + (data.bill * data.tip) / 100;
    setTotal(totalAmount);
  };

  return (
    <Container
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 400 }}>
        <Typography variant="h4" gutterBottom>
          Tip Calculator
        </Typography>

        <Box
          component="form"
          noValidate
          onSubmit={handleSubmit(onSubmit, () => setTotal(null))}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Bill Amount"
            inputMode="decimal"
            type="number"
            {...register('bill', { valueAsNumber: true })}
            onKeyDown={blockInvalidNumberKeys}
            error={!!errors.bill}
            helperText={errors.bill?.message}
          />

          <TextField
            label="Tip (%)"
            inputMode="numeric"
            type="number"
            {...register('tip', { valueAsNumber: true })}
            onKeyDown={blockInvalidNumberKeys}
            error={!!errors.tip}
            helperText={errors.tip?.message}
          />

          <Button type="submit" variant="contained">
            Calculate
          </Button>
        </Box>

        {total !== null && (
          <Typography variant="h6" sx={{ mt: 2 }}>
            Total:{' '}
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(total)}
          </Typography>
        )}
      </Box>
    </Container>
  );
}
import React, { useState } from "react";
import { Container, TextField, Button, Typography, Box } from "@mui/material";
import * as z from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const tipSchema = z.object({
  bill: z.number().min(0.01, {
    message: "Amount must be greater than 0",
  }),
  tip: z
    .number()
    .min(0, { message: "Tip must be greater than 0" })
    .max(100, { message: "Tip must be smaller than 100%" }),
});

type TipFormData = z.infer<typeof tipSchema>;

const App: React.FC = () => {
  const [total, setTotal] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TipFormData>({
    resolver: zodResolver(tipSchema),
    defaultValues: {
      bill: undefined,
      tip: undefined,
    },
  });

  const onSubmit: SubmitHandler<TipFormData> = (data) => {
    const totalAmount = data.bill + (data.bill * data.tip) / 100;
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
        sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 300 }}
      >
        <TextField
          label="Bill Amount"
          type="number"
          error={!!errors.bill}
          helperText={errors.bill?.message}
          {...register('bill', { valueAsNumber: true })}
        />

        <TextField
          label="Tip Percentage"
          type="number"
          error={!!errors.tip}
          helperText={errors.tip?.message}
          {...register('tip', { valueAsNumber: true })}
        />

        <Button type="submit" variant="contained">
          Calculate
        </Button>
      </Box>

      {total && <Typography variant="h6">Total Amount: ${total}</Typography>}
    </Container>
  );
};

export default App;

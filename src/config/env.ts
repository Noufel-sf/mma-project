import { z } from 'zod';

const envSchema = z.object({
  EXPO_PUBLIC_API_URL: z
    .string()
    .url()
    .default('https://point-43.onrender.com/api/v1'),
  EXPO_PUBLIC_API_TIMEOUT: z
    .string()
    .transform((val) => Number(val))
    .pipe(z.number().positive())
    .default(15000),
  EXPO_PUBLIC_APP_ENV: z
    .enum(['development', 'staging', 'production'])
    .default('development'),
});

const parsed = envSchema.safeParse({
  EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
  EXPO_PUBLIC_API_TIMEOUT: process.env.EXPO_PUBLIC_API_TIMEOUT ?? '15000',
  EXPO_PUBLIC_APP_ENV: process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
});

export const env = parsed.success
  ? {
      API_URL: parsed.data.EXPO_PUBLIC_API_URL.replace(/\/$/, ''),
      API_TIMEOUT: parsed.data.EXPO_PUBLIC_API_TIMEOUT,
      APP_ENV: parsed.data.EXPO_PUBLIC_APP_ENV,
    }
  : {
      API_URL: 'https://point-43.onrender.com/api/v1',
      API_TIMEOUT: 15000,
      APP_ENV: 'development' as const,
    };

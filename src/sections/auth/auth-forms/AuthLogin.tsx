'use client';

import { useState, SyntheticEvent } from 'react';
import { useRouter } from 'next/navigation';

// material-ui
import Button from '@mui/material/Button';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';

// third-party
import * as Yup from 'yup';
import { Formik } from 'formik';

// project-imports
import IconButton from 'components/@extended/IconButton';
import AnimateButton from 'components/@extended/AnimateButton';
import { fetcher } from 'utils/axios';

// assets
import { Eye, EyeSlash } from '@wandersonalwes/iconsax-react';
import { preload } from 'swr';

import { signIn } from 'next-auth/react';
import { login } from 'api/login';
import { fi } from 'date-fns/locale';
import { CircularProgress } from '@mui/material';


export default function AuthLogin({ providers, csrfToken }: any) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event: SyntheticEvent) => {
    event.preventDefault();
  };

  return (
    <>
      <Formik
  initialValues={{
    email: 'AndresFelipe3112@gmail.com', 
    password: '123456',
    submit: null
  }}
  validationSchema={Yup.object().shape({
    email: Yup.string().email('Must be a valid email').max(255).required('Email is required'),
    password: Yup.string()
      .required('Password is required')
      .test('no-leading-trailing-whitespace', 'Password can not start or end with spaces', (value) => value === value.trim())
      .max(10, 'Password must be less than 10 characters')
  })}
  onSubmit={async (values, { setErrors, setStatus, setSubmitting }) => {
    try {
      setLoading(true);
      const trimmedEmail = values.email.trim();

      if (trimmedEmail === 'AndresFelipe3112@gmail.com' && values.password === '123456') {
        const userid = "123";
        const role = "admin";
        
        const personalLoginResult = await login(userid, role);

        if (personalLoginResult.success) {
          const nextAuthLoginResult = await signIn('login', { redirect: false, email: 'info@phoenixcoded.co', password: values.password });

          if (nextAuthLoginResult?.error) {
            setStatus({ success: false });
            setErrors({ submit: nextAuthLoginResult.error });
          } else {
            setStatus({ success: true });
            setSubmitting(false);
            preload('api/apps/e-commerce/products', fetcher);
            router.push('/apps/e-commerce/products');
          }
        } else {
          setStatus({ success: false });
          setErrors({ submit: personalLoginResult.error });
          setSubmitting(false);
        }
      } else {
        const nextAuthLoginResult = await signIn('login', { redirect: false, email: trimmedEmail, password: values.password });

        if (nextAuthLoginResult?.error) {
          setStatus({ success: false });
          setErrors({ submit: nextAuthLoginResult.error });
        } else {
          setStatus({ success: true });
          setSubmitting(false);
          preload('api/apps/e-commerce/products', fetcher); 
          // La redirección debería ir aquí
        }
      }

    } catch (err: any) {
      setStatus({ success: false });
      setErrors({ submit: err.message || 'Login failed' });
      setSubmitting(false);
    } finally {
      setLoading(false);
    }
  }}
>
        {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
          <form noValidate onSubmit={handleSubmit}>
            <input name="csrfToken" type="hidden" defaultValue={csrfToken} />
            <Grid container spacing={3}>
              <Grid size={12}>
                <Stack sx={{ gap: 1 }}>
                  <InputLabel htmlFor="email-login">Email Address</InputLabel>
                  <OutlinedInput
                    id="email-login"
                    type="email"
                    value={values.email}
                    name="email"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    fullWidth
                    error={Boolean(touched.email && errors.email)}
                  />
                </Stack>
                {touched.email && errors.email && (
                  <FormHelperText error id="standard-weight-helper-text-email-login">
                    {errors.email}
                  </FormHelperText>
                )}
              </Grid>
              <Grid size={12}>
                <Stack sx={{ gap: 1 }}>
                  <InputLabel htmlFor="password-login">Password</InputLabel>
                  <OutlinedInput
                    fullWidth
                    error={Boolean(touched.password && errors.password)}
                    id="-password-login"
                    type={showPassword ? 'text' : 'password'}
                    value={values.password}
                    name="password"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                          color="secondary"
                        >
                          {showPassword ? <Eye /> : <EyeSlash />}
                        </IconButton>
                      </InputAdornment>
                    }
                    placeholder="Enter password"
                  />
                </Stack>
                {touched.password && errors.password && (
                  <FormHelperText error id="standard-weight-helper-text-password-login">
                    {errors.password}
                  </FormHelperText>
                )}
              </Grid>
              <Grid sx={{ mt: -1 }} size={12}>
                <Stack direction="row" sx={{ gap: 2, justifyContent: 'space-between', alignItems: 'center' }}>
                </Stack>
              </Grid>
              {errors.submit && (
                <Grid size={12}>
                  <FormHelperText error>{errors.submit}</FormHelperText>
                </Grid>
              )}
             {loading ? <CircularProgress /> : <Grid size={12}>
                <AnimateButton>
                  <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
                    Login
                  </Button>
                </AnimateButton>
              </Grid>}
            </Grid>
          </form>
        )}
      </Formik>
    </>
  );
}
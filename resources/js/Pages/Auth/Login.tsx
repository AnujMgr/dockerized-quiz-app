import { useEffect } from 'react';
import Guest from '@layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

import Checkbox from '@components/Checkbox';
import TextInput from '@components/TextInput';
import InputError from '@components/InputError';
import InputLabel from '@components/InputLabel';
import PrimaryButton from '@components/PrimaryButton';

function Login({ status, canResetPassword }: any) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: '',
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const handleOnChange = (event: any) => {
        setData(event.target.name, event.target.type === 'checkbox' ? event.target.checked : event.target.value);
    };

    const submit = (e: any) => {
        e.preventDefault();

        post(route('login'));
    };

    return (
        <section className='flex h-screen w-full justify-center items-center'>
            <Head title="Log ins" />
            <div className='max-w-2xl shadow-sm border p-4 rounded'>
                <h3 className='text-2xl font-semibold mb-4'>Log in</h3>
                {status && <div className="mb-4 font-medium text-sm text-green-600">{status}</div>}

                <form onSubmit={submit}>
                    <div>
                        <InputLabel htmlFor="email" value="Email" />

                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="mt-1 block w-full"
                            autoComplete="username"
                            isFocused={true}
                            onChange={handleOnChange}
                        />

                        <InputError message={errors.email} className="mt-2" />
                    </div>

                    <div className="mt-4">
                        <InputLabel htmlFor="password" value="Password" />

                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="mt-1 block w-full"
                            autoComplete="current-password"
                            onChange={handleOnChange}
                        />

                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div className="block mt-4">
                        <label className="flex items-center">
                            <Checkbox name="remember" value={data.remember} onChange={handleOnChange} />
                            <span className="ml-2 text-sm text-gray-600">Remember me</span>
                        </label>
                    </div>

                    <div className="flex items-center justify-end mt-4">
                        {/* {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="underline text-sm text-gray-600 hover:text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                Forgot your password?
                            </Link>
                        )} */}

                        <PrimaryButton className="ml-4" disabled={processing}>
                            Log in
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </section>
    );
}

// Login.layout = (page: React.ReactElement): React.ReactElement => <Guest children={page} />
export default Login
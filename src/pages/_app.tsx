import { onIdTokenChanged } from 'firebase/auth';
import type { NextComponentType, NextPageContext } from 'next';
import type { AppProps } from 'next/app';
import { Inter } from 'next/font/google';
import Head from 'next/head';
import nookies from 'nookies';
import { FC, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Provider } from 'react-redux';

import { useJsonApi } from '../modules/api/jsonApi';
import { auth } from '../modules/auth/firebase-auth/lib/firebase';
import { loadMe } from '../modules/me/store/actions';
import { TestModeIndicator } from '../modules/ui/components/TestModeIndicator';
import { DropdownsContextProvider } from '../modules/ui/dropdown/contexts/dropdowns.context';
import { ModalsContextProvider } from '../modules/ui/modal/contexts/modals.context';
import { NavigationContextProvider } from '../navigation/contexts/navigation.context';
import { HeaderContextProvider } from '../providers/header.context';
import { LocaleContextProvider } from '../providers/locale.context';
import { ThemeContextProvider } from '../providers/theme.context';
import '../styles/globals.scss';
import '../styles/site.scss';
import { wrapper } from '../store/store';
import { cookieOptions, getAppType, getIsAppWithFirebase } from '../utils';

// latin-ext carries ș, ț, ă, î, â and ő, ű: without it the diacritics fall back to another font.
const inter = Inter({
	subsets: ['latin', 'latin-ext'],
	variable: '--font-sans',
	display: 'swap',
});

const toastOptions = {
	style: {
		padding: 0, maxWidth: 'unset', boxShadow: 'none', background: 'none',
	},
};

const App: FC<AppProps> = ({ Component, ...rest }) => {
	const { store, props } = wrapper.useWrappedStore(rest);
	return (
		<Provider store={store}>
			<ThemeContextProvider>
				<AppWithStore Component={Component} pageProps={props.pageProps} />
			</ThemeContextProvider>
		</Provider>
	);
};

type AppWithStoreProps = {
	Component: NextComponentType<NextPageContext<any>, any, any>,
	pageProps: any
};

const AppWithStore: FC<AppWithStoreProps> = ({ Component, pageProps }) => {
	const api = useJsonApi();

	// eslint-disable-next-line consistent-return
	useEffect(() => {
		if (getIsAppWithFirebase()) {
			const unsubscribe = onIdTokenChanged(auth, async (user) => {
				if (user) {
					const token = await user.getIdToken();
					nookies.set(undefined, 'token', token, cookieOptions);
					setTimeout(() => api(loadMe()), 500);
				}
			});

			const unsubscribeAuth = auth.onAuthStateChanged(async (user) => {
				if (!user) {
					nookies.destroy(undefined, 'token');
				}
			});
			const interval = setInterval(async () => {
				const user = auth.currentUser;
				if (user) {
					const token = await user.getIdToken(true);
					nookies.set(undefined, 'token', token, cookieOptions);
				}
			}, 600000);
			return () => {
				unsubscribe();
				unsubscribeAuth();
				clearInterval(interval);
			};
		}
	}, []);

	return (
		<div className={inter.variable}>
			<Head>
				<title>Cordiss</title>
				<meta name='viewport' content='width=device-width, initial-scale=1' />
			</Head>
			<NavigationContextProvider>
				<LocaleContextProvider>
					<HeaderContextProvider>
						<ModalsContextProvider>
							<DropdownsContextProvider>
								<Toaster toastOptions={toastOptions} />
								<Component {...pageProps} />
								{/* Only when NEXT_PUBLIC_APP is set to DEV or UAT: unset, it put "FOR TESTING" on cordiss.com. */}
								{process.env.NEXT_PUBLIC_APP && getAppType() !== 'PROD' && <TestModeIndicator />}
							</DropdownsContextProvider>
						</ModalsContextProvider>
					</HeaderContextProvider>
				</LocaleContextProvider>
			</NavigationContextProvider>
		</div>
	);
};

export default App;

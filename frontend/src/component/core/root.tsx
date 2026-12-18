import React from 'react';
import { Toaster } from 'react-hot-toast';
import {
    CategoriesProvider,
    StatsProvider,
    TagsProvider,
    UserProvider,
} from '@/store';
import { ModalProvider } from '@/store/modal';

interface RootProps {
    children: React.ReactNode;
}

class AppErrorBoundary extends React.Component<
    { children: React.ReactNode },
    { error: Error | null }
> {
    state = { error: null as Error | null };

    static getDerivedStateFromError(error: Error) {
        return { error };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error('App crashed:', error, info);
    }

    render() {
        if (this.state.error) {
            return (
                <div className="flex items-center justify-center w-[100vh] h-screen">
                    <div role="alert" style={{ padding: 24 }}>
                        <h1>Что-то пошло не так</h1>
                        <pre style={{ whiteSpace: 'pre-wrap' }}>
                            {this.state.error.message}
                        </pre>
                        <button onClick={() => location.reload()}>Перезагрузить</button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

export const Root: React.FC<RootProps> = ({ children }) => {
    const content = (
        <UserProvider>
            <StatsProvider>
                <CategoriesProvider>
                    <TagsProvider>
                        <ModalProvider>
                            {children}
                            <Toaster
                                position="bottom-right"
                                toastOptions={{ duration: 4000 }}
                            />
                        </ModalProvider>
                    </TagsProvider>
                </CategoriesProvider>
            </StatsProvider>
        </UserProvider>
    );

    return (
        <AppErrorBoundary>
            {import.meta.env.DEV ? (
                <React.StrictMode>{content}</React.StrictMode>
            ) : (
                content
            )}
        </AppErrorBoundary>
    );
};

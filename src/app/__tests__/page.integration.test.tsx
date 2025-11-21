import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../page';

// Mock the Gemini API service
jest.mock('@/services', () => ({
    callGemini: jest.fn().mockResolvedValue('Mocked AI response')
}));

// Mock lazy-loaded components
jest.mock('@/components/feed', () => ({
    PulseView: ({ feed, userProfile }: any) => (
        <div data-testid="pulse-view">
            <div>Feed Items: {feed.length}</div>
            <div>User: {userProfile.name}</div>
        </div>
    )
}));

jest.mock('@/components/library', () => ({
    LibraryView: ({ filteredNodes }: any) => (
        <div data-testid="library-view">Nodes: {filteredNodes.length}</div>
    )
}));

jest.mock('@/components/graph', () => ({
    GraphView: ({ nodes }: any) => (
        <div data-testid="graph-view">Graph Nodes: {nodes.length}</div>
    )
}));

jest.mock('@/components/capture', () => ({
    CaptureView: () => <div data-testid="capture-view">Capture View</div>
}));

jest.mock('@/components/interests', () => ({
    InterestsView: ({ interests }: any) => (
        <div data-testid="interests-view">Interests: {interests.length}</div>
    )
}));

jest.mock('@/components/community', () => ({
    CommunityView: ({ friends }: any) => (
        <div data-testid="community-view">Friends: {friends.length}</div>
    )
}));

jest.mock('@/components/profile', () => ({
    PersonaView: ({ userProfile }: any) => (
        <div data-testid="persona-view">Profile: {userProfile.name}</div>
    ),
    EditProfileModal: () => <div data-testid="edit-profile-modal">Edit Profile</div>
}));

describe('App Integration Tests', () => {
    describe('Hook Integration', () => {
        it('should integrate hooks with components correctly', async () => {
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            expect(screen.getByText(/Feed Items:/)).toBeInTheDocument();
            expect(screen.getByText(/User:/)).toBeInTheDocument();
        });

        it('should manage node state through useNodes hook', async () => {
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const pulseView = screen.getByTestId('pulse-view');
            expect(pulseView).toHaveTextContent(/Feed Items:/);
        });
    });

    describe('State Propagation', () => {
        it('should propagate state changes through component tree', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const libraryButton = screen.getByRole('button', { name: /library/i });
            await user.click(libraryButton);

            await waitFor(() => {
                expect(screen.getByTestId('library-view')).toBeInTheDocument();
            });
        });

        it('should maintain profile state across views', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const personaButton = screen.getByRole('button', { name: /persona/i });
            await user.click(personaButton);

            await waitFor(() => {
                expect(screen.getByTestId('persona-view')).toBeInTheDocument();
            });

            expect(screen.getByText(/Profile:/)).toBeInTheDocument();
        });
    });

    describe('Navigation Between Views', () => {
        it('should navigate to library view', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const libraryButton = screen.getByRole('button', { name: /library/i });
            await user.click(libraryButton);

            await waitFor(() => {
                expect(screen.getByTestId('library-view')).toBeInTheDocument();
            });
            expect(screen.queryByTestId('pulse-view')).not.toBeInTheDocument();
        });

        it('should navigate to graph view', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const graphButton = screen.getByRole('button', { name: /graph/i });
            await user.click(graphButton);

            await waitFor(() => {
                expect(screen.getByTestId('graph-view')).toBeInTheDocument();
            });
        });

        it('should navigate to capture view', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const captureButton = screen.getByRole('button', { name: /capture/i });
            await user.click(captureButton);

            await waitFor(() => {
                expect(screen.getByTestId('capture-view')).toBeInTheDocument();
            });
        });

        it('should navigate to interests view', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const interestsButton = screen.getByRole('button', { name: /interests/i });
            await user.click(interestsButton);

            await waitFor(() => {
                expect(screen.getByTestId('interests-view')).toBeInTheDocument();
            });
        });

        it('should navigate to community view', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const communityButton = screen.getByRole('button', { name: /community/i });
            await user.click(communityButton);

            await waitFor(() => {
                expect(screen.getByTestId('community-view')).toBeInTheDocument();
            });
        });

        it('should navigate to persona view', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const personaButton = screen.getByRole('button', { name: /persona/i });
            await user.click(personaButton);

            await waitFor(() => {
                expect(screen.getByTestId('persona-view')).toBeInTheDocument();
            });
        });
    });

    describe('Functional Equivalence After Refactoring', () => {
        it('should render initial view correctly', async () => {
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            expect(screen.getByText(/Feed Items:/)).toBeInTheDocument();
        });

        it('should maintain all navigation functionality', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const tabs = ['library', 'graph', 'capture', 'interests', 'community', 'persona'];

            for (const tab of tabs) {
                const button = screen.getByRole('button', { name: new RegExp(tab, 'i') });
                await user.click(button);

                await waitFor(() => {
                    expect(screen.getByTestId(`${tab}-view`)).toBeInTheDocument();
                });
            }
        });

        it('should toggle chat drawer', async () => {
            const user = userEvent.setup();
            render(<App />);

            await waitFor(() => {
                expect(screen.getByTestId('pulse-view')).toBeInTheDocument();
            });

            const chatButton = screen.getByTitle(/eidolon assistant/i);
            expect(chatButton).toBeInTheDocument();

            await user.click(chatButton);

            await waitFor(() => {
                expect(screen.getByText(/eidolon/i)).toBeInTheDocument();
            });
        });
    });
});

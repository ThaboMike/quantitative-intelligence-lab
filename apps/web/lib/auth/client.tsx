/**
 * Phase B client-side auth stub.
 * Replace with Clerk or Auth0 SPA SDK when commercializing.
 * See docs/commercialization.md
 */

export function useAuth() {
  return {
    isAuthenticated: false,
    isLoading: false,
    user: null,
    login: () => {
      console.warn("Auth not configured — see docs/commercialization.md");
    },
    logout: () => {},
  };
}

export function AuthGuard({ children }: { children: React.ReactNode }) {
  // Phase A: all routes public
  return children;
}

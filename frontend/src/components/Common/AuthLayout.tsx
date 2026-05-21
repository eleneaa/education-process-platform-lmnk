import { Appearance } from "@/components/Common/Appearance"

interface AuthLayoutProps {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-pos/40 blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-80 h-80 rounded-full bg-accent/30 blur-3xl" />
      </div>

      {/* Topbar */}
      <div className="divider-h border-b sticky top-0 bg-background/40 backdrop-blur-sm z-40">
        <div className="flex items-center justify-between px-10 py-5">
          <h2 className="heading-sm">Образовательная платформа</h2>
          <Appearance />
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 relative z-10">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

      {/* Footer */}
      <div className="divider-h border-t py-6 text-center relative z-10 bg-background/50 backdrop-blur-sm">
        <p className="label-sm text-mute">Education Process Platform © 2026</p>
      </div>
    </div>
  )
}

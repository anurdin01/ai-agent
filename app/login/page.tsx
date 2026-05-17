import { Metadata } from "next"
import { LoginButton } from "@/components/ui/login-button"
import { Music2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Login - Sorarupa",
  description: "Login to your account to create music videos.",
}

export default function LoginPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black selection:bg-purple-500/30">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/40 via-black to-black" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-sm px-4 sm:px-0">
        {/* Glassmorphism Card */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6 rise duration-700">
          
          <div className="flex flex-col items-center justify-center space-y-3 text-center">
            {/* Logo area */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30 mb-1">
              <Music2 className="w-6 h-6 text-white" />
            </div>
            
            <div className="space-y-1">
              <h1 className="text-2xl font-bold tracking-tight text-white">
                Sorarupa
              </h1>
              <p className="text-white/60 text-xs sm:text-sm max-w-[240px]">
                Storyboard Agent
              </p>
            </div>
          </div>

          <div className="space-y-5 pt-2">
            <LoginButton />
            
            <div className="text-center text-[10px] text-white/40">
              By continuing, you agree to our <a href="#" className="underline hover:text-white/80 transition-colors">Terms</a> and <a href="#" className="underline hover:text-white/80 transition-colors">Privacy Policy</a>.
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}

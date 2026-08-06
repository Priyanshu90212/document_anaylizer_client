'use client'

const FullPageLoader = () => {
  return (
     <div className='fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-sm'>
      <style>{`
        @keyframes spinBall { 
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(0.6); }
        }
        .ball {
          animation: spinBall 1s ease-in-out infinite;
        }
      `}</style>
      <div className='relative w-16 h-16'>
        {[...Array(8)].map((_, i) => (
          <span
            key={i}
            className='ball absolute top-0 left-1/2 w-3 h-3 -ml-1.5 rounded-full bg-black'
            style={{
              transform: `rotate(${i * 45}deg) translateY(24px)`,
              animationDelay: `${i * 0.125}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default FullPageLoader
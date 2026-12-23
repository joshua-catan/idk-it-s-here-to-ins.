export default function PixelButton({ children, onClick, large = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`pixel-button cursor-pointer bg-[#ffe6ad] leading-none text-[#321b45]
        focus-visible:outline-3 focus-visible:outline-offset-8 focus-visible:outline-white
        ${large ? 'px-12 py-2 text-5xl' : 'min-w-24 px-5 py-2 text-3xl'}`}
    >
      {children}
    </button>
  )
}



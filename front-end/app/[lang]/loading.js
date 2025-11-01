export default function Loading() {
    // Or a custom loading skeleton component
    return <div className="fixed top-0 left-0 w-full h-full z-[999] bg-[#B27AFF]/80 ">
        <div className="flex justify-center items-center h-full w-full backdrop-blur-2xl">
            <div className="w-14 h-14 border-t-transparent border-b-transparent border-r-primary border-l-primary rounded-full animate-spin border-4"></div>
        </div>
    </div>
}
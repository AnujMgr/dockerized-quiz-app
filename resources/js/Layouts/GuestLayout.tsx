export default function Guest({ children }: { children: React.ReactElement }) {
    return (
        <div className="min-h-screen bg-primary">

            <div className="w-full px-6 py-4 shadow-md overflow-hidden">
                {children}
            </div>
        </div>
    );
}
